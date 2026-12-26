import type { ComponentType } from "react";
import { Header } from "./components/Header";
import { Pager } from "./components/Pager";
import { PAGES, type PageId } from "./data/portfolio";
import { usePage } from "./hooks/usePage";
import { Cover } from "./pages/Cover";
import { Bida } from "./pages/Bida";
import { PcBuilds } from "./pages/PcBuilds";
import { Typesetting } from "./pages/Typesetting";
import { Projects } from "./pages/Projects";
import { About } from "./pages/About";

const VIEWS: Partial<Record<PageId, ComponentType>> = {
  cover: Cover,
  bida: Bida,
  "pc-builds": PcBuilds,
  typesetting: Typesetting,
  projects: Projects,
  about: About,
};

export default function App() {
  const { id, index } = usePage();
  const View = VIEWS[id];

  return (
    <div className="page">
      <Header />
      {View ? <View /> : <h1 tabIndex={-1}>{PAGES[index].title}</h1>}
      <Pager index={index} />
    </div>
  );
}
