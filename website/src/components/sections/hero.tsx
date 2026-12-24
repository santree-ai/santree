import { DownloadButton } from "~/components/download-button";
import { GitHubLogo } from "~/components/icons";
import { Tree } from "~/components/tree/tree";
import { Window } from "~/components/window/window";
import { WorksWith } from "~/components/works-with";

export function Hero() {
  return (
    <section className="hero">
      <Tree className="hero-tree" />
      <div className="wrap hero-in">
        <h1 className="display">
          Run a ticket.
          <br />
          Get a pull request.
        </h1>
        <p className="lede">
          santree is a Mac app that puts a coding agent on each of your tickets. They work side by
          side, each in its own copy of the repo, and ask when they need you.
        </p>
        <div className="hero-cta">
          <DownloadButton />
          <a href="https://github.com/santree-ai/santree" className="btn btn-ghost btn-lg">
            <GitHubLogo size={16} />
            Source
          </a>
        </div>
        <WorksWith />
        <Window />
      </div>
    </section>
  );
}
