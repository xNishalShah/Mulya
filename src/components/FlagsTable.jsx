import { SeverityPill, StatusTag } from "./Badges";

export default function FlagsTable({ rows, compact }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Bond</th>
          <th>Vendor</th>
          <th>Fair value</th>
          <th>Residual</th>
          {!compact && <th>Cause</th>}
          <th>Severity</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((b) => (
          <tr key={b.id}>
            <td>
              <div className="bond-name">{b.name}</div>
              <div className="bond-id">{b.id} · {b.issuer}</div>
            </td>
            <td className="num">{b.vendor.toFixed(2)}</td>
            <td className="num">{b.fair.toFixed(2)}</td>
            <td className={"num " + (b.resid >= 0 ? "pos" : "neg")}>
              {b.resid > 0 ? "+" : ""}{b.resid} bps
            </td>
            {!compact && <td style={{ color: "var(--text-muted)", fontSize: "12.5px" }}>{b.cause}</td>}
            <td><SeverityPill s={b.severity} /></td>
            <td><StatusTag s={b.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
