import type { ReactNode } from "react";
import { DownloadButton } from "~/components/download-button";
import { Tree } from "~/components/tree/tree";

/** Each answer is checked against the app: COMPLIANCE.md for agent logins,
 * claude_usage.rs for the usage read. What is supported is also listed in
 * works-with.tsx and /docs#supported: change the three together. */
const QUESTIONS: { q: string; a: ReactNode }[] = [
  {
    q: "What does it cost?",
    a: "Nothing. santree is free, MIT licensed and has no account to create. The agents run on the plan you already pay for.",
  },
  {
    q: "Which agents and trackers work with it?",
    a: (
      <>
        Claude Code and Codex. Tickets come from Linear, Jira or TickTick, and pull requests go to
        GitHub. The docs keep the{" "}
        <a className="link" href="/docs#supported">
          full list
        </a>
        . You can also skip the tracker and start agents on any git repo.
      </>
    ),
  },
  {
    q: "Where does my code go?",
    a: "santree keeps it on your disk and has no cloud service. Your agents talk to their own vendor, exactly as they do in a terminal.",
  },
  {
    q: "What about my logins?",
    a: "santree runs the real agent command line tools, and never stores or proxies their logins. Tracker tokens sit in the macOS keychain.",
  },
  {
    q: "Can I change the prompts?",
    a: "Yes. Every prompt is a template you can edit in Settings, or commit to the repo so your whole team gets it.",
  },
];

export function Questions() {
  return (
    <section id="faq" className="wrap sec split">
      <h2 className="title">Before you download</h2>
      <dl className="faq">
        {QUESTIONS.map((item) => (
          <div key={item.q}>
            <dt>{item.q}</dt>
            <dd>{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Closing() {
  return (
    <section id="download" className="closing">
      <Tree className="closing-tree" />
      <h2 className="display">
        All branches merge <br />
        eventually.
      </h2>
      <DownloadButton />
    </section>
  );
}
