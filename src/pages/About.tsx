import emmanuel from "../assets/art/emmanuel.svg";
import speedLines from "../assets/art/speed-lines.svg";
import { Panel } from "../components/Panel";
import { ABOUT, PROFILE } from "../data/portfolio";

export function About() {
  return (
    <main className="chapter">
      <Panel className="chapter-art" art={speedLines}>
        <img className="about-me" src={emmanuel} alt={`Manga drawing of ${PROFILE.name}`} />
      </Panel>
      <Panel className="chapter-title">
        <h1 tabIndex={-1}>About</h1>
        {ABOUT.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Panel>
      <Panel className="chapter-wide contact">
        <h2>{ABOUT.open}</h2>
        <a className="contact-email" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email}
        </a>
        <ul>
          {PROFILE.links.map((link) => (
            <li key={link.label}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </main>
  );
}
