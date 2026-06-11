const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// In-memory message store
let messages = [
  {
    id: 1,
    username: "System",
    text: "Welcome to the chat! 👋 Start by sending a message below.",
    timestamp: new Date().toISOString(),
  },
];
let nextId = 2;

// Middleware
app.use(cors());
app.use(express.json());

// GET /api/messages — fetch all messages (optionally since a given id)
app.get("/api/messages", (req, res) => {
  const since = parseInt(req.query.since) || 0;
  const result = messages.filter((m) => m.id > since);
  res.json({ messages: result, latestId: messages.length > 0 ? messages[messages.length - 1].id : 0 });
});

// POST /api/messages — post a new message
app.post("/api/messages", (req, res) => {
  const { username, text } = req.body;

  if (!username || !username.trim()) {
    return res.status(400).json({ error: "Username is required." });
  }
  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Message text is required." });
  }
  if (text.trim().length > 500) {
    return res.status(400).json({ error: "Message must be 500 characters or fewer." });
  }

  const message = {
    id: nextId++,
    username: username.trim(),
    text: text.trim(),
    timestamp: new Date().toISOString(),
  };

  messages.push(message);

  // Keep only the last 200 messages in memory
  if (messages.length > 200) {
    messages = messages.slice(messages.length - 200);
  }

  res.status(201).json({ message });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", messageCount: messages.length });
});

app.listen(PORT, () => {
  console.log(`✅ Chat backend running at http://localhost:${PORT}`);
  console.log(`   GET  /api/messages       — fetch messages`);
  console.log(`   POST /api/messages       — send a message`);
  console.log(`   GET  /api/health         — health check`);
});