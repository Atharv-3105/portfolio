import { Link, useParams } from "react-router";
import { Lamp, PostRows, useTitle } from "../components/ui.tsx";
import { findProject } from "../content/projects.ts";
import { posts } from "../lib/posts.ts";
import NotFound from "./NotFound.tsx";

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const project = findProject(slug);
  useTitle(project?.page ? project.name : undefined);

  if (!project?.page) return <NotFound />;
  const { page } = project;
  const related = posts.filter((p) => p.project.toLowerCase() === project.name.toLowerCase());

  return (
    <article className="section">
      <Link className="text-link back" to="/work">
        All work
      </Link>
      <div className="sheet">
        <p className="kicker">
          <Lamp lane={project.lane} />
          <span>{project.period}</span>
        </p>
        <h1 className="title" style={{ marginBottom: 18 }}>
          {project.name}
        </h1>
        <p className="lede" style={{ maxWidth: "38em", marginBottom: 22 }}>
          {page.summary}
        </p>
        <div className="actions">
          {project.repo && (
            <a className="btn" href={project.repo} rel="noopener noreferrer">
              View the code
            </a>
          )}
          {project.demo && (
            <a className="text-link" href={project.demo} rel="noopener noreferrer">
              Try the demo
            </a>
          )}
        </div>

        <dl className="readings">
          {page.results.map((r) => (
            <div className="reading" key={r.label}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>

        <section className="part">
          <h2>How it works</h2>
          {page.how.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="part">
          <h2>What broke</h2>
          <ul className="plain">
            {page.broke.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <section className="part">
          <h2>Not done yet</h2>
          <ul className="plain">
            {page.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section className="part">
          <h2>Built with</h2>
          <ul className="tags">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </div>

      {related.length > 0 && (
        <section style={{ paddingTop: 56 }}>
          <h2 className="heading" style={{ marginBottom: 24 }}>
            Written about this
          </h2>
          <PostRows posts={related} />
        </section>
      )}
    </article>
  );
}
