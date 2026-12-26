import art from "../assets/art/pc.svg";
import { Panel } from "../components/Panel";
import { PC_BUILDS } from "../data/portfolio";

export function PcBuilds() {
  return (
    <main className="chapter chapter-big-art">
      <Panel className="chapter-art art-pc" art={art}>
        <span className="caption">Chapter 3</span>
      </Panel>
      <Panel className="chapter-title">
        <h1 tabIndex={-1}>PC builds</h1>
        <p>{PC_BUILDS.intro}</p>
      </Panel>
      <Panel className="chapter-wide chapter-text tone">
        <p className="caption-block">{PC_BUILDS.lesson}</p>
      </Panel>
    </main>
  );
}
