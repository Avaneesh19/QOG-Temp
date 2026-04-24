"use client";

import { useState, useRef, useEffect } from "react";

// ─── PUT YOUR GROQ KEY HERE ───────────────────────────────────────────────────
const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY;
// ─── ICON ─────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    home: <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>,
    workspace: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
    analytics: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    library: <><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></>,
    myspace: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    team: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></>,
    help: <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    chat: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>,
    canvas: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></>,
    send: <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    file: <><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z"/><polyline points="13 2 13 9 20 9"/></>,
    chevrondown: <polyline points="6 9 12 15 18 9"/>,
    orgsettings: <><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></>,
    arrowleft: <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const Sidebar = ({ page, setPage }) => {
  const navItems = [
    { id: "home", label: "Home", icon: "home" },
    { id: "workspace", label: "Workspace", icon: "workspace" },
    { id: "analytics", label: "Analytics", icon: "analytics" },
    { id: "library", label: "Library", icon: "library" },
    { id: "myspace", label: "My Space", icon: "myspace" },
  ];
  const orgItems = [
    { id: "team", label: "Team", icon: "team" },
    { id: "analytics2", label: "Analytics", icon: "analytics" },
    { id: "orgsettings", label: "Org Settings", icon: "orgsettings" },
  ];

  return (
    <aside
      style={{
        width: 230,
        background: "#fff",
        borderRight: "1px solid #e8e8e8",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 10,
      }}
    >
      <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #f0f0f0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <div style={{ width: 28, height: 28, background: "#1a1a2e", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>Q</span>
          </div>
          <span style={{ fontWeight: 700, fontSize: 18, color: "#1a1a2e" }}>QOG</span>
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>Studio Kaizen</div>
        <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>Admin</div>
        <a href="#" style={{ fontSize: 12, color: "#2563eb", textDecoration: "none" }}>Manage your organization</a>
      </div>

      <nav style={{ padding: "12px 0", flex: 1, overflow: "auto" }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 20px",
              background: page === item.id ? "#f0f4ff" : "transparent",
              border: "none",
              cursor: "pointer",
              color: page === item.id ? "#2563eb" : "#444",
              fontSize: 14,
              fontWeight: page === item.id ? 600 : 400,
              borderLeft: page === item.id ? "3px solid #2563eb" : "3px solid transparent",
              textAlign: "left",
            }}
          >
            <Icon name={item.icon} size={16} color={page === item.id ? "#2563eb" : "#666"} />
            {item.label}
          </button>
        ))}

        <div style={{ padding: "16px 20px 8px", fontSize: 11, color: "#aaa", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Your Organization
        </div>

        {orgItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 20px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#444",
              fontSize: 14,
              fontWeight: 400,
              borderLeft: "3px solid transparent",
              textAlign: "left",
            }}
          >
            <Icon name={item.icon} size={16} color="#666" />
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ borderTop: "1px solid #f0f0f0", padding: "8px 0" }}>
        <button style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 20px", background: "transparent", border: "none", cursor: "pointer", color: "#444", fontSize: 14 }}>
          <Icon name="settings" size={16} color="#666" /> Settings
        </button>
        <button style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 20px", background: "transparent", border: "none", cursor: "pointer", color: "#444", fontSize: 14 }}>
          <Icon name="help" size={16} color="#666" /> Help
        </button>
      </div>
    </aside>
  );
};

// ─── TOPBAR ───────────────────────────────────────────────────────────────────
const Topbar = ({ title }) => (
  <div style={{ height: 56, background: "#fff", borderBottom: "1px solid #e8e8e8", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", position: "sticky", top: 0, zIndex: 5 }}>
    <span style={{ fontSize: 15, color: "#555" }}>{title}</span>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <button style={{ background: "none", border: "none", cursor: "pointer", color: "#666" }}><Icon name="search" size={20} /></button>
      <button style={{ background: "none", border: "none", cursor: "pointer", color: "#666" }}><Icon name="bell" size={20} /></button>
      <button style={{ background: "none", border: "none", cursor: "pointer", color: "#666" }}><Icon name="help" size={20} /></button>
      <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>SK</span>
      </div>
    </div>
  </div>
);

// ─── GROQ API ─────────────────────────────────────────────────────────────────
async function callGroq(messages, onChunk) {
  console.log("API KEY:", GROQ_API_KEY); // 🔍 debug

  // ✅ FIXED CHECK
  if (!GROQ_API_KEY) {
    throw new Error("API key not found. Check your .env file.");
  }

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile", // ✅ safer working model
      messages,
      stream: true,
      temperature: 0.7,
    }),
  });

  // ✅ Better error handling
  if (!res.ok) {
    const text = await res.text();
    console.error("Groq API Error:", text);
    throw new Error(`HTTP ${res.status} - ${text}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let full = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));

    for (const line of lines) {
      const data = line.replace("data: ", "").trim();

      if (data === "[DONE]") return full;

      try {
        const parsed = JSON.parse(data);
        const delta = parsed.choices?.[0]?.delta?.content;

        if (delta) {
          full += delta;
          onChunk(full);
        }
      } catch (err) {
        console.warn("Parse error:", err);
      }
    }
  }

  return full;
}

// ─── FULL CHAT PAGE ───────────────────────────────────────────────────────────
const ChatPage = ({ onBack, setPage }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your QOG AI assistant powered by Llama 3.3 via Groq. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const streamRef = useRef("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);

  const sendMsg = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input.trim() };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    streamRef.current = "";
    setStreamingText("");

    try {
      await callGroq(newMsgs, (chunk) => {
        streamRef.current = chunk;
        setStreamingText(chunk);
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: streamRef.current || "No response." },
      ]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `❌ Error: ${e.message}` },
      ]);
    }

    streamRef.current = "";
    setStreamingText("");
    setLoading(false);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: #d0d0d8; border-radius: 10px; }
      `}</style>

      <Sidebar page="workspace" setPage={setPage} />

      <div style={{ marginLeft: 230, minHeight: "100vh", background: "#f8f9fb", display: "flex", flexDirection: "column" }}>
        <Topbar title="New Chat" />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", maxWidth: 1100, width: "100%", margin: "0 auto", padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <button
              onClick={onBack}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: 10,
                padding: "10px 14px",
                cursor: "pointer",
                color: "#374151",
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              <Icon name="arrowleft" size={16} color="#374151" />
              Back to Workspace
            </button>

            <div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>New Chat</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Powered by Groq • Llama 3.3 70B Versatile</div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              background: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: 18,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              minHeight: 0,
            }}
          >
            <div style={{ flex: 1, overflow: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                  {msg.role === "assistant" && (
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 10,
                        flexShrink: 0,
                        alignSelf: "flex-end",
                      }}
                    >
                      <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>AI</span>
                    </div>
                  )}

                  <div
                    style={{
                      maxWidth: "72%",
                      padding: "12px 16px",
                      borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      background: msg.role === "user" ? "#2563eb" : "#f3f4f6",
                      color: msg.role === "user" ? "#fff" : "#111827",
                      fontSize: 14,
                      lineHeight: 1.6,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && streamingText && (
                <div style={{ display: "flex" }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 10,
                      flexShrink: 0,
                      alignSelf: "flex-end",
                    }}
                  >
                    <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>AI</span>
                  </div>
                  <div
                    style={{
                      maxWidth: "72%",
                      padding: "12px 16px",
                      borderRadius: "16px 16px 16px 4px",
                      background: "#f3f4f6",
                      fontSize: 14,
                      lineHeight: 1.6,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {streamingText}▋
                  </div>
                </div>
              )}

              {loading && !streamingText && (
                <div style={{ display: "flex", gap: 4, paddingLeft: 42 }}>
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      style={{
                        width: 7,
                        height: 7,
                        background: "#6366f1",
                        borderRadius: "50%",
                        animation: `bounce 1s ${i * 0.15}s infinite`,
                      }}
                    />
                  ))}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            <div style={{ padding: 18, borderTop: "1px solid #e5e7eb", background: "#fafafa", display: "flex", gap: 12 }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMsg();
                  }
                }}
                placeholder="Message QOG AI..."
                style={{
                  flex: 1,
                  padding: "14px 16px",
                  border: "1px solid #d1d5db",
                  borderRadius: 12,
                  fontSize: 14,
                  outline: "none",
                  background: "#fff",
                }}
              />

              <button
                onClick={sendMsg}
                disabled={loading || !input.trim()}
                style={{
                  background: loading || !input.trim() ? "#e5e7eb" : "#2563eb",
                  border: "none",
                  borderRadius: 12,
                  padding: "12px 18px",
                  cursor: loading || !input.trim() ? "default" : "pointer",
                }}
              >
                <Icon name="send" size={18} color={loading || !input.trim() ? "#9ca3af" : "#fff"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CANVAS DIALOGUE ──────────────────────────────────────────────────────────
const CanvasDialogue = ({ id, initialX, initialY, onRemove }) => {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const [size, setSize] = useState({ w: 360, h: 420 });
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const dragRef = useRef(null);
  const resizeRef = useRef(null);
  const [messages, setMessages] = useState([{ role: "assistant", content: "Hello! How can I help?" }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const streamRef = useRef("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);

  const onMouseDownDrag = (e) => {
    if (e.target.closest(".resize-handle") || e.target.closest(".chat-input-area") || e.target.closest("button")) return;
    dragRef.current = { startX: e.clientX - pos.x, startY: e.clientY - pos.y };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const move = (e) => setPos({ x: e.clientX - dragRef.current.startX, y: e.clientY - dragRef.current.startY });
    const up = () => setDragging(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [dragging]);

  const onMouseDownResize = (e) => {
    e.stopPropagation();
    resizeRef.current = { startX: e.clientX, startY: e.clientY, startW: size.w, startH: size.h };
    setResizing(true);
  };

  useEffect(() => {
    if (!resizing) return;
    const move = (e) =>
      setSize({
        w: Math.max(280, resizeRef.current.startW + e.clientX - resizeRef.current.startX),
        h: Math.max(300, resizeRef.current.startH + e.clientY - resizeRef.current.startY),
      });
    const up = () => setResizing(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [resizing]);

  const sendMsg = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input.trim() };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    streamRef.current = "";
    setStreamingText("");

    try {
      await callGroq(newMsgs, (chunk) => {
        streamRef.current = chunk;
        setStreamingText(chunk);
      });
      setMessages((prev) => [...prev, { role: "assistant", content: streamRef.current || "No response." }]);
    } catch (e) {
      setMessages((prev) => [...prev, { role: "assistant", content: `❌ ${e.message}` }]);
    }

    streamRef.current = "";
    setStreamingText("");
    setLoading(false);
  };

  return (
    <div
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        width: size.w,
        height: size.h,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        border: "1px solid #e0e0e0",
        zIndex: dragging ? 100 : 10,
      }}
    >
      <div onMouseDown={onMouseDownDrag} style={{ padding: "10px 14px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: dragging ? "grabbing" : "grab" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="chat" size={14} color="#fff" />
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>AI Dialogue {id}</span>
        </div>
        <button onClick={() => onRemove(id)} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 4, cursor: "pointer", padding: "2px 4px" }}>
          <Icon name="x" size={14} color="#fff" />
        </button>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "85%", padding: "8px 10px", borderRadius: msg.role === "user" ? "10px 10px 2px 10px" : "10px 10px 10px 2px", background: msg.role === "user" ? "#2563eb" : "#f4f4f6", color: msg.role === "user" ? "#fff" : "#1a1a2e", fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && streamingText && <div style={{ maxWidth: "85%", padding: "8px 10px", borderRadius: "10px 10px 10px 2px", background: "#f4f4f6", fontSize: 13 }}>{streamingText}▋</div>}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area" style={{ padding: "10px 12px", borderTop: "1px solid #f0f0f0", display: "flex", gap: 8 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMsg())} placeholder="Ask anything..." style={{ flex: 1, padding: "7px 10px", border: "1px solid #e0e0e0", borderRadius: 8, fontSize: 13, outline: "none" }} />
        <button onClick={sendMsg} disabled={loading || !input.trim()} style={{ background: loading || !input.trim() ? "#e0e0e0" : "#2563eb", border: "none", borderRadius: 8, padding: "7px 10px", cursor: "pointer" }}>
          <Icon name="send" size={14} color={loading || !input.trim() ? "#999" : "#fff"} />
        </button>
      </div>

      <div className="resize-handle" onMouseDown={onMouseDownResize} style={{ position: "absolute", right: 0, bottom: 0, width: 16, height: 16, cursor: "nwse-resize", zIndex: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="10" height="10" viewBox="0 0 10 10">
          <path d="M9 1L1 9M5 1L1 5M9 5L5 9" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

// ─── INFINITE CANVAS ──────────────────────────────────────────────────────────
const InfiniteCanvas = ({ onBack }) => {
  const [dialogues, setDialogues] = useState([]);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const panRef = useRef(null);
  const canvasRef = useRef(null);
  const counterRef = useRef(1);

  const addDialogue = () => {
    const id = counterRef.current++;
    setDialogues((prev) => [...prev, { id, x: 80 + ((id * 30) % 300), y: 80 + ((id * 20) % 200) }]);
  };

  const removeDialogue = (id) => setDialogues((prev) => prev.filter((d) => d.id !== id));

  const onMouseDown = (e) => {
    if (e.target !== canvasRef.current) return;
    panRef.current = { startX: e.clientX - offset.x, startY: e.clientY - offset.y };
    setPanning(true);
  };

  useEffect(() => {
    if (!panning) return;
    const move = (e) => setOffset({ x: e.clientX - panRef.current.startX, y: e.clientY - panRef.current.startY });
    const up = () => setPanning(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [panning]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "#f0f2f5", overflow: "hidden", zIndex: 500 }}>
      <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", background: "#fff", borderRadius: 12, padding: "8px 16px", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.12)", zIndex: 200 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", color: "#666", fontSize: 13 }}>← Back</button>
        <div style={{ width: 1, height: 20, background: "#e0e0e0" }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>QOG Canvas</span>
        <div style={{ width: 1, height: 20, background: "#e0e0e0" }} />
        <button onClick={addDialogue} style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="plus" size={14} color="#fff" /> Add Dialogue
        </button>
        <span style={{ fontSize: 12, color: "#888" }}>{dialogues.length} dialogue{dialogues.length !== 1 ? "s" : ""}</span>
      </div>

      {dialogues.length === 0 && (
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center", pointerEvents: "none" }}>
          <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.3 }}>✦</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#666", marginBottom: 8 }}>Infinite Canvas</div>
          <div style={{ fontSize: 14, color: "#999" }}>Click "Add Dialogue" to spawn an AI chat window</div>
          <div style={{ fontSize: 12, color: "#bbb", marginTop: 8 }}>Drag background to pan • Drag header to move • Resize from corner</div>
        </div>
      )}

      <div
        ref={canvasRef}
        onMouseDown={onMouseDown}
        style={{
          position: "absolute",
          inset: 0,
          cursor: panning ? "grabbing" : "grab",
          backgroundImage: "radial-gradient(circle, #d0d0d8 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          backgroundPosition: `${offset.x % 30}px ${offset.y % 30}px`,
        }}
      >
        <div style={{ position: "absolute", left: offset.x, top: offset.y }}>
          {dialogues.map((d) => <CanvasDialogue key={d.id} id={d.id} initialX={d.x} initialY={d.y} onRemove={removeDialogue} />)}
        </div>
      </div>
    </div>
  );
};

// ─── WORKSPACE PAGE ───────────────────────────────────────────────────────────
const resources = [
  { title: "Using multiple LLM's", desc: "Compare outputs across models to choose the best response for your task.", color: "#2d3748" },
  { title: "Get started with Canvas", desc: "Learn how to use Canvas to organise ideas, shape drafts, and build faster.", color: "#744210" },
  { title: "How to optimise your Gen AI workspace", desc: "Set up your workspace to reduce clutter and make everyday AI work easier.", color: "#1a365d" },
  { title: "Creating and sharing folders within organizations", desc: "Learn how to organise work into folders and share them with the right teams.", color: "#1c4532" },
];

const recentFiles = [
  { name: "Untitled", type: "Chat", sharing: "Private", creator: "Jane", updated: "2 days ago", color: "#6366f1" },
  { name: "Untitled", type: "Canvas", sharing: "Studio Kaizen", creator: "Kevin", updated: "2 days ago", color: "#8b5cf6" },
  { name: "Untitled", type: "Chat", sharing: "Private", creator: "Jane", updated: "2 days ago", color: "#6366f1" },
];

export default function Workspace({ setPage }) {
  const [showNewMenu, setShowNewMenu] = useState(false);
  const [showChatPage, setShowChatPage] = useState(false);
  const [showCanvas, setShowCanvas] = useState(false);

  if (showCanvas) return <InfiniteCanvas onBack={() => setShowCanvas(false)} />;
  if (showChatPage) return <ChatPage onBack={() => setShowChatPage(false)} setPage={setPage} />;

  return (
    <div style={{ fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-thumb{background:#d0d0d8;border-radius:4px}
      `}</style>

      <Sidebar page="workspace" setPage={setPage} />

      <div style={{ marginLeft: 230, minHeight: "100vh", background: "#f8f9fb" }}>
        <Topbar title="Workspace" />

        <div style={{ padding: 32, maxWidth: 1100 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1a1a2e", marginBottom: 6 }}>Workspace</h1>
              <p style={{ fontSize: 13, color: "#888" }}>Manage your chats, canvases, and files in one place so you can keep work organised and easy to pick up.</p>
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <button style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
                View Files
              </button>

              <div style={{ position: "relative" }}>
                <button onClick={() => setShowNewMenu((v) => !v)} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
                  New File <Icon name="chevrondown" size={14} color="#fff" />
                </button>

                {showNewMenu && (
                  <div style={{ position: "absolute", top: "calc(100% + 6px)", right: 0, background: "#fff", borderRadius: 10, boxShadow: "0 8px 30px rgba(0,0,0,0.15)", border: "1px solid #e8e8e8", overflow: "hidden", minWidth: 180, zIndex: 50 }}>
                    <button
                      onClick={() => {
                        setShowNewMenu(false);
                        setShowChatPage(true);
                      }}
                      style={{ width: "100%", padding: "12px 16px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#1a1a2e", textAlign: "left" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f4f4f6")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                    >
                      <div style={{ width: 30, height: 30, background: "#eef2ff", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon name="chat" size={16} color="#6366f1" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>New Chat</div>
                        <div style={{ fontSize: 11, color: "#888" }}>Open full chat screen</div>
                      </div>
                    </button>

                    <div style={{ height: 1, background: "#f0f0f0" }} />

                    <button
                      onClick={() => {
                        setShowNewMenu(false);
                        setShowCanvas(true);
                      }}
                      style={{ width: "100%", padding: "12px 16px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "#1a1a2e", textAlign: "left" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f4f4f6")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                    >
                      <div style={{ width: 30, height: 30, background: "#f0fdf4", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon name="canvas" size={16} color="#16a34a" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 500 }}>New Canvas</div>
                        <div style={{ fontSize: 11, color: "#888" }}>Infinite canvas workspace</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              <button style={{ background: "none", border: "1px solid #e0e0e0", borderRadius: 8, padding: "10px 18px", cursor: "pointer", fontSize: 14, color: "#444" }}>
                Help
              </button>
            </div>
          </div>

          <div style={{ marginBottom: 36 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Resources for you:</h2>
              <a href="#" style={{ fontSize: 13, color: "#2563eb", textDecoration: "none", fontWeight: 500 }}>View More</a>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              {resources.map((r) => (
                <div
                  key={r.title}
                  style={{ background: "#fff", borderRadius: 10, overflow: "hidden", border: "1px solid #e8e8e8", cursor: "pointer", transition: "box-shadow 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                >
                  <div style={{ height: 110, background: r.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 48, height: 48, background: "rgba(255,255,255,0.15)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name="file" size={24} color="#fff" />
                    </div>
                  </div>
                  <div style={{ padding: 14 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#1a1a2e", marginBottom: 6, lineHeight: 1.4 }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: "#888", lineHeight: 1.5 }}>{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: "#1a1a2e" }}>Recent Files</h2>
              <a href="#" style={{ fontSize: 13, color: "#2563eb", textDecoration: "none", fontWeight: 500 }}>View All</a>
            </div>

            <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e8e8e8", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                    {["Name", "Type", "Sharing", "Creator", "Last updated"].map((h) => (
                      <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 12, color: "#888", fontWeight: 500 }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentFiles.map((f, i) => (
                    <tr
                      key={i}
                      style={{ borderBottom: i < recentFiles.length - 1 ? "1px solid #f8f8f8" : "none" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#fafafa")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <td style={{ padding: "14px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 28, height: 28, background: "#eef2ff", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icon name={f.type === "Chat" ? "chat" : "canvas"} size={14} color={f.color} />
                          </div>
                          <span style={{ fontSize: 13, color: "#1a1a2e" }}>{f.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: 13, color: "#555" }}>{f.type}</td>
                      <td style={{ padding: "14px 20px", fontSize: 13, color: "#555" }}>{f.sharing}</td>
                      <td style={{ padding: "14px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ width: 22, height: 22, borderRadius: "50%", background: f.creator === "Kevin" ? "#8b5cf6" : "#6366f1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}>{f.creator[0]}</span>
                          </div>
                          <span style={{ fontSize: 13, color: "#555" }}>{f.creator}</span>
                        </div>
                      </td>
                      <td style={{ padding: "14px 20px", fontSize: 13, color: "#888" }}>{f.updated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}