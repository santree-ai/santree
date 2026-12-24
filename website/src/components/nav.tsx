import { Link } from "@tanstack/react-router";
import { DownloadButton } from "~/components/download-button";
import { GitHubLogo } from "~/components/icons";
import { Logo } from "~/components/logo";

export function Nav() {
  return (
    <header className="nav">
      <nav className="wrap nav-in" aria-label="Main">
        <Link to="/" className="nav-home">
          <Logo size={20} />
          santree
        </Link>
        <Link to="/docs" className="nav-link">
          Docs
        </Link>
        <a
          href="https://github.com/santree-ai/santree"
          aria-label="santree on GitHub"
          className="nav-link"
        >
          <GitHubLogo size={17} />
        </a>
        <span className="nav-get">
          <DownloadButton size="sm" />
        </span>
      </nav>
    </header>
  );
}
