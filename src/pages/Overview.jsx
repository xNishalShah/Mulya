import KPIRow from "../components/KPIRow";
import CurveChart from "../components/CurveChart";
import FlagsTable from "../components/FlagsTable";
import { BONDS } from "../data/mockData";

export default function Overview() {
  return (
    <div>
      <div className="page-head">
        <h2>Overview <span className="demo-tag">● demo data</span></h2>
        <p>Today's screening run across the quoted G-Sec and corporate bond universe.</p>
      </div>
      <KPIRow />
      <div className="grid-2">
        <div className="panel">
          <div className="panel-head">
            <h3>NSS fitted curve — today</h3>
            <div className="legend">
              <span><i className="legend-dot" style={{ background: "#D4A03C" }}></i>Fitted curve</span>
              <span><i className="legend-dot" style={{ background: "#D4693C" }}></i>Flagged</span>
            </div>
          </div>
          <CurveChart />
        </div>
        <div className="panel">
          <div className="panel-head"><h3>Recent flags</h3></div>
          <FlagsTable rows={BONDS.filter((b) => b.severity !== "low")} compact />
        </div>
      </div>
    </div>
  );
}
