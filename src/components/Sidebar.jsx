import { LayoutDashboard, TrendingUp, Flag, Sparkles, FileText } from "lucide-react";

const NAV_ITEMS = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "overview", label: "Curve & Residuals", icon: TrendingUp },
  { key: "queue", label: "Anomaly Queue", icon: Flag },
  { key: "counterfactuals", label: "Counterfactuals", icon: Sparkles },
  { key: "reports", label: "Reports", icon: FileText },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <header className="sidebar">
      <button className="side-brand" onClick={() => onNavigate("overview")} aria-label="Go to overview">
        <span className="brand-orbit"><i></i></span>
        <span>mulya</span>
      </button>

      <nav className="site-nav" aria-label="Workspace navigation">
        {NAV_ITEMS.map((item, i) => (
          <button
            key={i}
            className={"nav-item" + (activePage === item.key ? " active" : "")}
            onClick={() => onNavigate(item.key)}
          >
            <item.icon size={13} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-foot">
        <div className="env-tag"><span className="sq"></span>Live workspace</div>
      </div>
    </header>
  );
}
