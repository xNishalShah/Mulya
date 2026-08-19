import { useState } from "react";
import FlagsTable from "../components/FlagsTable";
import { BONDS } from "../data/mockData";

const FILTERS = ["all", "high", "medium", "low"];

export default function AnomalyQueue() {
  const [filter, setFilter] = useState("all");
  const rows = filter === "all" ? BONDS : BONDS.filter((b) => b.severity === filter);

  return (
    <div>
      <div className="page-head">
        <h2>Anomaly queue <span className="demo-tag">● demo data</span></h2>
        <p>Every bond flagged by the reconstruction-error scorer, sorted by severity.</p>
      </div>
      <div className="filters">
        {FILTERS.map((f) => (
          <button key={f} className={"chip" + (filter === f ? " active" : "")} onClick={() => setFilter(f)}>
            {f === "all" ? "All" : f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div className="panel">
        <FlagsTable rows={rows} />
      </div>
    </div>
  );
}
