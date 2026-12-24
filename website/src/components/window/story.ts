/**
 * What the hero's window plays: one ticket's life, in four steps. Pure data;
 * window.tsx draws whichever frame is current.
 *
 * The window is a redraw of the app, not a capture, so it can move and stay
 * sharp at any size. Everything in it is something the app does: the Tickets
 * list and its Run button, the prompt work.njk renders, the permission an agent
 * asks for in its terminal, and the pull request's work queue. The tickets are
 * the screenshot fixtures' invented ones (src/dev/fixtures in the app repo).
 */

export type Dot = "run" | "ask" | "done";

export interface Tree {
  id: string;
  title: string;
  dot: Dot;
  say: string;
}

export type LogId = "ducks" | "events" | "fixes";

export interface View {
  page: "tickets" | "tree";
  /** The ticket open in the right panel. */
  picked: boolean;
  trees: Tree[];
  active: string;
  log: LogId;
  /** How many of the log's lines have been printed. */
  lines: number;
  queue: boolean;
  working: boolean;
  /** Queue items ticked off. */
  fixed: number;
  /** The element (data-t) the pointer is on, and whether it is pressing it. */
  at: string | null;
  press: boolean;
  /** The one column a phone has room for. */
  focus: "side" | "main" | "right";
}

export const STEPS = [
  { title: "Run a ticket", body: "Pick one from your tracker and press Run." },
  {
    title: "santree writes the prompt",
    body: "The ticket, its comments and your notes go in for you.",
  },
  {
    title: "Agents work side by side",
    body: "Each has its own worktree. A red dot means one needs you.",
  },
  {
    title: "Review goes back in",
    body: "Failing checks and comments become the next prompt.",
  },
] as const;

export type Tone = "you" | "dim" | "say" | "tool" | "add" | "del" | "ok" | "ask";

export const LOGS: Record<LogId, { tone: Tone; text: string }[]> = {
  ducks: [
    { tone: "you", text: "Ducks render upside down in Safari" },
    { tone: "dim", text: "### Description" },
    { tone: "you", text: "Every duck facing west renders upside down, only in Safari." },
    { tone: "dim", text: "### Comments" },
    { tone: "you", text: "Mei: confirmed on iOS too. Not on Chrome." },
    { tone: "dim", text: "## Additional context from the user" },
    { tone: "you", text: "Add a regression test." },
    { tone: "say", text: "I’ll start with where the pond draws its ducks." },
    { tone: "tool", text: "Read src/pond/DuckLayer.tsx" },
    { tone: "say", text: "Found it. bearing() passes atan2 its arguments the wrong way round." },
    { tone: "tool", text: "Update src/pond/geometry.ts" },
    { tone: "del", text: "- return Math.atan2(to.x - from.x, to.y - from.y);" },
    { tone: "add", text: "+ return Math.atan2(to.y - from.y, to.x - from.x);" },
    { tone: "ok", text: "7 tests passed" },
  ],
  events: [
    { tone: "say", text: "The backfill joins through ducks, so empty ponds never make it across." },
    { tone: "tool", text: "Update migrations/0042_pond_v2.sql" },
    { tone: "say", text: "I want to check the migration still applies cleanly." },
    { tone: "ask", text: "pnpm db:migrate --dry-run" },
    { tone: "ok", text: "Migration applies cleanly" },
    { tone: "say", text: "Done. The branch is ready for a pull request." },
  ],
  fixes: [
    { tone: "you", text: "Implement every open item below." },
    { tone: "tool", text: "Read the failing check’s log" },
    { tone: "say", text: "The test expects three ponds and gets two. Fixing the join." },
    { tone: "tool", text: "Update src/pond/backfill.ts" },
    { tone: "say", text: "Rewriting the insert as resumable batches of 500, as Ada asked." },
    { tone: "tool", text: "Update docs/pond-2.0.md" },
    { tone: "ok", text: "213 tests passed. The diff is ready for you to read." },
  ],
};

export const QUEUE = [
  { kind: "Failing check", text: "Backfill expected 3 rows, got 2" },
  { kind: "Ada Featherstone", text: "Run the backfill in batches of 500" },
  { kind: "Your note", text: "Mention the dual-write flag in the docs" },
];

const DUCKS: Tree = { id: "QK-142", title: "Ducks render upside down", dot: "run", say: "Running" };
const EVENTS: Tree = { id: "QK-138", title: "Migrate quack events", dot: "run", say: "Running" };
const DARK: Tree = { id: "QK-127", title: "Pond dashboard: dark mode", dot: "run", say: "Running" };
const ASKING: Tree = { ...EVENTS, dot: "ask", say: "Allow db:migrate?" };
const DUCKS_DONE: Tree = { ...DUCKS, dot: "done", say: "Finished" };

interface Frame {
  step: number;
  ms: number;
  view: View;
}

function tell(): Frame[] {
  const frames: Frame[] = [];
  let view: View = {
    page: "tickets",
    picked: false,
    trees: [],
    active: "",
    log: "ducks",
    lines: 0,
    queue: false,
    working: false,
    fixed: 0,
    at: null,
    press: false,
    focus: "main",
  };
  let step = 0;
  const then = (ms: number, change: Partial<View>) => {
    view = { ...view, press: false, ...change };
    frames.push({ step, ms, view });
  };
  /** Move to something, press it, and see what the press did. */
  const click = (at: string, ms: number, change: Partial<View>) => {
    then(750, { at });
    then(260, { press: true });
    then(ms, change);
  };
  const print = (upTo: number, ms: number, change: Partial<View> = {}) => {
    while (view.lines < upTo) then(ms, { ...change, lines: view.lines + 1 });
  };

  then(1100, {});
  click("QK-142", 1100, { picked: true, focus: "right" });
  then(750, { at: "run" });
  then(300, { press: true });

  step = 1;
  then(700, {
    page: "tree",
    picked: false,
    at: null,
    focus: "main",
    active: DUCKS.id,
    trees: [{ ...DUCKS, say: "Creating worktree" }],
  });
  print(7, 420, { trees: [DUCKS] });
  then(900, {});
  print(9, 900);

  step = 2;
  then(700, { trees: [DUCKS, EVENTS], focus: "side" });
  then(700, { trees: [DUCKS, EVENTS, DARK] });
  print(13, 560);
  then(1100, { trees: [DUCKS, ASKING, DARK], lines: 14 });
  click("QK-138", 1100, { active: EVENTS.id, log: "events", lines: 4, focus: "main" });
  click("allow", 700, { lines: 5, at: null, trees: [DUCKS_DONE, EVENTS, DARK] });
  then(1700, { lines: 6 });

  step = 3;
  then(1500, {
    queue: true,
    focus: "right",
    trees: [DUCKS_DONE, { ...EVENTS, dot: "done", say: "Finished" }, DARK],
  });
  click("start", 800, {
    at: null,
    working: true,
    log: "fixes",
    lines: 1,
    trees: [DUCKS_DONE, EVENTS, DARK],
  });
  print(3, 650);
  then(700, { fixed: 1 });
  print(5, 650);
  then(700, { fixed: 2 });
  print(6, 650);
  then(700, { fixed: 3 });
  then(3000, {
    lines: 7,
    working: false,
    trees: [DUCKS_DONE, { ...EVENTS, dot: "done", say: "Finished" }, DARK],
  });
  return frames;
}

export const FRAMES = tell();
export const firstOf = (step: number) => FRAMES.findIndex((f) => f.step === step);
/** The frame that says the most about a step: where it stands still. */
export const REST = [
  3,
  FRAMES.findLastIndex((f) => f.step === 1),
  FRAMES.findIndex((f) => f.view.at === "allow"),
  FRAMES.length - 1,
];
export const lengthOf = (step: number) =>
  FRAMES.reduce((sum, f) => (f.step === step ? sum + f.ms : sum), 0);
