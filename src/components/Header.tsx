import { PROFILE } from "../data/portfolio";

export function Header() {
  return (
    <header className="header">
      <a className="brand" href="#/cover">
        {PROFILE.name}
      </a>
      <nav aria-label="Main">
        <a href="#/bida">Chapters</a>
        <a href="#/about">About</a>
        <a href={`mailto:${PROFILE.email}`}>Contact</a>
      </nav>
    </header>
  );
}
