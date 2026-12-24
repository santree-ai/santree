import { useEffect, useRef, useState } from "react";
import { useOnceSeen, usePrefersReducedMotion } from "~/lib/motion";

/**
 * The ticket on the left, the prompt santree renders from it on the right. The
 * prompt's shape and its closing instructions are the shipped templates'
 * (src-tauri/prompts/issue.njk inside work.njk), shortened; the tracker's name
 * is left out because it depends on where the ticket came from.
 */
const PARTS = [
  { id: "title", text: "Move quack events to the new schema" },
  {
    id: "description",
    label: "Description",
    text: "Move the quack_events table to pond_v2 and backfill the last 90 days.",
  },
  {
    id: "comment",
    label: "Ada Featherstone",
    text: "Can the backfill run in batches? 40k ponds in one transaction worries me.",
  },
  { id: "note", label: "Your note", text: "Keep the old table until Friday." },
];
const HEADS: Record<string, string> = {
  description: "### Description",
  comment: "### Comments",
  note: "## Additional context from the user",
};
const ENDING =
  "Review the codebase to understand the relevant areas and existing patterns. Create an implementation plan, then implement the changes.";

const STAGGER = 260;
const FLIGHT = 760;

export function TicketToPrompt() {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const prompt = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [state, setState] = useState<"full" | "waiting" | "pressed" | "written">("full");

  // The prerendered page shows the finished prompt; it empties only once a script is there to fill it.
  useEffect(() => {
    if (!reduced) setState((s) => (s === "full" ? "waiting" : s));
    return () => clearTimeout(timer.current);
  }, [reduced]);

  function write() {
    const el = root.current;
    if (!el || reduced) return;
    setState("written");
    PARTS.forEach((part, i) => {
      const from = el.querySelector(`[data-from="${part.id}"]`)?.getBoundingClientRect();
      const line = el.querySelector<HTMLElement>(`[data-to="${part.id}"]`);
      const to = line?.getBoundingClientRect();
      if (!from || !line || !to) return;
      // Stacked on a phone, the flight would cross the ticket's own text: settle in from above instead.
      const stacked = Math.abs(from.left - to.left) < 40;
      const start = stacked ? "0, -20px" : `${from.left - to.left}px, ${from.top - to.top}px`;
      line.animate(
        [
          { transform: `translate(${start})`, opacity: 0 },
          { opacity: 1, offset: 0.25 },
          { transform: "none", opacity: 1 },
        ],
        {
          duration: FLIGHT,
          delay: i * STAGGER,
          easing: "cubic-bezier(0.3, 0, 0.1, 1)",
          fill: "backwards",
        },
      );
    });
    el.querySelectorAll<HTMLElement>("[data-own]").forEach((own) => {
      const after = Number(own.dataset.own) * STAGGER + FLIGHT * 0.7;
      own.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 320,
        delay: after,
        fill: "backwards",
      });
    });
  }

  useOnceSeen(
    prompt,
    () => {
      timer.current = window.setTimeout(() => {
        setState("pressed");
        timer.current = window.setTimeout(write, 280);
      }, 600);
    },
    !reduced,
  );

  return (
    <section id="how" className="wrap sec">
      <div className="sec-head">
        <h2 className="display display-2">The ticket is the prompt.</h2>
        <p className="lede">
          Press Run and santree writes the agent’s first prompt for you, from the description, every
          comment and any note you add.
        </p>
      </div>
      <div ref={root} className="handoff" data-state={state}>
        <div className="card handoff-ticket">
          <div className="card-head">
            <span className="ticket-id">QK-138</span>
            <button
              type="button"
              className="btn btn-accent btn-xs"
              data-pressed={state === "pressed"}
              onClick={() => {
                clearTimeout(timer.current);
                write();
              }}
            >
              Run
            </button>
          </div>
          {PARTS.map((p) => (
            <div key={p.id} className="handoff-part" data-part={p.id}>
              {p.label && <p className="part-label">{p.label}</p>}
              <p data-from={p.id}>{p.text}</p>
            </div>
          ))}
        </div>
        <div ref={prompt} className="card handoff-prompt">
          <div className="card-head">
            <span className="ticket-id">The agent’s first prompt</span>
          </div>
          <div className="prompt-text">
            {PARTS.map((p, i) => (
              <div key={p.id}>
                {HEADS[p.id] && (
                  <p className="prompt-own" data-own={i}>
                    {HEADS[p.id]}
                  </p>
                )}
                <p data-to={p.id}>{p.text}</p>
              </div>
            ))}
            <p className="prompt-own" data-own={PARTS.length}>
              {ENDING}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
