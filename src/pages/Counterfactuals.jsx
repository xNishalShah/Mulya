import { SeverityPill } from "../components/Badges";
import { BONDS } from "../data/mockData";

export default function Counterfactuals() {
  const flagged = BONDS.filter((b) => b.severity !== "low");

  return (
    <div>
      <div className="page-head">
        <h2>Counterfactuals <span className="demo-tag">● demo data</span></h2>
        <p>Generated fair-value proposal for each flagged bond, with the attributed cause.</p>
      </div>
      <div className="cf-grid">
        {flagged.map((b) => {
          const counterfactual = (b.fair + (Math.random() * 0.06 - 0.03)).toFixed(2);
          return (
            <div className="cf-card" key={b.id}>
              <div className="cf-head">
                <div>
                  <h4>{b.name}</h4>
                  <div className="cf-issuer">{b.id} · {b.issuer}</div>
                </div>
                <SeverityPill s={b.severity} />
              </div>
              <div className="cf-row"><span className="k">Vendor price</span><span className="v">{b.vendor.toFixed(2)}</span></div>
              <div className="cf-row"><span className="k">Curve-implied fair value</span><span className="v">{b.fair.toFixed(2)}</span></div>
              <div className="cf-row"><span className="k">Generated counterfactual</span><span className="v">{counterfactual}</span></div>
              <div className="cf-row">
                <span className="k">Residual</span>
                <span className={"v " + (b.resid >= 0 ? "pos" : "neg")}>{b.resid > 0 ? "+" : ""}{b.resid} bps</span>
              </div>
              <div className="cf-explain">
                <b>Attributed cause: {b.cause}.</b> Reconstruction error concentrated in the
                short-end tenor bucket; Integrated Gradients attributes most of the signal to
                the last 3 trading sessions, consistent with {b.cause.toLowerCase()}.
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
