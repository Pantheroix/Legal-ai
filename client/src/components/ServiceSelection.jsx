import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function ServiceSelection() {
  const { user } = useAuth();
  return (
    <main className="service-dashboard">
      <p className="service-eyebrow">YOUR LAWGLIDER WORKSPACE</p>
      <h2>What can we help you with, {user.name.split(/\s+/)[0]}?</h2>
      <p className="service-intro">Choose a service to get started. We're here to make the details a little clearer.</p>
      <div className="service-grid">
        <Link className="service-card" to="/dashboard/documents">
          <span className="service-icon" aria-hidden="true">▤</span>
          <span className="service-card-body"><strong>Document Simplifier</strong><span>Upload a legal document and understand its key points, rights, and obligations.</span></span>
          <span className="service-action">Simplify a document <span aria-hidden="true">↗</span></span>
        </Link>
        <Link className="service-card" to="/scheme">
          <span className="service-icon scheme-icon" aria-hidden="true">⌕</span>
          <span className="service-card-body"><strong>Scheme Finder</strong><span>Explore government schemes and find information relevant to you.</span></span>
          <span className="service-action">Explore schemes <span aria-hidden="true">↗</span></span>
        </Link>
      </div>
      <p className="service-chat-hint"><span aria-hidden="true">✦</span> Have a question? Open the legal assistant in the corner of your screen.</p>
    </main>
  );
}
