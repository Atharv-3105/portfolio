import { Link } from "react-router";
import { useTitle } from "../components/ui.tsx";

export default function NotFound() {
  useTitle("Page not found");
  return (
    <section className="section">
      <h1 className="title" style={{ marginBottom: 16 }}>
        This page does not exist
      </h1>
      <p className="lede" style={{ marginBottom: 26 }}>
        The link may be old, or the post may have moved. Everything on the site is reachable from these two pages.
      </p>
      <div className="actions">
        <Link className="btn" to="/work">
          See the work
        </Link>
        <Link className="text-link" to="/writing">
          Read the journal
        </Link>
      </div>
    </section>
  );
}
