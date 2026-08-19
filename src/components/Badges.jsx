export function SeverityPill({ s }) {
  const label = s === "high" ? "High" : s === "medium" ? "Medium" : "Low";
  return <span className={"pill " + s}>{label}</span>;
}

const STATUS_MAP = {
  open: ["Open", "open"],
  review: ["In review", "review"],
  cleared: ["Cleared", "cleared"],
};

export function StatusTag({ s }) {
  const [label, cls] = STATUS_MAP[s];
  return <span className={"status-tag " + cls}>{label}</span>;
}
