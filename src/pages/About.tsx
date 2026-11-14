import { Link } from "react-router";
import { SectionHead, useTitle } from "../components/ui.tsx";
import { about, site } from "../content/site.ts";

export default function About() {
  useTitle("About");
  return (
    <>
      <header className="page-head">
        <h1 className="title">About</h1>
        <div className="prose-ui">
          {about.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </header>

      <section className="section">
        <SectionHead title="How I got here" />
        <ol className="phases">
          {about.phases.map((ph) => (
            <li key={ph.title}>
              <p className="fine">{ph.when}</p>
              <h3>{ph.title}</h3>
              <p>{ph.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <SectionHead title="How I work" />
        <div className="two">
          {about.habits.map((h) => (
            <div className="brick" key={h.title}>
              <h3 className="brick-name">{h.title}</h3>
              <p className="brick-line" style={{ marginBottom: 0 }}>
                {h.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="Get in touch" />
        <p className="lede" style={{ marginBottom: 22 }}>
          I am glad to hear from people working on model serving, inference or the systems around them, and from anyone
          stuck on something I have written about.
        </p>
        <div className="actions">
          <a className="btn" href={`mailto:${site.email}`}>
            Email me
          </a>
          {site.links.map((l) => (
            <a className="text-link" key={l.href} href={l.href} rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
          <Link className="text-link" to="/writing">
            Journal
          </Link>
        </div>
      </section>
    </>
  );
}
