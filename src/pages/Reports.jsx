import { REPORTS } from "../data/mockData";

export default function Reports() {
  return (
    <div>
      <div className="page-head">
        <h2>Reports <span className="demo-tag">● demo data</span></h2>
        <p>Exportable, auditor-facing summaries for each flagged bond or reporting period.</p>
      </div>
      <div className="panel">
        {REPORTS.map((r, i) => (
          <div className="report-row" key={i}>
            <div>
              <div className="rt">{r.title}</div>
              <div className="rs">{r.sub}</div>
            </div>
            <button className="export-btn">Export PDF</button>
          </div>
        ))}
      </div>
    </div>
  );
}
