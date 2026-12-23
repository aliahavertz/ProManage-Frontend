
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { themeClass } from "ui-components";

import "ui-components/style.css";
import "./index.css";

import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className={themeClass}>
      <App />
    </div>
  </StrictMode>
);
