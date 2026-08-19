// Demo credential store.
// In a real deployment this becomes an API call to an auth service —
// nothing in the UI layer needs to change when that swap happens.
export const USERS = {
  accountant:   { password: "demo123", role: "Fund Accountant",  name: "Priya Menon",  initials: "PM" },
  middleoffice: { password: "demo123", role: "Middle Office",    name: "Arjun Rao",    initials: "AR" },
  treasury:     { password: "demo123", role: "Treasury Desk",    name: "Kabir Shah",   initials: "KS" },
  admin:        { password: "admin123",role: "Admin",            name: "Admin User",   initials: "AU" },
};

// Mock output of the anomaly-detection pipeline (curve fit -> residuals ->
// LSTM-AE/VAE scoring -> counterfactual generation -> cause classification).
// Replace this with a fetch to the pipeline's API once it's wired up.
export const BONDS = [
  { id: "IN0020220079", name: "7.18% GS 2033",       issuer: "GoI",       vendor: 101.42, fair: 100.85, resid: 57,  cause: "Off-curve drift",     severity: "high",   status: "open" },
  { id: "INE134E08LU2", name: "PFC 7.60% 2030",       issuer: "PFC Ltd",   vendor: 104.75, fair: 102.90, resid: 178, cause: "Stale quote",          severity: "high",   status: "open" },
  { id: "INE261F09CV1", name: "NABARD 7.35% 2028",    issuer: "NABARD",    vendor: 99.85,  fair: 100.62, resid: -76, cause: "Fat-finger suspected", severity: "medium", status: "review" },
  { id: "INE040A08834", name: "HDFC Bank 7.90% 2029",  issuer: "HDFC Bank", vendor: 102.33, fair: 101.95, resid: 37,  cause: "Credit stress",        severity: "medium", status: "review" },
  { id: "IN0020210154", name: "6.79% GS 2034",        issuer: "GoI",       vendor: 98.20,  fair: 98.31,  resid: -11, cause: "Within tolerance",     severity: "low",    status: "cleared" },
  { id: "INE053F09EZ0", name: "IRFC 7.04% 2031",      issuer: "IRFC",      vendor: 100.10, fair: 100.05, resid: 5,   cause: "Within tolerance",     severity: "low",    status: "cleared" },
];

// Fitted NSS curve points (tenor in years -> yield %).
export const CURVE_POINTS = [
  { tenor: "1Y", years: 1,  yield: 6.62 },
  { tenor: "2Y", years: 2,  yield: 6.71 },
  { tenor: "3Y", years: 3,  yield: 6.79 },
  { tenor: "5Y", years: 5,  yield: 6.94, flagYield: 6.90 },
  { tenor: "7Y", years: 7,  yield: 7.02 },
  { tenor: "10Y", years: 10, yield: 7.08, flagYield: 7.28 },
  { tenor: "15Y", years: 15, yield: 7.14 },
  { tenor: "20Y", years: 20, yield: 7.18 },
  { tenor: "30Y", years: 30, yield: 7.21 },
];

export const KPIS = [
  { label: "Bonds screened today", value: "1,284", delta: "+62 vs yesterday", dir: "up" },
  { label: "Flags raised", value: "6", delta: "+2 vs yesterday", dir: "up" },
  { label: "High severity", value: "2", delta: "unchanged", dir: "flat" },
  { label: "Avg |residual|", value: "48 bps", delta: "-6 bps vs yesterday", dir: "down" },
];

export const REPORTS = [
  { title: "Daily flag summary — today", sub: "6 flags · 2 high severity · generated 07:40 IST" },
  { title: "Weekly consistency report", sub: "5 trading days · trend view · generated Monday" },
  { title: "Audit trail export — NABARD 7.35% 2028", sub: "Full review chain: flag → review → resolution notes" },
];
