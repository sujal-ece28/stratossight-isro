# StratosSight

An AI-powered satellite air quality intelligence platform that estimates surface AQI, detects HCHO hotspots, visualizes biomass burning events, and provides interactive geospatial analytics using multi-satellite data fusion. Built with React, TypeScript, and Vite.

## Pages & Features

| Route | Page | Description |
|---|---|---|
| `/dashboard` | Mission Control | Overview metrics — national AQI, active fires, HCHO hotspots, satellite count, critical zones, data coverage. Live AQI map, 24h trend charts, city comparison. |
| `/surface-aqi` | Surface AQI | Satellite-estimated ground-level AQI across 10 Indian cities. Map, bar chart, and table views with a 24h timeline slider. |
| `/hcho-hotspots` | HCHO Hotspots | Formaldehyde concentration heatmap from Sentinel-5P TROPOMI. Hotspot cards and data table with risk classification (low → critical). |
| `/fire-analytics` | Fire Analytics | Active fire events from VIIRS/MODIS. Fire Radiative Power (FRP) chart, interactive fire map, event cards, and data table. |
| `/pollutant-explorer` | Pollutant Explorer | Per-pollutant cards (PM₂.₅, PM₁₀, NO₂, O₃, CO, SO₂, HCHO), radar chart showing % of WHO safe limits, and 24h trend comparison. |
| `/historical-trends` | Historical Trends | 30-day AQI trend comparison across Delhi, Mumbai, Bengaluru, and Kolkata. Per-pollutant 24h charts and a statistics summary table. |
| `/geospatial` | Geospatial View | Unified map with switchable layers — AQI, HCHO heatmap, and fire events. Includes AQI scale, HCHO risk, and FRP intensity legends. |
| `/about` | About | Platform capabilities, data sources table (Sentinel-5P, MODIS, VIIRS, INSAT-3DR), and tech stack. |
| `/docs` | Documentation | API reference and integration guides. |

## Data Sources

| Satellite | Instrument | Agency | Parameters | Resolution | Revisit |
|---|---|---|---|---|---|
| Sentinel-5P | TROPOMI | ESA | NO₂, O₃, SO₂, HCHO, CO, CH₄ | 3.5 × 5.5 km | Daily |
| MODIS Terra/Aqua | MODIS | NASA | AOD, Fire, Land Surface | 250m–1km | 1–2 days |
| VIIRS | VIIRS | NASA/NOAA | Fire, Aerosol, Surface Reflectance | 375m | Daily |
| INSAT-3DR | Imager | ISRO | Cloud, Water Vapor, SST | 1–4 km | 30 min |

## Data Model

Key types defined in `src/types/index.ts`:

- `AQIReading` — location, coordinates, AQI, PM₂.₅, PM₁₀, NO₂, O₃, CO, SO₂, trend, source
- `HCHOHotspot` — coordinates, intensity (0–1), concentration (ppb), area (km²), risk level
- `FireEvent` — coordinates, brightness (K), FRP (MW), confidence (%), biome, area (ha)
- `PollutantData` — current value, unit, trend, change, WHO safe limit
- `DeviceReading` — satellite node ID, region, readings map, active/inactive status
- `TimeSeriesPoint` — ISO timestamp + value, used for all 24h and 30-day charts

## Project Structure

```
src/
├── app/            # Router setup (React Router v7)
├── components/
│   ├── cards/      # MetricCard, AQICard, FireCard, HotspotCard, PollutantCard
│   ├── charts/     # AQIBarChart, TimeSeriesChart, MultiLineChart, PollutantRadar
│   ├── layout/     # AppLayout, Sidebar, Topbar, Footer
│   ├── maps/       # AQIMap, FireMap, HCHOHeatmap (React Leaflet)
│   ├── sections/   # HeroSection, Tabs, TimelineSlider, PollutantSelector
│   └── ui/         # Card, Badge, Table
├── data/           # Static mock data (AQI readings, fire events, hotspots, time series)
├── hooks/
├── pages/          # One file per route
├── services/
├── types/          # TypeScript interfaces
└── utils/          # AQI category/color helpers, formatters
```

## Tech Stack

- **React 19**, TypeScript, Vite
- **Tailwind CSS v4**, Radix UI (Dialog, Select, Tabs, Tooltip), Framer Motion
- **Recharts** — bar, line, multi-line, radar charts
- **React Leaflet** — interactive maps (AQI markers, HCHO heatmap, fire event markers)
- **React Router v7**, Lucide React, clsx, tailwind-merge

## Getting Started

```bash
npm install
npm run dev
```

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint |

## AQI Scale

| Category | AQI Range | Color |
|---|---|---|
| Good | 0–50 | Green |
| Moderate | 51–100 | Yellow |
| Unhealthy for Sensitive | 101–150 | Orange |
| Unhealthy | 151–200 | Red |
| Very Unhealthy | 201–300 | Dark Red |
| Hazardous | 300+ | Purple |
