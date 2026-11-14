import { useState } from "react";
import { Link } from "react-router";
import { readings } from "../content/bench.ts";

/**
 * The bench: one of my real results, shown as what I expected against what I measured.
 * The numbered keys step through the readings in src/content/bench.ts.
 */
export default function Bench() {
  const [i, setI] = useState(0);
  const r = readings[i];

  return (
    <section className="bench" aria-labelledby="bench-title">
      <h2 className="bench-title" id="bench-title">
        From the bench: what I expected, and what I measured
      </h2>

      <div aria-live="polite">
        {/* key={i} restarts the short settle animation when the reading changes */}
        <dl className="well" data-lane={r.lane} key={i}>
          <dt>Expected</dt>
          <dt>Measured</dt>
          <dd>{r.expected}</dd>
          <dd className="measured">{r.measured}</dd>
        </dl>
        <p className="bench-what" key={`what-${i}`}>
          {r.what}
        </p>
        <p className="bench-why" key={`why-${i}`}>
          {r.why}
        </p>
      </div>

      <div className="dial" role="group" aria-label="Choose a reading">
        {readings.map((reading, n) => (
          <button
            key={reading.what}
            type="button"
            aria-pressed={n === i}
            aria-label={`Reading ${n + 1}: ${reading.what}`}
            onClick={() => setI(n)}
          >
            {n + 1}
          </button>
        ))}
        {r.href ? (
          <Link className="text-link dial-more" to={r.href}>
            Read the write-up
          </Link>
        ) : (
          <span className="fine dial-more">Write-up coming</span>
        )}
      </div>
    </section>
  );
}
