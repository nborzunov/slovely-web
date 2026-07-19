import { Link } from "react-router-dom";
import { LandingMotion } from "../auth/LandingMotion";

export function NotFoundPage() {
  return (
    <LandingMotion>
      <div className="landing-page not-found-page">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="landing-nav">
          <Link className="landing-wordmark" to="/" aria-label="Slovely home">
            Slovely
          </Link>
        </header>
        <main id="main" className="not-found-main">
          <h1>Page not found</h1>
          <p>That page is not available right now.</p>
          <Link className="landing-cta" to="/">
            Back to home
          </Link>
        </main>
      </div>
    </LandingMotion>
  );
}
