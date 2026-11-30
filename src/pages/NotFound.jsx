import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </section>
  );
}
