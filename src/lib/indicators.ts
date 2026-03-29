export type Dimension =
  | "population-health"
  | "experience-of-care"
  | "per-capita-cost";

export type ApiSource = "cdc-places" | "cdc-chronic" | "maryland-open-data";

export interface Indicator {
  id: string;
  name: string;
  dimension: Dimension;
  unit: string;
  definition: string;
  apiSource: ApiSource;
  apiCode: string;
  backupSource?: ApiSource;
  backupCode?: string;
  hasSubnational: boolean;
  higherIsBetter: boolean;
  usBenchmark?: number;
  sourceUrl: string;
}

export const DIMENSION_LABELS: Record<Dimension, string> = {
  "population-health": "Population Health",
  "experience-of-care": "Experience of Care",
  "per-capita-cost": "Per Capita Cost",
};

export const DIMENSION_COLORS: Record<Dimension, string> = {
  "population-health": "#2563eb",
  "experience-of-care": "#059669",
  "per-capita-cost": "#d97706",
};

export const indicators: Indicator[] = [
  // ── Population Health (12) ──
  {
    id: "life-expectancy",
    name: "Life Expectancy at Birth",
    dimension: "population-health",
    unit: "years",
    definition:
      "Average number of years a newborn is expected to live if current mortality rates continue. Maryland typically tracks slightly above the US average.",
    apiSource: "cdc-chronic",
    apiCode: "life-expectancy",
    hasSubnational: false,
    higherIsBetter: true,
    usBenchmark: 77.5,
    sourceUrl: "https://data.cdc.gov/",
  },
  {
    id: "infant-mortality",
    name: "Infant Mortality Rate",
    dimension: "population-health",
    unit: "per 1,000 live births",
    definition:
      "Deaths of infants under one year of age per 1,000 live births. Maryland has significant racial disparities in this measure.",
    apiSource: "cdc-chronic",
    apiCode: "infant-mortality",
    hasSubnational: false,
    higherIsBetter: false,
    usBenchmark: 5.4,
    sourceUrl: "https://data.cdc.gov/",
  },
  {
    id: "obesity-prevalence",
    name: "Obesity Prevalence (Adults)",
    dimension: "population-health",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ with BMI >= 30. Measured via CDC PLACES at the county level.",
    apiSource: "cdc-places",
    apiCode: "OBESITY",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 33.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "diabetes-prevalence",
    name: "Diabetes Prevalence",
    dimension: "population-health",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who have ever been told they have diabetes (excludes gestational).",
    apiSource: "cdc-places",
    apiCode: "DIABETES",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 11.6,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "smoking-prevalence",
    name: "Current Smoking Prevalence",
    dimension: "population-health",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who currently smoke cigarettes every day or most days.",
    apiSource: "cdc-places",
    apiCode: "CSMOKING",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 14.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "drug-overdose",
    name: "Drug Overdose Death Rate",
    dimension: "population-health",
    unit: "per 100,000",
    definition:
      "Age-adjusted death rate from drug overdose. Maryland has been heavily impacted by the opioid and fentanyl crisis.",
    apiSource: "cdc-chronic",
    apiCode: "drug-overdose",
    hasSubnational: false,
    higherIsBetter: false,
    usBenchmark: 32.4,
    sourceUrl: "https://data.cdc.gov/",
  },
  {
    id: "physical-inactivity",
    name: "Physical Inactivity",
    dimension: "population-health",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who report no leisure-time physical activity in the past 30 days.",
    apiSource: "cdc-places",
    apiCode: "LPA",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 25.3,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "binge-drinking",
    name: "Binge Drinking Prevalence",
    dimension: "population-health",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who report binge drinking (5+ drinks for men, 4+ for women on an occasion) in the past 30 days.",
    apiSource: "cdc-places",
    apiCode: "BINGE",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 16.7,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "depression",
    name: "Depression Prevalence",
    dimension: "population-health",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who have ever been told they have a depressive disorder.",
    apiSource: "cdc-places",
    apiCode: "DEPRESSION",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 21.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "high-blood-pressure",
    name: "High Blood Pressure",
    dimension: "population-health",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who have been told they have high blood pressure.",
    apiSource: "cdc-places",
    apiCode: "BPHIGH",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 32.4,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "cancer-mortality",
    name: "Cancer Mortality Rate",
    dimension: "population-health",
    unit: "per 100,000",
    definition:
      "Age-adjusted death rate from all cancers per 100,000 population.",
    apiSource: "cdc-chronic",
    apiCode: "cancer-mortality",
    hasSubnational: false,
    higherIsBetter: false,
    usBenchmark: 144.1,
    sourceUrl: "https://data.cdc.gov/",
  },
  {
    id: "heart-disease-mortality",
    name: "Heart Disease Mortality Rate",
    dimension: "population-health",
    unit: "per 100,000",
    definition:
      "Age-adjusted death rate from heart disease per 100,000 population.",
    apiSource: "cdc-chronic",
    apiCode: "heart-disease-mortality",
    hasSubnational: false,
    higherIsBetter: false,
    usBenchmark: 164.7,
    sourceUrl: "https://data.cdc.gov/",
  },

  // ── Experience of Care (8) ──
  {
    id: "health-insurance",
    name: "Health Insurance Coverage",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of adults aged 18-64 who currently have health insurance coverage.",
    apiSource: "cdc-places",
    apiCode: "ACCESS2",
    hasSubnational: true,
    higherIsBetter: true,
    usBenchmark: 87.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "routine-checkup",
    name: "Annual Checkup Rate",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who report having visited a doctor for a routine checkup within the past year.",
    apiSource: "cdc-places",
    apiCode: "CHECKUP",
    hasSubnational: true,
    higherIsBetter: true,
    usBenchmark: 77.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "dental-visit",
    name: "Dental Visit Rate",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who visited a dentist or dental clinic within the past year.",
    apiSource: "cdc-places",
    apiCode: "DENTAL",
    hasSubnational: true,
    higherIsBetter: true,
    usBenchmark: 64.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "cholesterol-screening",
    name: "Cholesterol Screening Rate",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who have had their blood cholesterol checked within the past 5 years.",
    apiSource: "cdc-places",
    apiCode: "CHOLSCREEN",
    hasSubnational: true,
    higherIsBetter: true,
    usBenchmark: 86.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "bp-medication",
    name: "Blood Pressure Medication Adherence",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ with high blood pressure who are currently taking blood pressure medication.",
    apiSource: "cdc-places",
    apiCode: "BPMED",
    hasSubnational: true,
    higherIsBetter: true,
    usBenchmark: 78.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "mammography",
    name: "Mammography Screening Rate",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of women aged 50-74 who have had a mammogram within the past 2 years.",
    apiSource: "cdc-places",
    apiCode: "MAMMOUSE",
    hasSubnational: true,
    higherIsBetter: true,
    usBenchmark: 76.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "colorectal-screening",
    name: "Colorectal Cancer Screening Rate",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of adults aged 45-75 who are up to date on colorectal cancer screening.",
    apiSource: "cdc-places",
    apiCode: "COLON_SCREEN",
    hasSubnational: true,
    higherIsBetter: true,
    usBenchmark: 72.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "mental-health-days",
    name: "Frequent Mental Distress",
    dimension: "experience-of-care",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who report 14 or more days of poor mental health in the past 30 days.",
    apiSource: "cdc-places",
    apiCode: "MHLTH",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 16.3,
    sourceUrl: "https://www.cdc.gov/places/",
  },

  // ── Per Capita Cost (4) ──
  {
    id: "health-spending-per-capita",
    name: "Health Spending per Capita",
    dimension: "per-capita-cost",
    unit: "USD",
    definition:
      "Total personal health care spending per capita in Maryland. Maryland operates under an All-Payer hospital model, making its cost structure unique among US states.",
    apiSource: "cdc-chronic",
    apiCode: "health-spending",
    hasSubnational: false,
    higherIsBetter: false,
    usBenchmark: 12555,
    sourceUrl: "https://data.cdc.gov/",
  },
  {
    id: "lack-health-insurance",
    name: "Uninsured Rate",
    dimension: "per-capita-cost",
    unit: "%",
    definition:
      "Percentage of adults aged 18-64 who currently lack health insurance coverage. Reflects financial barriers to care access.",
    apiSource: "cdc-places",
    apiCode: "ACCESS2",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 13.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "poor-physical-health",
    name: "Frequent Physical Distress",
    dimension: "per-capita-cost",
    unit: "%",
    definition:
      "Percentage of adults reporting 14+ days of poor physical health in the past 30 days. A proxy for disease burden and healthcare utilization.",
    apiSource: "cdc-places",
    apiCode: "PHLTH",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 12.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
  {
    id: "disability-status",
    name: "Disability Prevalence",
    dimension: "per-capita-cost",
    unit: "%",
    definition:
      "Percentage of adults aged 18+ who report any type of disability. Indicator of long-term care needs and cost drivers.",
    apiSource: "cdc-places",
    apiCode: "DISABILITY",
    hasSubnational: true,
    higherIsBetter: false,
    usBenchmark: 27.0,
    sourceUrl: "https://www.cdc.gov/places/",
  },
];

export function getIndicatorsByDimension(dimension: Dimension): Indicator[] {
  return indicators.filter((i) => i.dimension === dimension);
}

export function getIndicatorById(id: string): Indicator | undefined {
  return indicators.find((i) => i.id === id);
}
