import React from "react";
import "./MessageBubble.css";

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const COLORS = ["#4f7aff","#f97316","#a78bfa","#34d399","#f472b6","#60a5fa","#fbbf24","#fb7185","#4ade80"];
function avatarColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return COLORS[Math.abs(h) % COLORS.length];
}

export default function MessageBubble({ message, isOwn }) {
  const { username, text, timestamp } = message;

  if (username === "System") {
    return (
      <div className="msg-system">
        <span className="msg-system-dot" />
        {text}
      </div>
    );
  }

  const color = avatarColor(username);

  return (
    <div className={`msg-row ${isOwn ? "msg-row--own" : ""}`}>
      {!isOwn && (
        <div className="msg-avatar" style={{ background: color }} title={username}>
          {username[0].toUpperCase()}
        </div>
      )}
      <div className="msg-body">
        {!isOwn && (
          <span className="msg-username" style={{ color }}>{username}</span>
        )}
        <div className={`msg-bubble ${isOwn ? "msg-bubble--own" : "msg-bubble--other"}`}>
          {text}
        </div>
        <span className="msg-time">{formatTime(timestamp)}</span>
      </div>
    </div>
  );
}