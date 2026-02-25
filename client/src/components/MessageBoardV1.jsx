// client/src/components/MessageBoardV1.jsx
//
// A minimal message board UI (v1 contract).
// - GET  /api/posts  -> list of posts
// - POST /api/posts  -> create a new post { author, content }
//
// This is deliberately "vanilla React":
// - useState for local state
// - useEffect for initial load
// - a small helper function to reload posts after creating one
//
// Styling uses Bootstrap classes only (no component library).
import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function MessageBoardV1() {
  // -------- State (what the UI needs to remember) --------

  // posts: array of rows from the backend
  const [posts, setPosts] = useState([]);

  // controlled inputs for the "new post" form
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  // error string (empty means "no error")
  const [err, setErr] = useState("");

  // -------- Data loading --------

  async function load() {
    // GET the list of posts from the server and store it in React state.
    // When state changes, React re-renders the component automatically.
    const rows = await api("/api/posts");
    setPosts(rows);
  }

  useEffect(() => {
    // Load once when the component is first mounted.
    // (This is why we pass [] as the dependency array.)
    load();
  }, []);

  // -------- Form submit handler --------

  async function submit(e) {
    e.preventDefault(); // prevent a full page reload
    try {
      setErr("");

      // POST the new message to the backend.
      // api() (in src/api.js) sets JSON headers and parses JSON responses.
      await api("/api/posts", {
        method: "POST",
        body: { author, content },
      });

      // Clear the message box (keep author so students can post multiple).
      setContent("");

      // Reload to show the new post.
      await load();
    } catch (e2) {
      // If api() throws, show the message to the user.
      setErr(e2.message);
    }
  }

  return (
    <div className="row g-4">
      {/* Left column: create a new post */}
      <div className="col-12 col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5 card-title mb-3">Create a post</h2>

            {/* Error message (Bootstrap alert) */}
            {err && (
              <div className="alert alert-danger" role="alert">
                {err}
              </div>
            )}

            <form onSubmit={submit}>
              {/* Author input */}
              <div className="mb-3">
                <label className="form-label">Author</label>
                <input
                  className="form-control"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g., Ada Lovelace"
                />
                <div className="form-text">
                  This is a v1 demo: there's no authentication yet.
                </div>
              </div>

              {/* Message input */}
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write something..."
                />
              </div>

              <button className="btn btn-primary" type="submit" disabled={!content.trim()}>
                Post
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Right column: list of posts */}
      <div className="col-12 col-lg-7">
        <div className="d-flex align-items-baseline justify-content-between flex-wrap gap-2">
          <h2 className="h5 m-0">Posts (v1 demo)</h2>

          {/* Tiny "refresh" button for teaching: makes the load() function visible */}
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={load}
          >
            Refresh
          </button>
        </div>

        <div className="mt-3">
          {/* Bootstrap list group gives a clean stacked layout */}
          <div className="list-group">
            {posts.length === 0 ? (
              <div className="list-group-item text-secondary">
                No posts yet. Be the first!
              </div>
            ) : (
              posts.map((p) => (
                <div key={p.id} className="list-group-item">
                  <div className="d-flex justify-content-between gap-3">
                    <div className="fw-semibold">{p.author}</div>
                    {/* created_at is an ISO timestamp from MariaDB; we format it for the browser locale */}
                    <div className="text-secondary small">
                      {new Date(p.created_at).toLocaleString()}
                    </div>
                  </div>

                  <div className="mt-2" style={{ whiteSpace: "pre-wrap" }}>
                    {p.content}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Teaching note */}
        <p className="text-secondary small mt-3 mb-0">
          UI idea: In v2, after login you can auto-fill the author from the
          logged-in user instead of typing it every time.
        </p>
      </div>
    </div>
  );
}
