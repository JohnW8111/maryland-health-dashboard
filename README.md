# Maryland Health Dashboard

A state-level health dashboard for Maryland organized by the **Triple Aim** framework (Berwick, Nolan, Whittington, 2008). Tracks 24 health indicators across three dimensions, benchmarked against US national averages.

## Triple Aim Dimensions

| Dimension | Indicators | Data Sources |
|-----------|-----------|--------------|
| **Population Health** | 12 | CDC PLACES, CDC Chronic Disease Indicators |
| **Experience of Care** | 8 | CDC PLACES |
| **Per Capita Cost** | 4 | CDC PLACES, CDC Chronic Disease Indicators |

## Key Features

- **24 health indicators** covering chronic disease, behavioral risk factors, preventive care, and cost
- **Benchmarked against US national averages** with color-coded status badges (better/near/below)
- **County-level data** available for 18 of 24 indicators via CDC PLACES (all 24 Maryland jurisdictions)
- **Trend charts** showing historical data with US benchmark reference lines
- **Maryland context** — notes the state's unique All-Payer hospital rate-setting system
- **Live API data** from CDC with 24-hour in-memory caching and published-data fallbacks

## Data Sources

| Source | Type | Indicators | API |
|--------|------|-----------|-----|
| [CDC PLACES](https://www.cdc.gov/places/) | County-level prevalence | 18 | Socrata SODA (free, no key) |
| [CDC Chronic Disease Indicators](https://data.cdc.gov/) | State-level trends | 6 | Socrata SODA (free, no key) |
| [Maryland Open Data](https://opendata.maryland.gov/) | State-specific datasets | Available as backup | Socrata SODA (free, no key) |

All data sources are free, require no API key, and return JSON via Socrata SODA API.

## Indicators

### Population Health (12)
- Life Expectancy at Birth
- Infant Mortality Rate
- Obesity Prevalence (Adults)
- Diabetes Prevalence
- Current Smoking Prevalence
- Drug Overdose Death Rate
- Physical Inactivity
- Binge Drinking Prevalence
- Depression Prevalence
- High Blood Pressure
- Cancer Mortality Rate
- Heart Disease Mortality Rate

### Experience of Care (8)
- Health Insurance Coverage
- Annual Checkup Rate
- Dental Visit Rate
- Cholesterol Screening Rate
- Blood Pressure Medication Adherence
- Mammography Screening Rate
- Colorectal Cancer Screening Rate
- Frequent Mental Distress

### Per Capita Cost (4)
- Health Spending per Capita
- Uninsured Rate
- Frequent Physical Distress
- Disability Prevalence

## Tech Stack

- **Next.js 16** with App Router
- **React 19**
- **Recharts** for trend and bar charts
- **Tailwind CSS 4** for styling
- **TypeScript** throughout

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── api/indicators/route.ts   # API endpoint (bulk + individual)
│   ├── dimension/[slug]/page.tsx  # Dimension detail view
│   ├── indicator/[id]/page.tsx    # Indicator trend chart + metadata
│   ├── about/page.tsx             # Framework + data source documentation
│   ├── layout.tsx                 # Header, footer, navigation
│   └── page.tsx                   # Home overview
├── components/
│   ├── DimensionSection.tsx       # Grouped indicator cards
│   ├── IndicatorCard.tsx          # Individual indicator summary
│   ├── StatusBadge.tsx            # US benchmark comparison badge
│   ├── TrendChart.tsx             # Recharts line chart with benchmark
│   ├── SubnationalChart.tsx       # County-level bar chart
│   └── LoadingGrid.tsx            # Skeleton loading states
└── lib/
    ├── indicators.ts              # Indicator definitions (source of truth)
    ├── cache.ts                   # In-memory cache (24-hour TTL)
    └── api/
        ├── fetch-indicator.ts     # Source router
        ├── cdc-places.ts          # CDC PLACES API client
        ├── cdc-chronic.ts         # CDC Chronic Disease API client
        └── maryland-open-data.ts  # Maryland Open Data API client
```

## Maryland Health Context

Maryland is the only US state operating under an **All-Payer hospital rate-setting system**, where hospital rates are regulated for all payers (Medicare, Medicaid, and commercial insurance). This makes direct cost comparisons with other states more nuanced.

The state also has significant health disparities across its urban centers (Baltimore City, Prince George's County) and suburban/rural jurisdictions, which the county-level CDC PLACES data helps illuminate.

## Related Dashboards

This dashboard is part of a series applying the Triple Aim framework at different geographic levels:

- **US Health Dashboard** — National indicators benchmarked against OECD averages
- **DRC Health Dashboard** — Democratic Republic of Congo with modified Triple Aim
- **Bolivia Health Dashboard** — Bolivia with modified Triple Aim

## Framework Citation

Berwick DM, Nolan TW, Whittington J. "The Triple Aim: Care, Health, and Cost." *Health Affairs*. 2008 May-Jun;27(3):759-69. DOI: 10.1377/hlthaff.27.3.759.

Measurement guide: Stiefel M, Nolan K. *A Guide to Measuring the Triple Aim: Population Health, Experience of Care, and Per Capita Cost.* IHI Innovation Series white paper. Cambridge, MA: Institute for Healthcare Improvement; 2012.
