import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/dela-gothic-one/latin-400.css";
import "@fontsource/comic-neue/latin-700.css";
import "./styles/base.css";
import "./styles/panels.css";
import "./styles/cover.css";
import "./styles/chapters.css";
import "./styles/typesetting.css";
import "./styles/stories.css";
import "./styles/about.css";
import "./styles/page-turn.css";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
