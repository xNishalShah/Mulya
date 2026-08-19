const PAGE_TITLES = {
  overview: ["Overview", "Mulya / Overview"],
  queue: ["Anomaly Queue", "Mulya / Anomaly Queue"],
  counterfactuals: ["Counterfactuals", "Mulya / Counterfactuals"],
  reports: ["Reports", "Mulya / Reports"],
};

export default function Topbar({ page, user, onLogout }) {
  const [title, path] = PAGE_TITLES[page];
  return (
    <div className="topbar">
      <div className="topbar-intro">
        <div className="topbar-eyebrow">{path}</div>
        <h1>{title}</h1>
      </div>
      <div className="topbar-right">
        <span className="role-badge">{user.role}</span>
        <div className="user-chip">
          <div className="avatar">{user.initials}</div>
          <span className="name">{user.name}<small>Signed in</small></span>
          <button className="signout" onClick={onLogout}>Log out ↗</button>
        </div>
      </div>
    </div>
  );
}
