import React from "react";
import ReactDOM from "react-dom/client";
import LoveMapSite from "./App.jsx";
import "./index.css"; // boş da olabilir, önemli değil

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LoveMapSite />
  </React.StrictMode>
);
