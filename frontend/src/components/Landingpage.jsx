import React, { useEffect, useRef } from "react";
import "./LandingPage.css";

const FEATURES = [
  {
    icon: "⚡",
    title: "Instant delivery",
    desc: "Messages appear in your feed within seconds — no page refresh needed.",
  },
  {
    icon: "🔄",
    title: "Smart polling",
    desc: "Lightweight incremental polling fetches only new messages to keep things fast.",
  },
  {
    icon: "🧠",
    title: "Zero setup",
    desc: "No accounts, no database, no config. Pick a name and start chatting instantly.",
  },
  {
    icon: "🎨",
    title: "Color-coded users",
    desc: "Each user gets a unique avatar color so you can track conversations at a glance.",
  },
];

const DEMO_MESSAGES = [
  { user: "Alex",  color: "#4f7aff", text: "Hey! Is everyone here?", time: "10:41 AM", own: false },
  { user: "Maya",  color: "#34d399", text: "Yep, I'm here 👋", time: "10:41 AM", own: false },
  { user: "You",   color: "#f472b6", text: "ChatFlow is pretty slick 🔥", time: "10:42 AM", own: true },
  { user: "Alex",  color: "#4f7aff", text: "Agreed — super minimal and fast", time: "10:42 AM", own: false },
];

export default function LandingPage({ onGetStarted }) {
  const demoRef = useRef(null);

  useEffect(() => {
    const msgs = demoRef.current?.querySelectorAll(".demo-msg");
    if (!msgs) return;
    msgs.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(10px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.4s ease, transform 0.4s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 400 + i * 300);
    });
  }, []);

  return (
    <div className="landing">
      {/* ── Nav ── */}
      <nav className="landing-nav">
        <div className="landing-nav-logo">
          <span className="landing-nav-icon">💬</span>
          <span className="landing-nav-name">ChatFlow</span>
        </div>
        <button className="landing-nav-cta" onClick={onGetStarted}>
          Open app →
        </button>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-badge">✦ Polling-based real-time chat</div>
        <h1 className="hero-title">
          Talk to anyone,<br />
          <span className="hero-title-accent">instantly.</span>
        </h1>
        <p className="hero-sub">
          ChatFlow is a minimal, fast chat app — no accounts, no database, just open a tab and start talking.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={onGetStarted}>
            Start chatting
            <span className="btn-arrow">→</span>
          </button>
          <a className="btn-ghost" href="https://github.com" target="_blank" rel="noreferrer">
            View source
          </a>
        </div>

        {/* ── Demo Chat Preview ── */}
        <div className="hero-demo" ref={demoRef}>
          <div className="demo-header">
            <span className="demo-dot demo-dot--red" />
            <span className="demo-dot demo-dot--yellow" />
            <span className="demo-dot demo-dot--green" />
            <span className="demo-title">ChatFlow — general</span>
            <span className="demo-online">● 3 online</span>
          </div>
          <div className="demo-body">
            {DEMO_MESSAGES.map((msg, i) => (
              <div key={i} className={`demo-msg ${msg.own ? "demo-msg--own" : ""}`}>
                {!msg.own && (
                  <div className="demo-avatar" style={{ background: msg.color }}>
                    {msg.user[0]}
                  </div>
                )}
                <div className="demo-msg-body">
                  {!msg.own && <span className="demo-username" style={{ color: msg.color }}>{msg.user}</span>}
                  <div className={`demo-bubble ${msg.own ? "demo-bubble--own" : ""}`}>{msg.text}</div>
                  <span className="demo-time">{msg.time}</span>
                </div>
              </div>
            ))}
            <div className="demo-typing">
              <span className="demo-avatar" style={{ background: "#34d399" }}>M</span>
              <div className="demo-typing-dots">
                <span /><span /><span />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features">
        <p className="section-eyebrow">Why ChatFlow</p>
        <h2 className="section-title">Everything you need.<br />Nothing you don't.</h2>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="how">
        <p className="section-eyebrow">How it works</p>
        <h2 className="section-title">Up and running in 3 steps.</h2>
        <div className="steps">
          {[
            { n: "01", title: "Pick a name", desc: "No signup, no email. Just choose any display name." },
            { n: "02", title: "Join the room", desc: "You're dropped straight into the live chat feed." },
            { n: "03", title: "Start talking", desc: "Messages auto-refresh every 3 seconds via polling." },
          ].map((s) => (
            <div key={s.n} className="step">
              <span className="step-num">{s.n}</span>
              <div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-card">
          <h2 className="cta-title">Ready to chat?</h2>
          <p className="cta-sub">No setup required. Works in any browser.</p>
          <button className="btn-primary btn-primary--lg" onClick={onGetStarted}>
            Open ChatFlow
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <span>💬 ChatFlow</span>
        <span className="footer-sep">·</span>
        <span>Built with React + Node.js/Express</span>
        <span className="footer-sep">·</span>
        <span>Mini Project Assessment</span>
      </footer>
    </div>
  );
}