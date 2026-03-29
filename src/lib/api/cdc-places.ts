import { getCached, setCache } from "../cache";

export interface PlacesDataPoint {
  year: number;
  value: number;
}

export interface PlacesCountyDataPoint {
  county: string;
  value: number;
  year: number;
}

const BASE_URL = "https://data.cdc.gov/resource/swc5-untb.json";
const STATE_ABBR = "MD";

export async function fetchPlacesIndicator(
  measureId: string
): Promise<PlacesDataPoint[]> {
  const cacheKey = `places_${measureId}`;
  const cached = getCached<PlacesDataPoint[]>(cacheKey);
  if (cached) return cached;

  try {
    // Fetch county-level data for Maryland — accept any data_value_type
    const url = `${BASE_URL}?$where=stateabbr='${STATE_ABBR}' AND measureid='${measureId}'&$select=year,data_value,locationname&$limit=5000`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) {
      console.error(`CDC PLACES API error: ${response.status} for ${measureId}`);
      return [];
    }

    const json = await response.json();
    if (!Array.isArray(json) || json.length === 0) {
      return [];
    }

    // Group by year, average across counties for state-level estimate
    const yearMap = new Map<number, number[]>();
    for (const row of json) {
      const value = parseFloat(row.data_value);
      const year = parseInt(row.year);
      if (!isNaN(value) && !isNaN(year)) {
        if (!yearMap.has(year)) yearMap.set(year, []);
        yearMap.get(year)!.push(value);
      }
    }

    const data: PlacesDataPoint[] = Array.from(yearMap.entries())
      .map(([year, values]) => ({
        year,
        value:
          Math.round(
            (values.reduce((a, b) => a + b, 0) / values.length) * 10
          ) / 10,
      }))
      .sort((a, b) => a.year - b.year);

    if (data.length > 0) {
      setCache(cacheKey, data);
    }
    return data;
  } catch (error) {
    console.error(`CDC PLACES fetch error for ${measureId}:`, error);
    return [];
  }
}

export async function fetchPlacesCountyData(
  measureId: string
): Promise<PlacesCountyDataPoint[]> {
  const cacheKey = `places_county_${measureId}`;
  const cached = getCached<PlacesCountyDataPoint[]>(cacheKey);
  if (cached) return cached;

  try {
    const url = `${BASE_URL}?$where=stateabbr='${STATE_ABBR}' AND measureid='${measureId}'&$select=year,data_value,locationname&$order=year DESC&$limit=5000`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) return [];

    const json = await response.json();
    if (!Array.isArray(json)) return [];

    // Get latest year's data for each county
    const latestYear = Math.max(
      ...json
        .map((r: { year: string }) => parseInt(r.year))
        .filter((y: number) => !isNaN(y))
    );

    const data: PlacesCountyDataPoint[] = json
      .filter((r: { year: string }) => parseInt(r.year) === latestYear)
      .map((r: { locationname: string; data_value: string; year: string }) => ({
        county: r.locationname,
        value: parseFloat(r.data_value),
        year: parseInt(r.year),
      }))
      .filter((d: PlacesCountyDataPoint) => !isNaN(d.value))
      .sort((a: PlacesCountyDataPoint, b: PlacesCountyDataPoint) => a.value - b.value);

    if (data.length > 0) {
      setCache(cacheKey, data);
    }
    return data;
  } catch {
    return [];
  }
}
