import React, { useState } from "react";
import "./Login.css";

export default function Login({ onJoin, onBack }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError("Enter a name to continue."); return; }
    if (trimmed.length > 24) { setError("Name must be 24 characters or fewer."); return; }
    onJoin(trimmed);
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <button className="login-back" onClick={onBack}>← Back</button>

        <div className="login-logo">
          <span className="login-logo-icon">💬</span>
          <span className="login-logo-name">ChatFlow</span>
        </div>

        <h1 className="login-heading">Who are you?</h1>
        <p className="login-sub">Pick a display name and jump into the conversation.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className={`login-field ${error ? "login-field--error" : ""}`}>
            <input
              id="username"
              type="text"
              className="login-input"
              placeholder="Your name…"
              value={name}
              maxLength={24}
              autoFocus
              autoComplete="off"
              onChange={(e) => { setName(e.target.value); setError(""); }}
            />
            {name && (
              <div className="login-preview">
                <div className="login-avatar" style={{ background: avatarColor(name) }}>
                  {name[0].toUpperCase()}
                </div>
                <span className="login-preview-name">{name.trim()}</span>
              </div>
            )}
          </div>

          {error && <p className="login-error">⚠ {error}</p>}

          <button className="login-btn" type="submit" disabled={!name.trim()}>
            Join chat <span>→</span>
          </button>
        </form>

        <p className="login-note">No account needed. Messages are not stored permanently.</p>
      </div>
    </div>
  );
}

const COLORS = ["#4f7aff","#f97316","#a78bfa","#34d399","#f472b6","#60a5fa","#fbbf24","#fb7185","#4ade80"];
function avatarColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return COLORS[Math.abs(h) % COLORS.length];
}