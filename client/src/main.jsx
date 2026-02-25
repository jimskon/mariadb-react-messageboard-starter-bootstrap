// client/src/main.jsx
// Entry point for the React app.
//
// We import Bootstrap's CSS *once* at the top-level so that all components
// can use Bootstrap utility classes (container, rows, buttons, forms, etc.).
import "bootstrap/dist/css/bootstrap.min.css";

import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
