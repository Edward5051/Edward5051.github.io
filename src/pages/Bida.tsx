import art from "../assets/art/bida.svg";
import { Panel, PanelLink } from "../components/Panel";
import { BIDA } from "../data/portfolio";

export function Bida() {
  return (
    <main className="chapter">
      <Panel className="chapter-art" art={art}>
        <span className="caption">Chapter 1, now running</span>
      </Panel>
      <Panel className="chapter-title">
        <h1 tabIndex={-1}>BIDA</h1>
        <p>{BIDA.intro}</p>
      </Panel>
      <Panel className="chapter-text tone">
        <p className="caption-block">{BIDA.part}</p>
      </Panel>
      <Panel className="chapter-text">
        <h2>Built with</h2>
        <ul className="stack">
          {BIDA.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </Panel>
      <PanelLink className="chapter-wide action" href={BIDA.url}>
        Visit BIDA
      </PanelLink>
    </main>
  );
}
