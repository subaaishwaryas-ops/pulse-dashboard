# Pulse — BI Dashboard

React + Recharts business intelligence dashboard. Version A (static/demo data).

## Project structure

```
src/
  components/
    StatCard.jsx        ← 4 KPI cards (revenue, users, signups, churn)
    Sidebar.jsx         ← Navigation sidebar with active state
    ThemeToggle.jsx     ← Dark / light mode toggle
    DateRangePicker.jsx ← Filter buttons (7d / 30d / 90d / 12mo)
    RevenueChart.jsx    ← Line chart (trend) + stacked bar (by category)
    UserChart.jsx       ← Area chart (DAU) + Pie chart (plans) + Top 10 table
    PLTable.jsx         ← Composed chart + P&L table + CSV export
  data/
    mockData.js         ← All mock data in one place — swap for API calls
  hooks/
    useTheme.js         ← Dark/light theme toggle logic
  App.jsx               ← Root — routes between pages
  index.css             ← CSS variables for theming (dark + light)
  index.js              ← React entry point
```

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start
# Opens at http://localhost:3000
```

## Upgrading to Version B (REST API backend)

1. In `src/data/mockData.js`, replace the exported arrays with async fetch calls
2. Use `useEffect` + `useState` in each chart component to load data
3. Wire `DateRangePicker`'s `onRangeChange` to refetch with the selected period

Example:
```js
// In RevenueChart.jsx
const [data, setData] = useState([]);
useEffect(() => {
  fetch(`/api/revenue?range=${range}`)
    .then(r => r.json())
    .then(setData);
}, [range]);
```

## Upgrading to Version C (CSV upload)

1. Add a file `<input type="file" accept=".csv">` to a new `CSVUpload.jsx` component
2. Use [PapaParse](https://www.papaparse.com/) to parse the uploaded file:
```bash
npm install papaparse
```
```js
import Papa from 'papaparse';
Papa.parse(file, { header: true, complete: result => setData(result.data) });
```
3. Pass parsed data as props into `RevenueChart`, `UserChart`, `PLTable`

## Deploy

**Vercel (frontend only):**
```bash
npm install -g vercel
vercel
```

**Full stack (Version B):**
- Frontend → Vercel
- Backend (FastAPI/Node) → Railway (free tier)
