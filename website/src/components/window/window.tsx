import { type ReactNode, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "~/lib/motion";
import { FRAMES, firstOf, LOGS, lengthOf, QUEUE, REST, STEPS, type View } from "./story";

const Icon = ({ d, className }: { d: string; className?: string }) => (
  <svg className={`ic ${className ?? ""}`} viewBox="0 0 16 16" aria-hidden="true">
    <path d={d} />
  </svg>
);
const BRANCH =
  "M5 5.5v5M5 5.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM5 14a1.75 1.75 0 1 0 0-3.5A1.75 1.75 0 0 0 5 14ZM11.5 6.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM11.5 6.5c0 2.5-6.5 1.5-6.5 4";
const LIST = "M3 4.5h10M3 8h10M3 11.5h10";
const SEARCH = "M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM13.5 13.5l-3.2-3.2";
const SPARK = "M8 2l1.4 4.6L14 8l-4.6 1.4L8 14l-1.4-4.6L2 8l4.6-1.4z";

const TICKETS: {
  group: string;
  due: string;
  rows: { id: string; title: string; state: "ready" | "blocked"; by?: string }[];
}[] = [
  {
    group: "Pond 2.0",
    due: "due 25 Sep",
    rows: [
      { id: "QK-142", title: "Ducks render upside down in Safari", state: "ready" },
      { id: "QK-138", title: "Migrate quack events to pond_v2", state: "ready" },
      { id: "QK-140", title: "Backfill legacy ponds", state: "blocked", by: "QK-138" },
      { id: "QK-127", title: "Pond dashboard: dark mode", state: "ready" },
      { id: "QK-146", title: "Feather cache never evicts", state: "ready" },
    ],
  },
  {
    group: "Bread API",
    due: "due 12 Oct",
    rows: [
      { id: "QK-119", title: "Rate-limit the bread dispenser", state: "ready" },
      { id: "QK-152", title: "Crumb metering drifts after DST", state: "blocked", by: "QK-119" },
      { id: "QK-151", title: "Dispenser returns 402 for premium crumbs", state: "ready" },
    ],
  },
];

function Side({ v }: { v: View }) {
  return (
    <div className="w-side">
      <div className="w-lights">
        <i />
        <i />
        <i />
      </div>
      <p className="w-nav">
        <Icon d={SEARCH} />
        Search
      </p>
      <p className="w-nav" data-on={v.page === "tickets"}>
        <Icon d={LIST} />
        Tickets
        <span className="w-count">8</span>
      </p>
      <p className="w-label">Projects</p>
      <p className="w-repo">quackstack</p>
      <p className="w-tree" data-on={false}>
        <Icon d={BRANCH} />
        <span>main</span>
      </p>
      {v.trees.map((t) => (
        <div
          key={t.id}
          className="w-tree"
          data-t={t.id}
          data-on={v.page === "tree" && v.active === t.id}
        >
          <Icon d={BRANCH} />
          <span>
            <span className="w-tree-title">{t.title}</span>
            <span className="w-agent" data-dot={t.dot}>
              <i className="w-dot" data-dot={t.dot} />
              {t.say}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

function Tickets({ v }: { v: View }) {
  return (
    <div className="w-main">
      <div className="w-bar">
        <b>Tickets</b>
        <span className="w-dim">8 across 2 projects</span>
      </div>
      <div className="w-tickets">
        {TICKETS.map((g) => (
          <div key={g.group}>
            <p className="w-group">
              {g.group}
              <span>{g.due}</span>
            </p>
            {g.rows.map((r) => (
              <p
                key={r.id}
                className="w-row"
                data-t={r.id}
                data-on={r.id === "QK-142" && (v.picked || v.at === r.id)}
              >
                <span className="w-id">{r.id}</span>
                <span className="w-row-title">{r.title}</span>
                <span className="w-chip" data-s={r.state}>
                  {r.state === "ready" ? "Ready" : `Blocked by ${r.by}`}
                </span>
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Terminal({ v }: { v: View }) {
  const lines = LOGS[v.log].slice(0, v.lines);
  return (
    <div className="w-main">
      <div className="w-bar w-tabs">
        <span className="w-tab" data-on="true">
          <Icon d={SPARK} />
          Agent
        </span>
        <span className="w-tab">Terminal</span>
      </div>
      <div className="w-term">
        <div key={v.log}>
          {lines.map((l) =>
            l.tone === "ask" ? (
              <div key={l.text} className="w-line w-ask" data-answered={v.lines > 4}>
                <p>{l.text}</p>
                <p>Do you want to proceed?</p>
                <p className="w-yes" data-t="allow">
                  › 1. Yes
                </p>
                <p className="w-no">2. No</p>
              </div>
            ) : (
              <p key={l.text} className="w-line" data-tone={l.tone}>
                {l.text}
              </p>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function Right({ v }: { v: View }) {
  let body: ReactNode = null;
  if (v.picked)
    body = (
      <div key="ticket" className="w-pane">
        <p className="w-id">QK-142</p>
        <p className="w-pane-title">Ducks render upside down in Safari</p>
        <span className="w-btn" data-t="run" data-press={v.at === "run" && v.press}>
          Run
        </span>
        <p className="w-p">Every duck facing west renders upside down, only in Safari.</p>
        <p className="w-label">Comments</p>
        <p className="w-card">
          <b>Mei Quackenbush</b>
          Confirmed on iOS too. Not on Chrome.
        </p>
        <p className="w-label">Your notes</p>
        <p className="w-card">Add a regression test.</p>
      </div>
    );
  else if (v.queue)
    body = (
      <div key="queue" className="w-pane">
        <div className="w-pane-head">
          <b>PR #418</b>
          <span
            className="w-btn"
            data-t="start"
            data-press={v.at === "start" && v.press}
            data-off={v.working || v.fixed === QUEUE.length}
          >
            Start work
          </span>
        </div>
        {QUEUE.map((q, i) => (
          <p key={q.kind} className="w-card w-item" data-done={i < v.fixed}>
            <svg className="w-tick" viewBox="0 0 16 16" aria-hidden="true">
              <rect x="1.5" y="1.5" width="13" height="13" rx="4" />
              <path d="M4.8 8.3l2.2 2.2 4.2-4.8" />
            </svg>
            <span>
              <span className="w-kind">{q.kind}</span>
              {q.text}
            </span>
          </p>
        ))}
        <p className="w-dim">{QUEUE.length - v.fixed} open</p>
      </div>
    );
  return (
    <div className="w-right" data-open={body !== null}>
      {body}
    </div>
  );
}

const Pointer = () => (
  <svg viewBox="0 0 20 24" aria-hidden="true">
    <path d="M3 2v16.2l4.3-3.9 2.7 6.3 2.9-1.2-2.7-6.2h5.9z" />
  </svg>
);

export function Window() {
  const reduced = usePrefersReducedMotion();
  const [frame, setFrame] = useState(0);
  const [round, setRound] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const win = useRef<HTMLDivElement>(null);
  const pointer = useRef<HTMLDivElement>(null);
  const { view, step, ms } = FRAMES[frame] ?? (FRAMES[0] as (typeof FRAMES)[number]);
  const playing = seen && !paused && !reduced;

  useEffect(() => {
    const el = win.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(!!e?.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // `frame` moves the clock on between frames of equal length; `round` restarts it when a step is picked again.
  // biome-ignore lint/correctness/useExhaustiveDependencies: both are triggers, not values the effect reads.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setFrame((f) => (f + 1) % FRAMES.length), ms);
    return () => clearTimeout(t);
  }, [playing, ms, frame, round]);

  useEffect(() => {
    const el = win.current;
    const p = pointer.current;
    const target = view.at && el?.querySelector(`[data-t="${view.at}"]`);
    if (!el || !p || !target) return;
    const a = el.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const x = b.left - a.left + Math.min(b.width * 0.6, 150);
    p.style.transform = `translate(${x}px, ${b.top - a.top + b.height * 0.6}px)`;
  }, [view.at]);

  const go = (to: number) => {
    setFrame(reduced ? (REST[to] ?? 0) : firstOf(to));
    setRound((r) => r + 1);
  };

  return (
    <div className="demo">
      <div
        ref={win}
        className="win"
        data-focus={view.focus}
        role="img"
        aria-label={`The santree app. ${STEPS[step]?.title}: ${STEPS[step]?.body}`}
      >
        <div className="win-in" aria-hidden="true">
          <Side v={view} />
          {view.page === "tickets" ? <Tickets v={view} /> : <Terminal v={view} />}
          <Right v={view} />
        </div>
        <div ref={pointer} className="w-pointer" data-on={view.at !== null} data-press={view.press}>
          <Pointer />
        </div>
      </div>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              className="step"
              aria-current={i === step ? "step" : undefined}
              onClick={() => go(i)}
            >
              <span className="step-bar">
                {i === step && (
                  <span
                    key={round}
                    style={{
                      animationDuration: `${lengthOf(i)}ms`,
                      animationPlayState: playing ? "running" : "paused",
                    }}
                  />
                )}
              </span>
              <span className="step-title">{s.title}</span>
              <span className="step-body">{s.body}</span>
            </button>
          </li>
        ))}
      </ol>
      {!reduced && (
        <button type="button" className="quiet" onClick={() => setPaused((p) => !p)}>
          {paused ? "Play" : "Pause"}
        </button>
      )}
    </div>
  );
}
