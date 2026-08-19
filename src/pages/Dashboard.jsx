import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Overview from "./Overview";
import AnomalyQueue from "./AnomalyQueue";
import Counterfactuals from "./Counterfactuals";
import Reports from "./Reports";

export default function Dashboard({ user, onLogout }) {
  const [page, setPage] = useState("overview");

  return (
    <div className="app">
      <Sidebar activePage={page} onNavigate={setPage} />
      <div className="main">
        <Topbar page={page} user={user} onLogout={onLogout} />
        <div className="content">
          {page === "overview" && <Overview />}
          {page === "queue" && <AnomalyQueue />}
          {page === "counterfactuals" && <Counterfactuals />}
          {page === "reports" && <Reports />}
        </div>
      </div>
    </div>
  );
}
