# Oura Insights Widget

Enhanced Oura Insights widget that replaces the Stats tile in a Next.js dashboard. Compact display with click-to-expand for detailed metrics, trends, and recommendations.

## Features

- **Compact display** – Fits in 1/3 of a row (same space as Weight/Daily Check-in widgets)
- **Readiness score prominent** – Main metric with emoji indicators (🟢 ≥85, 🟡 70-84, 🔴 <70)
- **Brief insight** – Shows insight/recommendation text
- **Click to expand** – Modal with:
  - Readiness & Sleep scores with trends
  - 3-day trend chart
  - Detailed recommendations
  - Historical context
- **Visual design** – Dark theme, navy/slate colors, color-coded borders (green/amber/red by readiness)
- **Mobile responsive** – Full-screen modal on small screens

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## Integration into Existing Dashboard

### 1. Copy the component

Copy `components/OuraInsightsCompact.js` into your project.

### 2. Add the API route

Copy `app/api/oura/route.js` (or ensure your existing Oura API returns this structure):

```json
{
  "readiness": 71,
  "sleep": 83,
  "resilience": null,
  "trend": "improving",
  "insight": "Readiness is good, sleep quality is excellent",
  "recommendation": "Go 100% - body is ready for intense workout",
  "last_updated": "2026-02-26T10:00:00Z",
  "readiness_trend": [65, 68, 71],
  "sleep_trend": [78, 81, 83]
}
```

### 3. Replace Stats tile in TodayCard

Replace the Stats tile with:

```jsx
import OuraInsightsCompact from '@/components/OuraInsightsCompact';

// In your grid (1/3 width):
<div className="min-h-[140px]">
  <OuraInsightsCompact />
</div>
```

### 4. Environment

For production, configure `OURA_ACCESS_TOKEN` and update the API route to call the real Oura API.

## Project Structure

```
├── app/
│   ├── api/oura/route.js    # Oura API endpoint
│   ├── dashboard/page.js    # Dashboard page
│   ├── globals.css
│   └── layout.js
├── components/
│   ├── OuraInsightsCompact.js  # Main widget
│   └── TodayCard.js            # Example layout
└── package.json
```

## License

MIT
