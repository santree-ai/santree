import { Link } from "@tanstack/react-router";

const REPO = "https://github.com/santree-ai/santree";

export function Footer() {
  return (
    <footer className="wrap foot">
      <p>© 2026 santree</p>
      <nav aria-label="Footer">
        <Link to="/docs">Docs</Link>
        <a href={REPO}>GitHub</a>
        <a href={`${REPO}/blob/main/CHANGELOG.md`}>Changelog</a>
        <a href={`${REPO}/blob/main/LICENSE`}>MIT license</a>
      </nav>
    </footer>
  );
}
