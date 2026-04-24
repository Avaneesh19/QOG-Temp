"use client";

import { useState } from "react";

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
    orgsettings: <><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};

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
    <aside style={{ width: 230, background: "#fff", borderRight: "1px solid #e8e8e8", display: "flex", flexDirection: "column", height: "100vh", position: "fixed", top: 0, left: 0, zIndex: 10 }}>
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
          <button key={item.id} onClick={() => setPage(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 20px", background: page === item.id ? "#f0f4ff" : "transparent", border: "none", cursor: "pointer", color: page === item.id ? "#2563eb" : "#444", fontSize: 14, fontWeight: page === item.id ? 600 : 400, borderLeft: page === item.id ? "3px solid #2563eb" : "3px solid transparent", textAlign: "left" }}>
            <Icon name={item.icon} size={16} color={page === item.id ? "#2563eb" : "#666"} />
            {item.label}
          </button>
        ))}
        <div style={{ padding: "16px 20px 8px", fontSize: 11, color: "#aaa", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Your Organization</div>
        {orgItems.map((item) => (
          <button key={item.id} onClick={() => setPage(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 20px", background: "transparent", border: "none", cursor: "pointer", color: "#444", fontSize: 14, fontWeight: 400, borderLeft: "3px solid transparent", textAlign: "left" }}>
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

const recentFiles = [
  { name: "Image gen request", time: "Edited 5 mins ago", icon: "chat" },
  { name: "Brand Guideline document", time: "Edited 1 hr ago", icon: "chat" },
  { name: "Proposal Template", time: "Edited 3 hrs ago", icon: "chat" },
  { name: "Drip Definition website", time: "Edited 1 day ago", icon: "canvas" },
];

export default function Home({ setPage }) {
  return (
    <div style={{ fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #d0d0d8; border-radius: 4px; }`}</style>
      <Sidebar page="home" setPage={setPage} />
      <div style={{ marginLeft: 230, minHeight: "100vh", background: "#f8f9fb" }}>
        <Topbar title="Home" />
        <div style={{ padding: "28px 32px" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1a1a2e", marginBottom: 4 }}>Welcome to QOG</h1>
          <p style={{ fontSize: 14, color: "#888", marginBottom: 28 }}>Get started by selecting a module to work in today</p>

          <div style={{ background: "#eef2ff", borderRadius: 10, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 36 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 28 }}>⏳</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Your are running out of credits</div>
                <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>You&apos;re running low on credits. Upgrade or top up to keep using QOG without interruption.</div>
              </div>
            </div>
            <button style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", fontSize: 14 }}>Get QOG 2.0</button>
          </div>

          <div style={{ display: "flex", gap: 40 }}>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: "#1a1a2e" }}>Recently opened files</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {recentFiles.map((f) => (
                  <div key={f.name} onClick={() => setPage("workspace")} style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: 10, padding: 20, cursor: "pointer", transition: "box-shadow 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}>
                    <div style={{ width: 40, height: 40, background: "#f0f4ff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 40 }}>
                      <Icon name={f.icon} size={20} color="#6366f1" />
                    </div>
                    <div style={{ fontWeight: 500, fontSize: 13, color: "#1a1a2e" }}>{f.name}</div>
                    <div style={{ fontSize: 12, color: "#999", marginTop: 4 }}>{f.time}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ width: 380 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: "#1a1a2e" }}>Get Started with QOG</h2>
              <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: 10, padding: 24 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Create a new canvas</div>
                <div style={{ fontSize: 13, color: "#666", marginBottom: 16 }}>Create a chat canvas to explore unlimited possibilities</div>
                <div style={{ background: "#f0f4ff", borderRadius: 8, height: 140, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <div style={{ background: "#fff", borderRadius: 6, padding: "8px 16px", boxShadow: "0 2px 12px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, color: "#444" }}>Canvas 1</span>
                    <div style={{ width: 20, height: 20, background: "#2563eb", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name="plus" size={12} color="#fff" />
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                  <button style={{ background: "none", border: "none", cursor: "pointer", color: "#666", fontSize: 14, padding: "8px 16px" }}>Skip</button>
                  <button onClick={() => setPage("workspace")} style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, padding: "8px 20px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>Explore Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}