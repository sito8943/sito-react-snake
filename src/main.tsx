import React from "react";
import ReactDOM from "react-dom/client";

// App
import App from "./App";

// styles
import "./index.css";

// i18n
import "./i18n";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
