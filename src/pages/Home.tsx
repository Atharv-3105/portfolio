import { useState } from "react";
import { Link } from "react-router";
import Bench from "../components/Bench.tsx";
import { Brick, PostRows, Rocker, SectionHead, inLane, useTitle, type LaneFilter } from "../components/ui.tsx";
import { building, flagships } from "../content/projects.ts";
import { site } from "../content/site.ts";
import { posts } from "../lib/posts.ts";

export default function Home() {
  useTitle();
  const [filter, setFilter] = useState<LaneFilter>("all");
  const selected = flagships.filter((p) => inLane(p.lane, filter)).slice(0, 6);

  return (
    <>
      <div className="hero">
        <div>
          <h1 className="display">{site.headline}</h1>
          <p className="lede">{site.lede}</p>
          <div className="actions">
            <Link className="btn" to="/work">
              See the work
            </Link>
            <Link className="text-link" to="/writing">
              Read the writing
            </Link>
          </div>
        </div>
        <Bench />
      </div>

      <section className="section" aria-labelledby="home-work">
        <div className="section-head">
          <h2 className="heading" id="home-work">
            Work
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

      <section className="section">
        <SectionHead title="On the bench now" />
        <div className="bricks">
          {building.map((p) => (
            <Brick key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead title="Writing">
          <Link className="text-link" to="/writing">
            All posts
          </Link>
        </SectionHead>
        <PostRows posts={posts.slice(0, 4)} />
      </section>
    </>
  );
}
