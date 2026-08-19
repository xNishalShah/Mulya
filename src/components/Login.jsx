import { useState } from "react";
import { USERS } from "../data/mockData";
import CurveHero from "./CurveHero";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setError("");
    const u = USERS[username.trim().toLowerCase()];
    if (!u || u.password !== password) {
      setError("Username or password is incorrect. Try one of the demo credentials below.");
      return;
    }
    setLoading(true);
    // Simulated network delay — swap for a real auth request later.
    setTimeout(() => {
      onLogin({ ...u, username: username.trim().toLowerCase() });
    }, 550);
  };

  const fillCred = (uname, pw) => {
    setUsername(uname);
    setPassword(pw);
    setError("");
  };

  return (
    <div className="login-wrap">
      <div className="login-brand">
        <div className="brand-mark">
          <span className="dot"></span>
          <span>Mulya</span>
        </div>
        <div className="brand-hero">
          <h1 className="serif">
            Every vendor price, <em>checked against the curve</em>, not just trusted.
          </h1>
          <p>
            Curve-anchored anomaly detection for fund accountants, valuation teams, and
            treasury desks who mark bonds without Bloomberg-grade infrastructure.
          </p>
          <CurveHero />
        </div>
        <div className="brand-foot">
          <div aria-hidden="true">&nbsp;</div>
          <div aria-hidden="true">&nbsp;</div>
        </div>
      </div>

      <div className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <div className="eyebrow">Secure sign-in</div>
          <h2>Welcome back</h2>
          <p className="sub">Sign in to review today's flagged bond prices.</p>

          {error && <div className="err-msg">{error}</div>}

          <div className="field">
            <label htmlFor="u">Username</label>
            <input
              id="u"
              className={"focus-ring" + (error ? " err" : "")}
              placeholder="e.g. accountant"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="field">
            <label htmlFor="p">Password</label>
            <input
              id="p"
              type="password"
              className={"focus-ring" + (error ? " err" : "")}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <button className="login-btn focus-ring" disabled={loading || !username || !password}>
            {loading ? "Signing in…" : "Sign in"}
          </button>

          <div className="demo-creds">
            <div className="t">Demo credentials — click to fill</div>
            {Object.entries(USERS).map(([uname, u]) => (
              <div className="cred-row" key={uname}>
                <span className="role">{u.role}</span>
                <button type="button" className="val" onClick={() => fillCred(uname, u.password)}>
                  {uname} / {u.password}
                </button>
              </div>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
}
