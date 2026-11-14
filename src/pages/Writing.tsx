import { useMemo, useState } from "react";
import { PostRows, Rocker, inLane, useTitle, type LaneFilter } from "../components/ui.tsx";
import { site } from "../content/site.ts";
import { posts, sectionLane } from "../lib/posts.ts";

export default function Writing() {
  useTitle("Journal");
  const [filter, setFilter] = useState<LaneFilter>("all");
  const [tag, setTag] = useState<string | null>(null);

  const inFilter = useMemo(() => posts.filter((p) => inLane(sectionLane(p.section), filter)), [filter]);
  const tags = useMemo(() => {
    const count = new Map<string, number>();
    inFilter.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
  }, [inFilter]);

  const activeTag = tag && tags.includes(tag) ? tag : null;
  const shown = activeTag ? inFilter.filter((p) => p.tags.includes(activeTag)) : inFilter;

  return (
    <>
      <header className="page-head">
        <h1 className="title">{site.journal.title}</h1>
        <p className="lede" style={{ marginBottom: 24 }}>
          {site.journal.intro}
        </p>
        <Rocker
          labels={{ ml: site.journal.sections.ml.title, sys: site.journal.sections.backend.title }}
          value={filter}
          onChange={(v) => {
            setFilter(v);
            setTag(null);
          }}
        />
        {tags.length > 0 && (
          <div className="tags" style={{ marginTop: 22 }} role="group" aria-label="Filter by tag">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                className="tag"
                aria-pressed={activeTag === t}
                onClick={() => setTag(activeTag === t ? null : t)}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </header>

      <section className="section" aria-label="Posts">
        {shown.length > 0 ? (
          <PostRows posts={shown} />
        ) : (
          <p className="empty">No posts here yet. Switch to Both to see everything.</p>
        )}
      </section>
    </>
  );
}
