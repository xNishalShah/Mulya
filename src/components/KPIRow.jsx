import { KPIS } from "../data/mockData";

export default function KPIRow() {
  return (
    <div className="kpi-row">
      {KPIS.map((k, i) => (
        <div className="kpi-card" key={i}>
          <div className="label">{k.label}</div>
          <div className="value">{k.value}</div>
          <div className={"delta " + (k.dir === "up" ? "up" : k.dir === "down" ? "down" : "")}>
            {k.delta}
          </div>
        </div>
      ))}
    </div>
  );
}
