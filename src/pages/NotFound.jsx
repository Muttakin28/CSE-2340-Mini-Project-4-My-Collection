import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page center">
      <h1>404: Page not found</h1>
      <p className="subtitle">This page does not exist.</p>
      <Link to="/" className="btn">
        Go to the home page
      </Link>
    </section>
  );
}
