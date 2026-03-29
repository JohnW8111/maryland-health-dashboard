import { Indicator } from "../indicators";
import { fetchPlacesIndicator } from "./cdc-places";
import { fetchChronicIndicator } from "./cdc-chronic";
import { fetchMarylandIndicator } from "./maryland-open-data";

export interface DataPoint {
  year: number;
  value: number;
}

export async function fetchIndicatorData(
  indicator: Indicator
): Promise<DataPoint[]> {
  let data = await fetchFromSource(indicator.apiSource, indicator.apiCode);

  if (data.length === 0 && indicator.backupSource && indicator.backupCode) {
    data = await fetchFromSource(indicator.backupSource, indicator.backupCode);
  }

  return data;
}

async function fetchFromSource(
  source: string,
  code: string
): Promise<DataPoint[]> {
  switch (source) {
    case "cdc-places": {
      const placesData = await fetchPlacesIndicator(code);
      return placesData.map((d) => ({ year: d.year, value: d.value }));
    }
    case "cdc-chronic": {
      const chronicData = await fetchChronicIndicator(code);
      return chronicData.map((d) => ({ year: d.year, value: d.value }));
    }
    case "maryland-open-data": {
      const mdData = await fetchMarylandIndicator(code);
      return mdData.map((d) => ({ year: d.year, value: d.value }));
    }
    default:
      return [];
  }
}
