import { useState } from "react";
import { Brick, Lamp, Rocker, SectionHead, inLane, useTitle, type LaneFilter } from "../components/ui.tsx";
import { building, flagships, more } from "../content/projects.ts";

export default function Work() {
  useTitle("Work");
  const [filter, setFilter] = useState<LaneFilter>("all");
  const pick = <T extends { lane: "ml" | "sys" | "both" }>(list: T[]) => list.filter((p) => inLane(p.lane, filter));

  const shown = pick(flagships);
  const bench = pick(building);
  const rest = pick(more);

  return (
    <>
      <header className="page-head">
        <h1 className="title">Work</h1>
        <p className="lede" style={{ marginBottom: 24 }}>
          Saffron lamps are models. Peacock lamps are systems. Most of what I build needs both. Every project says what
          is not done.
        </p>
        <Rocker value={filter} onChange={setFilter} />
      </header>

      <section className="section" aria-label="Projects">
        <div className="bricks">
          {shown.map((p) => (
            <Brick key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {bench.length > 0 && (
        <section className="section">
          <SectionHead title="On the bench now" />
          <div className="bricks">
            {bench.map((p) => (
              <Brick key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="section">
          <SectionHead title="Earlier and smaller" />
          <ul className="rows">
            {rest.map((p) => (
              <li key={p.slug}>
                <Lamp lane={p.lane} />
                {p.repo ? (
                  <a className="row-title" href={p.repo} rel="noopener noreferrer">
                    {p.name}
                  </a>
                ) : (
                  <span className="row-title">{p.name}</span>
                )}
                <span className="row-meta">{p.period}</span>
                <p className="row-body">{p.line}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
