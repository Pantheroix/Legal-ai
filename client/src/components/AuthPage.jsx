import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "../css/Auth.css";

export default function AuthPage({ mode }) {
  const signup = mode === "signup";
  const { user, authenticate } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setError(""); setBusy(true);
    try { await authenticate(mode, { name, email, password }); navigate("/dashboard", { replace: true }); }
    catch (err) { setError(err.message === "Failed to fetch" ? "Could not connect to the server. Make sure it is running." : err.message); }
    finally { setBusy(false); }
  }
  return (
    <main className="auth-page">
      <Link className="auth-brand" to="/">LAWGLIDER<span>.</span></Link>
      <div className="auth-shell">
        <aside className="auth-intro">
          <span className="auth-intro-label">A LITTLE CLARITY GOES A LONG WAY</span>
          <h1>Understand the details.<br /><em>Move forward with confidence.</em></h1>
          <p>Your legal documents, explained in a way that makes sense.</p>
          <div className="auth-intro-note"><span>✦</span><div><strong>Clarity, in your corner.</strong><br />Simple explanations for the moments that matter.</div></div>
        </aside>
        <section className="auth-panel" aria-labelledby="auth-title">
          <Link className="auth-back" to="/">← Back to home</Link>
          <p className="auth-eyebrow">{signup ? "GET STARTED" : "WELCOME BACK"}</p>
          <h2 id="auth-title">{signup ? "Create your account" : "Log in to Lawglider"}</h2>
          <p className="auth-subtitle">{signup ? "A clearer way to navigate legal documents starts here." : "Pick up where you left off with your documents."}</p>
          {user && <p className="auth-current-session">Currently signed in as {user.name}. Enter credentials below to switch accounts, or <Link to="/dashboard">return to your dashboard</Link>.</p>}
          <form className="auth-form" onSubmit={submit}>
            {signup && <label>Full name<input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required maxLength={100} /></label>}
            <label>Email address<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required maxLength={254} /></label>
            <label>Password<input type="password" autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={signup ? "At least 8 characters" : "Enter your password"} minLength={8} maxLength={128} required /></label>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button type="submit" disabled={busy}>{busy ? "Please wait..." : signup ? "Create account" : "Log in"} <span aria-hidden="true">→</span></button>
          </form>
          <p className="auth-switch">{signup ? "Already have an account?" : "New to Lawglider?"} <Link to={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Create an account"}</Link></p>
        </section>
      </div>
    </main>
  );
}
