import React, { useState, useEffect, useRef, useCallback } from "react";
import MessageBubble from "./MessageBubble";
import "./Chat.css";

const API_BASE = "http://localhost:5000/api";
const POLL_INTERVAL = 3000;

export default function Chat({ username, onLeave }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [polling, setPolling] = useState(false);
  const [lastId, setLastId] = useState(0);
  const [connected, setConnected] = useState(false);

  const bottomRef = useRef(null);
  const pollRef   = useRef(null);
  const inputRef  = useRef(null);
  const lastIdRef = useRef(0);

  const fetchMessages = useCallback(async (isFirstLoad = false) => {
    try {
      setPolling(true);
      const since = isFirstLoad ? 0 : lastIdRef.current;
      const res = await fetch(`${API_BASE}/messages?since=${since}`);
      if (!res.ok) throw new Error("bad response");
      const data = await res.json();
      setConnected(true);
      if (data.messages.length > 0) {
        setMessages((prev) => isFirstLoad ? data.messages : [...prev, ...data.messages]);
        lastIdRef.current = data.latestId;
        setLastId(data.latestId);
      }
    } catch {
      if (isFirstLoad) {
        setConnected(false);
        setError("Cannot connect to server. Is the backend running on port 5000?");
      }
    } finally {
      setPolling(false);
    }
  }, []);

  useEffect(() => { fetchMessages(true); }, []);

  useEffect(() => {
    pollRef.current = setInterval(() => fetchMessages(false), POLL_INTERVAL);
    return () => clearInterval(pollRef.current);
  }, [fetchMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, text: trimmed }),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Failed to send.");
        return;
      }
      const data = await res.json();
      setMessages((prev) => [...prev, data.message]);
      lastIdRef.current = data.message.id;
      setLastId(data.message.id);
      setText("");
      inputRef.current?.focus();
    } catch {
      setError("Network error. Check your connection.");
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(e); }
  }

  const charsLeft = 500 - text.length;

  return (
    <div className="chat-wrap">
      {/* ── Header ── */}
      <header className="chat-header">
        <div className="chat-header-left">
          <button className="chat-back-btn" onClick={onLeave} title="Back to home">←</button>
          <div className="chat-header-info">
            <span className="chat-header-title">💬 ChatFlow</span>
            <span className="chat-header-meta">
              <span className={`chat-status-dot ${connected ? "chat-status-dot--on" : ""}`} />
              {connected ? `polling every ${POLL_INTERVAL/1000}s` : "connecting…"}
              {polling && connected && <span className="chat-fetching"> · fetching</span>}
            </span>
          </div>
        </div>
        <div className="chat-header-right">
          <div className="chat-you-chip">
            <div className="chat-you-dot" style={{ background: avatarColor(username) }} />
            <span>{username}</span>
          </div>
        </div>
      </header>

      {/* ── Feed ── */}
      <main className="chat-feed">
        {!connected && !error && (
          <div className="chat-connecting">
            <div className="chat-spinner-lg" />
            <p>Connecting to server…</p>
          </div>
        )}
        {error && (
          <div className="chat-error-banner">
            <span>⚠</span> {error}
          </div>
        )}
        {connected && messages.length === 0 && (
          <div className="chat-empty">
            <span className="chat-empty-icon">💬</span>
            <p>No messages yet — say something!</p>
          </div>
        )}
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isOwn={msg.username === username} />
        ))}
        <div ref={bottomRef} />
      </main>

      {/* ── Input ── */}
      <footer className="chat-footer">
        {error && <p className="chat-send-error">⚠ {error}</p>}
        <div className="chat-input-row">
          <div className="chat-input-box">
            <textarea
              ref={inputRef}
              className="chat-textarea"
              placeholder="Message… (Enter to send)"
              value={text}
              maxLength={500}
              rows={1}
              onChange={(e) => { setText(e.target.value); setError(""); }}
              onKeyDown={handleKeyDown}
              disabled={sending}
            />
            {text.length > 400 && (
              <span className={`chat-chars ${charsLeft < 20 ? "chat-chars--warn" : ""}`}>
                {charsLeft}
              </span>
            )}
          </div>
          <button
            className="chat-send-btn"
            onClick={handleSend}
            disabled={!text.trim() || sending}
            aria-label="Send"
          >
            {sending
              ? <span className="chat-spinner" />
              : <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            }
          </button>
        </div>
      </footer>
    </div>
  );
}

const COLORS = ["#4f7aff","#f97316","#a78bfa","#34d399","#f472b6","#60a5fa","#fbbf24","#fb7185","#4ade80"];
function avatarColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return COLORS[Math.abs(h) % COLORS.length];
}