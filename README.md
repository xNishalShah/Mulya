# Mulya — Vendor Bond Price Consistency Checker

Frontend demo for Group 14's research project: a curve-anchored, generative
anomaly-detection pipeline for vendor bond prices, built for fund accountants,
middle-office/valuation teams, and treasury desks at small AMCs, PMS
providers, and NBFC treasuries.

This is the **web app shell** — login + dashboard UI — with mocked pipeline
output. The ML pipeline (NSS curve fitting, LSTM-AE/VAE anomaly scoring,
generative counterfactuals) is being built separately and will plug in
through `src/data/mockData.js`, which is where every screen currently reads
its data from.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Demo credentials

Shown on the login screen itself (click a row to autofill):

| Username | Password | Role |
|---|---|---|
| `accountant` | `demo123` | Fund Accountant |
| `middleoffice` | `demo123` | Middle Office |
| `treasury` | `demo123` | Treasury Desk |
| `admin` | `admin123` | Admin |

## Project structure

```
src/
  data/mockData.js      # USERS (auth), BONDS (flags), CURVE_POINTS, KPIS, REPORTS
                         # <- swap this file for real API calls when the backend exists
  components/            # Reusable pieces: Login, Sidebar, Topbar, CurveChart, FlagsTable, badges
  pages/                 # Dashboard.jsx (shell/router) + Overview, AnomalyQueue,
                         #   Counterfactuals, Reports
  App.jsx                # Top-level: shows Login or Dashboard based on auth state
  index.css              # All design tokens (colors, fonts) and component styles
```

## What's real vs. mocked

- **Real**: credential validation, routing between login/dashboard, all
  interactive UI (filters, nav, sign out).
- **Mocked**: bond data, curve points, KPIs, reports — all in
  `mockData.js`. No backend, no persistence — refreshing the page signs you
  out, since there's no session storage yet.

## Extending this later

- Swap `mockData.js` reads for `fetch()`/API calls once the pipeline has an
  endpoint — component code doesn't need to change, only where the data
  comes from.
- Add real auth (e.g. a lightweight FastAPI service + JWT) behind the same
  `Login` component — the credential-check logic is isolated in
  `src/components/Login.jsx`.
- Add a `flags` / `reviewer` / `status` table on the backend to make the
  Anomaly Queue's status column ("Open" → "In review" → "Cleared") reflect
  real reviewer actions instead of static mock state.

## Stack

Vite + React 19 · [recharts](https://recharts.org) for the yield curve chart
· [lucide-react](https://lucide.dev) for icons · plain CSS with design
tokens (no Tailwind/UI kit, so the visual identity stays specific to this
product).
