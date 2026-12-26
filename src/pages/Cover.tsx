import bida from "../assets/art/bida.svg";
import emmanuel from "../assets/art/emmanuel.svg";
import pc from "../assets/art/pc.svg";
import speedLines from "../assets/art/speed-lines.svg";
import typesetting from "../assets/art/typesetting.svg";
import { Bubble, Panel, PanelLink } from "../components/Panel";
import { PROFILE } from "../data/portfolio";

export function Cover() {
  const [first, last] = PROFILE.name.split(" ");

  return (
    <main className="cover">
      <Panel className="cover-hero" art={speedLines}>
        <img className="cover-me" src={emmanuel} alt={`Manga drawing of ${PROFILE.name}`} />
        <Bubble className="cover-bubble">
          {PROFILE.bubble[0]} <br />
          {PROFILE.bubble[1]}
        </Bubble>
        <h1 className="cover-name" tabIndex={-1}>
          {first} <br />
          {last}
        </h1>
      </Panel>

      <PanelLink className="cover-bida" art={bida} href="#/bida">
        <span className="caption">Chapter 1, now running</span>
        <span className="panel-title">BIDA</span>
        <span className="panel-note">Founding front end engineer</span>
      </PanelLink>

      <PanelLink art={typesetting} href="#/typesetting">
        <span className="caption caption-right">Chapter 2</span>
        <span className="panel-title">Typesetting</span>
      </PanelLink>

      <PanelLink className="art-pc" art={pc} href="#/pc-builds">
        <span className="caption caption-right">Chapter 3</span>
        <span className="panel-title">PC builds</span>
      </PanelLink>

      <p className="cover-role">{PROFILE.role}</p>
    </main>
  );
}
