import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import Chat from "./components/Chat";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("landing"); // landing | login | chat
  const [username, setUsername] = useState("");

  if (screen === "chat" && username) {
    return <Chat username={username} onLeave={() => { setUsername(""); setScreen("landing"); }} />;
  }
  if (screen === "login") {
    return <Login onJoin={(name) => { setUsername(name); setScreen("chat"); }} onBack={() => setScreen("landing")} />;
  }
  return <LandingPage onGetStarted={() => setScreen("login")} />;
}