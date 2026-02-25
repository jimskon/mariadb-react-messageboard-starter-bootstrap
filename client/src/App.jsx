// client/src/App.jsx
//
// This component is the top-level page for the demo.
// It's intentionally simple: it checks that the backend is alive and then renders
// the message board component.
//
// NOTE: This version is styled with plain Bootstrap classes (no react-bootstrap),
// because that keeps the "magic" low for students: everything is just HTML + className.
import React, { useEffect, useState } from "react";
import { api } from "./api";
import MessageBoardV1 from "./components/MessageBoardV1.jsx";

export default function App() {
  // We'll show a tiny "API health" status at the top.
  // null = still loading
  // { ok: true } or { ok: false } once fetched
  const [health, setHealth] = useState(null);

  useEffect(() => {
    // Call the backend health endpoint once when the page loads.
    api("/api/health")
      .then(setHealth)
      .catch(() => setHealth({ ok: false }));
  }, []);

  const healthText =
    health === null ? "loading..." : health.ok ? "ok" : "down";

  return (
    // Bootstrap page wrapper:
    // - container keeps content centered with nice margins
    // - py-4 adds vertical padding
    <div className="container py-4" style={{ maxWidth: 960 }}>
      {/* Page header */}
      <div className="d-flex align-items-baseline justify-content-between flex-wrap gap-2">
        <h1 className="m-0">Mini Messageboard</h1>

        {/* Small API status badge */}
        <div className="d-flex align-items-center gap-2">
          <span className="text-secondary">API health:</span>
          <span
            className={
              "badge " +
              (health === null
                ? "text-bg-secondary"
                : health.ok
                  ? "text-bg-success"
                  : "text-bg-danger")
            }
          >
            {healthText}
          </span>
        </div>
      </div>

      <hr />

      {/* Main demo component */}
      <MessageBoardV1 />

      <hr />

      {/* Assignment callout (styled as a Bootstrap "card") */}
      <div className="card">
        <div className="card-body">
          <h2 className="h5 card-title mb-2">Assignment (v2)</h2>
          <p className="card-text mb-0">
            Implement register/login/logout and switch to the v2 contracts in{" "}
            <code>docs/</code>.
          </p>
        </div>
      </div>

      {/* Footer note */}
      <p className="text-secondary small mt-3 mb-0">
        Tip: Inspect the DOM in DevTools to see which Bootstrap classes create
        which layout/spacing effects.
      </p>
    </div>
  );
}
