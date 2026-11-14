import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import type { Lane, Project } from "../content/projects.ts";
import { formatDate, postPath, sectionLane, type Post } from "../lib/posts.ts";
import { site } from "../content/site.ts";

/** Sets the tab title for a page. */
export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : site.name;
  }, [title]);
}

const laneName: Record<Lane, string> = { ml: "Models", sys: "Systems", both: "Models and systems" };

/** A coloured lamp: saffron for models, peacock for systems, split for both. Hollow means in progress. */
export function Lamp({ lane, hollow = false }: { lane: Lane; hollow?: boolean }) {
  return (
    <span className="lamp" data-lane={lane} data-hollow={hollow}>
      <span className="sr-only">
        {laneName[lane]}
        {hollow ? ", in progress" : ""}
      </span>
    </span>
  );
}

export type LaneFilter = "all" | "ml" | "sys";

/** The Models / Both / Systems switch. */
export function Rocker({
  value,
  onChange,
  labels = { ml: "Models", sys: "Systems" },
}: {
  value: LaneFilter;
  onChange: (v: LaneFilter) => void;
  labels?: { ml: string; sys: string };
}) {
  const options: { value: LaneFilter; label: string }[] = [
    { value: "ml", label: labels.ml },
    { value: "all", label: "Both" },
    { value: "sys", label: labels.sys },
  ];
  return (
    <div className="rocker" role="group" aria-label="Filter by lane">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export const inLane = (lane: Lane, filter: LaneFilter) => filter === "all" || lane === "both" || lane === filter;

export function Brick({ project }: { project: Project }) {
  const body = (
    <>
      <h3 className="brick-name">
        <Lamp lane={project.lane} hollow={project.state === "building"} />
        {project.name}
      </h3>
      <p className="brick-line">{project.line}</p>
      <p className="brick-figure">{project.figure}</p>
      <p className="brick-undone">
        <b>Not done yet:</b> {project.undone}
      </p>
    </>
  );
  if (project.page) {
    return (
      <Link className="brick" to={`/work/${project.slug}`}>
        {body}
      </Link>
    );
  }
  if (project.repo) {
    return (
      <a className="brick" href={project.repo} rel="noopener noreferrer">
        {body}
      </a>
    );
  }
  return <div className="brick">{body}</div>;
}

export function PostRows({ posts }: { posts: Post[] }) {
  return (
    <ul className="rows">
      {posts.map((p) => (
        <li key={postPath(p)}>
          <Lamp lane={sectionLane(p.section)} />
          <Link className="row-title" to={postPath(p)}>
            {p.title}
          </Link>
          <span className="row-meta">
            <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} min
            {p.draft ? ", draft" : ""}
          </span>
          <p className="row-body">{p.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="section-head">
      <h2 className="heading">{title}</h2>
      {children}
    </div>
  );
}
