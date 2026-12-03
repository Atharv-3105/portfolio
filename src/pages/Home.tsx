import { useState } from "react";
import { Link } from "react-router";
import Bench from "../components/Bench.tsx";
import { Brick, Lamp, Rocker, SectionHead, inLane, useTitle, type LaneFilter } from "../components/ui.tsx";
import { building, flagships } from "../content/projects.ts";
import { about, site } from "../content/site.ts";
import { formatDate, postPath, posts, sectionLane, type Section } from "../lib/posts.ts";

type Entry = { role: string; org: string; dates: string; where: string; body: string; points: readonly string[] };

function Entries({ items }: { items: readonly Entry[] }) {
  return (
    <ol className="xp">
      {items.map((e) => (
        <li key={`${e.role} ${e.org}`}>
          <h3 className="xp-role">{e.role}</h3>
          <p className="xp-org">{e.org}</p>
          {(e.dates || e.where) && <p className="xp-when">{[e.dates, e.where].filter(Boolean).join(", ")}</p>}
          {e.body && <p className="xp-body">{e.body}</p>}
          {e.points.length > 0 && (
            <ul className="xp-points">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

function JournalColumn({ section }: { section: Section }) {
  const copy = site.journal.sections[section];
  const latest = posts.filter((p) => p.section === section).slice(0, 3);
  return (
    <div className="journal-col">
      <h3 className="brick-name">
        <Lamp lane={sectionLane(section)} />
        {copy.title}
      </h3>
      <p className="brick-line">{copy.intro}</p>
      {latest.length > 0 ? (
        <ul className="mini-rows">
          {latest.map((p) => (
            <li key={p.slug}>
              <Link to={postPath(p)}>{p.title}</Link>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
            </li>
          ))}
        </ul>
      ) : (
        <p className="fine">First posts are on the way.</p>
      )}
    </div>
  );
}

export default function Home() {
  useTitle();
  const [filter, setFilter] = useState<LaneFilter>("all");
  const selected = flagships.filter((p) => inLane(p.lane, filter)).slice(0, 6);
  const current = site.experience[0];
  const degree = site.education[0];

  return (
    <>
      {/* Who I am */}
      <div className="hero">
        <div>
          <h1 className="display">
            {site.name}.
            <br />
            {site.role}
          </h1>
          <p className="lede">{site.tagline}</p>
          <div className="actions">
            <a className="btn" href="#work">
              See my work
            </a>
            <Link className="text-link" to="/writing">
              Read the journal
            </Link>
            <a className="text-link" href={`mailto:${site.email}`}>
              Email me
            </a>
          </div>
        </div>

        <aside className="facts" aria-label="At a glance">
          <dl>
            <div>
              <dt>Now</dt>
              <dd>
                {current.role}, {current.org}
                <span>{current.dates}</span>
              </dd>
            </div>
            <div>
              <dt>Studied</dt>
              <dd>
                {degree.role}
                <span>
                  AKTU, {degree.dates}
                </span>
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{site.location}</dd>
            </div>
            <div>
              <dt>Open to</dt>
              <dd>
                {site.openTo.roles}
                <span>{site.openTo.locations.join(", ")}</span>
              </dd>
            </div>
            <div>
              <dt>Find me</dt>
              <dd className="facts-links">
                {site.links.map((l) => (
                  <a className="text-link" key={l.href} href={l.href} rel="noopener noreferrer">
                    {l.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* About, with the bench beside it */}
      <section className="section" aria-labelledby="home-about">
        <div className="split">
          <div>
            <h2 className="heading" id="home-about" style={{ marginBottom: 18 }}>
              About me
            </h2>
            <div className="prose-ui">
              {about.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h3 className="sub">What I work with</h3>
            <ul className="tags">
              {site.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p style={{ marginTop: 22 }}>
              <Link className="text-link" to="/about">
                More about how I got here
              </Link>
            </p>
          </div>
          <Bench />
        </div>
      </section>

      {/* Work */}
      <section className="section" id="work" aria-labelledby="home-work">
        <div className="section-head">
          <h2 className="heading" id="home-work">
            Selected work
          </h2>
          <Rocker value={filter} onChange={setFilter} />
        </div>
        <div className="bricks">
          {selected.map((p) => (
            <Brick key={p.slug} project={p} />
          ))}
        </div>
        <p style={{ marginTop: 28 }}>
          <Link className="text-link" to="/work">
            All projects
          </Link>
        </p>
      </section>

      {/* Experience and education */}
      <section className="section" aria-labelledby="home-xp">
        <div className="split">
          <div>
            <h2 className="heading" id="home-xp" style={{ marginBottom: 20 }}>
              Experience
            </h2>
            <Entries items={site.experience} />
          </div>
          <div>
            <h2 className="heading" style={{ marginBottom: 20 }}>
              Education
            </h2>
            <Entries items={site.education} />
            <dl className="notes">
              <div>
                <dt>Built from scratch in PyTorch</dt>
                <dd>{site.fromScratch}</dd>
              </div>
              <div>
                <dt>Problem solving</dt>
                <dd>{site.dsa}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* What is in progress */}
      <section className="section">
        <SectionHead title="On the bench now" />
        <div className="bricks">
          {building.map((p) => (
            <Brick key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* The journal */}
      <section className="section" aria-labelledby="home-journal">
        <div className="section-head">
          <h2 className="heading" id="home-journal">
            {site.journal.title}
          </h2>
          <Link className="text-link" to="/writing">
            All posts
          </Link>
        </div>
        <p className="lede" style={{ marginBottom: 28, maxWidth: "40em" }}>
          {site.journal.intro}
        </p>
        <div className="two">
          <JournalColumn section="ml" />
          <JournalColumn section="backend" />
        </div>
      </section>

      {/* Contact */}
      <section className="section" aria-labelledby="home-contact">
        <div className="contact">
          <div>
            <h2 className="heading" id="home-contact" style={{ marginBottom: 8 }}>
              Get in touch
            </h2>
            <p className="muted">
              {site.openTo.roles}, in {site.openTo.locations.slice(0, -1).join(", ")} or {site.openTo.locations.at(-1)}.
            </p>
          </div>
          <div className="actions">
            <a className="btn" href={`mailto:${site.email}`}>
              Email me
            </a>
            {site.links.slice(0, 2).map((l) => (
              <a className="text-link" key={l.href} href={l.href} rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
