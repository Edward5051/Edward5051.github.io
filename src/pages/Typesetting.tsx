import { useState } from "react";
import art from "../assets/art/typesetting.svg";
import emmanuel from "../assets/art/emmanuel.svg";
import { Bubble, Panel } from "../components/Panel";
import { TYPESETTING } from "../data/portfolio";

export function Typesetting() {
  const [line, setLine] = useState("");

  return (
    <main className="chapter">
      <Panel className="chapter-art letter">
        <Bubble className="letter-bubble">{line.trim() || TYPESETTING.sample}</Bubble>
        <img className="letter-me" src={emmanuel} alt="" />
        <label className="letter-field">
          <span>Your line</span>
          <input
            value={line}
            maxLength={60}
            autoComplete="off"
            onChange={(event) => setLine(event.target.value)}
          />
        </label>
      </Panel>
      <Panel className="chapter-title">
        <h1 tabIndex={-1}>Typesetting</h1>
        <p>{TYPESETTING.intro}</p>
      </Panel>
      <Panel className="chapter-text" art={art} />
      <Panel className="chapter-text tone">
        <p className="caption-block">{TYPESETTING.lesson}</p>
      </Panel>
    </main>
  );
}
