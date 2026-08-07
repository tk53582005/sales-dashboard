Japanese version: [README_ja.md](README_ja.md)

# Sales Dashboard

A sales analytics dashboard built around the KPIs a sales manager actually uses to make decisions — not just data visualization for its own sake.

**Live Demo:** https://sales-dashboard-green-rho.vercel.app
**Repository:** https://github.com/tk53582005/sales-dashboard

## What This Project Is

A single-page dashboard showing total revenue, month-over-month change, order count, new-vs-existing customer ratio, a revenue trend chart, and a top-5 customer ranking.

## Why I Built It

After 15 years in B2B sales, I know which numbers a sales manager actually looks at every week: not just "how much did we sell," but "is it growing," "how many deals," "are we too dependent on existing accounts," and "who are our most important customers right now." Most portfolio dashboards visualize whatever data is easiest to fake. This one is designed around the metrics I've personally used to make decisions, then implemented as a real, working data visualization app.

## Key Features

- KPI display: total revenue, month-over-month change, order count, new-vs-existing customer ratio
- Monthly revenue trend line chart
- New vs. existing customer revenue split
- Top-5 customer ranking by revenue
- Responsive layout

## Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **Charts:** Recharts

## Architecture

- Client-side single-page app (Vite + React), no backend — data is loaded and transformed in the browser, then passed to Recharts components
- KPI cards and charts are built as reusable components driven by a shared dataset, so the same underlying data powers every visualization on the page

## How to Run

```bash
npm install
npm run dev
```

## Future Improvements

- Date-range filtering instead of a fixed period
- CSV/Excel import so the dashboard can run on a client's actual sales data
- Export to PDF/image for sharing in reports