import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import all original CSS styles
import "../css/tokens.css";
import "../css/components.css";
import "../css/nav.css";
import "../css/home.css";
import "../css/pages.css";
import "../css/footer.css";
import "../css/mega.css";
import "./styles/admin.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
