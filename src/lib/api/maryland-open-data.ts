import { getCached, setCache } from "../cache";

export interface MarylandDataPoint {
  year: number;
  value: number;
}

const BASE_URL = "https://opendata.maryland.gov/resource";

// Dataset IDs for Maryland Open Data Portal
const DATASETS: Record<string, { id: string; valueField: string; yearField: string }> = {
  "infant-mortality": {
    id: "ckcg-wct2",
    valueField: "rate",
    yearField: "year",
  },
  "drug-deaths": {
    id: "eekg-2ryj",
    valueField: "rate_per_100_000",
    yearField: "year",
  },
  "life-expectancy": {
    id: "5imf-t65z",
    valueField: "life_expectancy",
    yearField: "year",
  },
  "immunization": {
    id: "iyvb-gsn5",
    valueField: "value",
    yearField: "year",
  },
};

export async function fetchMarylandIndicator(
  indicatorType: string
): Promise<MarylandDataPoint[]> {
  const cacheKey = `md_${indicatorType}`;
  const cached = getCached<MarylandDataPoint[]>(cacheKey);
  if (cached) return cached;

  const dataset = DATASETS[indicatorType];
  if (!dataset) {
    console.error(`Unknown Maryland Open Data indicator: ${indicatorType}`);
    return [];
  }

  try {
    const url = `${BASE_URL}/${dataset.id}.json?$limit=500&$order=${dataset.yearField}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) {
      console.error(
        `Maryland Open Data API error: ${response.status} for ${indicatorType}`
      );
      return [];
    }

    const json = await response.json();
    if (!Array.isArray(json) || json.length === 0) {
      return [];
    }

    // Extract and deduplicate by year (take statewide totals)
    const yearBest = new Map<number, number>();
    for (const row of json) {
      const value = parseFloat(row[dataset.valueField]);
      const year = parseInt(row[dataset.yearField]);

      if (isNaN(value) || isNaN(year)) continue;

      // Prefer statewide/total rows
      const jurisdiction = (
        row.jurisdiction ||
        row.county ||
        row.location ||
        ""
      )
        .toString()
        .toLowerCase();
      if (
        jurisdiction === "maryland" ||
        jurisdiction === "statewide" ||
        jurisdiction === "" ||
        jurisdiction === "total"
      ) {
        yearBest.set(year, value);
      } else if (!yearBest.has(year)) {
        yearBest.set(year, value);
      }
    }

    const data: MarylandDataPoint[] = Array.from(yearBest.entries())
      .map(([year, value]) => ({ year, value }))
      .sort((a, b) => a.year - b.year);

    if (data.length > 0) {
      setCache(cacheKey, data);
    }
    return data;
  } catch (error) {
    console.error(`Maryland Open Data fetch error for ${indicatorType}:`, error);
    return [];
  }
}
