import defense from "../assets/art/defense.svg";
import ethers from "../assets/art/ethers.svg";
import jumiaFood from "../assets/art/jumia-food.svg";
import kessler from "../assets/art/kessler.svg";
import rubric from "../assets/art/rubric.svg";
import { Panel, PanelLink } from "../components/Panel";
import { PROJECTS } from "../data/portfolio";

const ART = { defense, ethers, jumiaFood, kessler, rubric };

export function Projects() {
  return (
    <main className="stories">
      <Panel className="stories-title">
        <h1 tabIndex={-1}>Side stories</h1>
        <p>What I build outside BIDA. The code is on GitHub.</p>
      </Panel>
      {PROJECTS.map((project) => (
        <PanelLink key={project.name} className="story" href={project.url}>
          <img className="story-art" src={ART[project.art]} alt="" />
          <div className="story-text">
            <h2>{project.name}</h2>
            <p>{project.text}</p>
            <p>{project.year}</p>
          </div>
        </PanelLink>
      ))}
    </main>
  );
}
