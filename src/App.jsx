import { useState, useEffect } from "react";

/* ── Data ─────────────────────────────────────────────────────────── */

const NAV_LINKS = ["Overview", "Campaigns", "Wallet", "Analytics", "Settings"];

const METRICS = [
  { label: "Total Views",    value: "1,284,310", change: "12.4%",  up: true  },
  { label: "Total Clicks",   value: "84,210",    change: "8.1%",   up: true  },
  { label: "Ad Spend",       value: "$24,850",   change: "3.2%",   up: false },
  { label: "Wallet Balance", value: "$9,420.00", change: "14.6%",  up: true  },
];


const CAMPAIGNS = [
  { name: "Spring Launch",       status: "Active", views: "320,400", clicks: "18,200", spend: "$4,100", ctr: "5.7%" },
  { name: "Brand Awareness Q1",  status: "Active", views: "210,800", clicks: "11,500", spend: "$3,200", ctr: "5.5%" },
  { name: "Product Demo Series", status: "Paused", views: "98,700",  clicks: "4,300",  spend: "$1,800", ctr: "4.4%" },
  { name: "Retargeting Wave 2",  status: "Active", views: "415,000", clicks: "29,100", spend: "$8,600", ctr: "7.0%" },
  { name: "Influencer Collab",   status: "Ended",  views: "239,410", clicks: "21,110", spend: "$7,150", ctr: "8.8%" },
];

const HEALTH = [
  { label: "Avg. CTR",    value: "6.3%", pct: 63, delta: "+0.8%", up: true  },
  { label: "Conversion",  value: "2.1%", pct: 21, delta: "+0.3%", up: true  },
  { label: "Budget Used", value: "74%",  pct: 74, delta: null,     up: null  },
  { label: "Reach",       value: "88%",  pct: 88, delta: "+5%",   up: true  },
];


/* ── Badge ────────────────────────────────────────────────────────── */

function Badge({ status }) {
  const cfg = {
    Active: { bg: "#f0fdf4", color: "#15803d", dot: "#22c55e" },
    Paused: { bg: "#fffbeb", color: "#92400e", dot: "#f59e0b" },
    Ended:  { bg: "#f8fafc", color: "#64748b", dot: "#94a3b8" },
  }[status];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "2px 8px", borderRadius: 99,
      background: cfg.bg, color: cfg.color,
      fontSize: 11, fontWeight: 500, lineHeight: 1, letterSpacing: "0.01em",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />
      {status}
    </span>
  );
}


/* ── Shared constants ─────────────────────────────────────────────── */

/* Type scale tokens */
const TS = {
  /* Section headings — 16/550 */
  heading: { fontSize: 16, fontWeight: 550, lineHeight: 1.2, letterSpacing: "-0.02em", color: "#0f172a", fontFeatureSettings: "'cv03' 1, 'calt' 1, 'kern' 1" },
  /* Column / field labels — 11/500 */
  label:   { fontSize: 11, fontWeight: 500, lineHeight: 1, letterSpacing: "0.005em", color: "#9ea8b3", fontFeatureSettings: "'calt' 1, 'kern' 1" },
  /* Body — 13/400 */
  body:    { fontSize: 13, fontWeight: 400, lineHeight: 1.45, letterSpacing: "-0.005em", color: "#0f172a", fontFeatureSettings: "'calt' 1, 'kern' 1" },
  /* Secondary / meta — 11.5/400 */
  meta:    { fontSize: 11.5, fontWeight: 400, lineHeight: 1, letterSpacing: "0", color: "#b0b8c4", fontFeatureSettings: "'calt' 1, 'kern' 1" },
  /* Display numerics — large metric values */
  numLg:   { fontFeatureSettings: "'tnum' 1, 'lnum' 1, 'zero' 1, 'ss01' 1, 'calt' 0", fontVariantNumeric: "tabular-nums lining-nums", letterSpacing: "-0.03em", lineHeight: 1 },
};

const LABEL = {
  fontSize: 11,
  fontWeight: 500,
  letterSpacing: "0.005em",
  textTransform: "none",
  color: "#9ea8b3",
  lineHeight: 1,
  fontFeatureSettings: "'calt' 1, 'kern' 1",
};

/* ── useWindowWidth ───────────────────────────────────────────────── */

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

/* ── App ──────────────────────────────────────────────────────────── */

export default function App() {
  const [nav, setNav]         = useState("Overview");
  const [collapsed, setCollapsed] = useState(false);
  const [range, setRange]     = useState("30d");
  const [sortCol, setSortCol] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [statusFilter, setStatusFilter] = useState("All");

  const screenWidth = useWindowWidth();
  const isMobile  = screenWidth < 640;
  const isTablet  = screenWidth < 1024;

  /* Auto-collapse sidebar on mobile */
  useEffect(() => {
    if (isMobile) setCollapsed(true);
  }, [isMobile]);

  const sidebarOpen = !collapsed;

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: "#F5F6F8",
      overflow: "hidden",
    }}>

      {/* ── Mobile backdrop ───────────────────────────────────────── */}
      {isMobile && sidebarOpen && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.25)",
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(2px)",
            zIndex: 49,
          }}
        />
      )}

      {/* ── Sidebar ───────────────────────────────────────────────── */}
      <aside style={{
        /* On mobile: overlay (fixed), so canvas takes full width */
        position: isMobile ? "fixed" : "relative",
        top:    isMobile ? 0 : undefined,
        left:   isMobile ? 0 : undefined,
        height: isMobile ? "100vh" : undefined,
        zIndex: isMobile ? 50 : undefined,

        width: collapsed ? 0 : 196,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        padding: collapsed ? 0 : "22px 0 22px 24px",
        background: "#F5F6F8",
        borderRight: "1px solid rgba(0,0,0,0.07)",
        overflow: "hidden",
        transition: "width 0.2s ease, padding 0.2s ease",
        /* Subtle shadow when overlaying on mobile */
        boxShadow: isMobile && sidebarOpen
          ? "4px 0 24px rgba(0,0,0,0.1)"
          : "none",
      }}>

        {/* Wordmark + account switcher */}
        <div style={{ paddingRight: 16, marginBottom: 28 }}>
          <button style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)",
            borderRadius: 9, cursor: "pointer",
            padding: "7px 10px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
            width: "100%",
          }}>
            {/* Logomark — B made from two stacked rounded bars */}
            <div style={{
              width: 22, height: 22, borderRadius: 6, background: "#141414",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <rect x="2" y="1.5" width="5" height="3.5" rx="1.75" fill="white" />
                <rect x="2" y="7" width="6" height="3.5" rx="1.75" fill="white" />
              </svg>
            </div>
            <span className="t-heading" style={{ fontSize: 13, fontWeight: 550, color: "#141414", letterSpacing: "-0.02em", lineHeight: 1, flex: 1, textAlign: "left" }}>
              Btrust
            </span>
            <svg width="11" height="11" fill="none" stroke="#a3a3a3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 1, paddingRight: 12 }}>
          {NAV_LINKS.map((link, i) => {
            const active = nav === link;
            const icons = [
              /* Overview */
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7" rx="1.5" strokeWidth="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" strokeWidth="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" strokeWidth="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" strokeWidth="1.5" />
              </svg>,
              /* Campaigns */
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>,
              /* Wallet */
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>,
              /* Analytics */
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>,
              /* Settings */
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>,
            ];
            return (
              <button key={link} onClick={() => { setNav(link); if (isMobile) setCollapsed(true); }}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  width: "100%", textAlign: "left",
                  padding: "7px 10px 7px 16px", borderRadius: 8, border: "none",
                  background: active ? "#F0F0F0" : "transparent",
                  color: active ? "#141414" : "#a3a3a3",
                  fontSize: 13, fontWeight: active ? 500 : 400, lineHeight: 1, letterSpacing: "-0.005em",
                  cursor: "pointer", transition: "background 0.1s, color 0.1s",
                }}
                onMouseEnter={e => {
                  if (!active) {
                    e.currentTarget.style.background = "#F5F6F8";
                    e.currentTarget.style.color = "#555555";
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#a3a3a3";
                  }
                }}
              >
                {icons[i]}
                {link}
              </button>
            );
          })}
        </nav>

      </aside>

      {/* ── Canvas wrapper ────────────────────────────────────────── */}
      <div style={{
        flex: 1,
        padding: isMobile ? "0" : isTablet ? "10px 10px 10px 6px" : "14px 16px 14px 8px",
        display: "flex",
        minWidth: 0,
      }}>
        <div style={{
          flex: 1,
          background: "#ffffff",
          borderRadius: isMobile ? 0 : isTablet ? 14 : 18,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: isMobile
            ? "none"
            : "0 0 0 1px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.04)",
        }}>

          {/* ── Topbar ──────────────────────────────────────────── */}
          <header style={{
            height: 50,
            display: "flex", alignItems: "center",
            padding: isMobile ? "0 16px" : "0 24px",
            gap: 0,
            flexShrink: 0,
            borderBottom: "1px solid rgba(0,0,0,0.05)",
          }}>
            {/* Collapse toggle */}
            <button onClick={() => setCollapsed(c => !c)} style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              width: 28, height: 28, border: "none", borderRadius: 6,
              background: "transparent", cursor: "pointer", flexShrink: 0,
              color: "#b0b8c4", transition: "color 0.1s",
              marginRight: 12,
            }}
              onMouseEnter={e => e.currentTarget.style.color = "#475569"}
              onMouseLeave={e => e.currentTarget.style.color = "#b0b8c4"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <rect x="1.5" y="1.5" width="13" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.25" />
                <line x1="5.5" y1="1.5" x2="5.5" y2="14.5" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            </button>

            {/* Search — hidden on mobile */}
            {!isMobile && (
              <div style={{ position: "relative", width: 180 }}>
                <svg style={{ position: "absolute", left: 7, top: "50%", transform: "translateY(-50%)", color: "#c4cad2", pointerEvents: "none" }}
                  width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input placeholder="Search…" style={{
                  width: "100%", padding: "5px 10px 5px 24px",
                  border: "1px solid transparent", borderRadius: 7,
                  fontSize: 12.5, fontWeight: 400, lineHeight: 1, letterSpacing: "-0.005em",
                  color: "#0f172a", background: "transparent",
                  outline: "none", boxSizing: "border-box",
                  transition: "background 0.12s, border-color 0.12s",
                }}
                  onFocus={e => { e.target.style.background = "#f4f5f7"; e.target.style.borderColor = "rgba(0,0,0,0.06)"; }}
                  onBlur={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "transparent"; }}
                />
              </div>
            )}

            <div style={{ flex: 1 }} />

            {/* Right cluster — consistent spacing */}
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>


              {/* Bell */}
              <button style={{
                position: "relative",
                width: 32, height: 32,
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "none", borderRadius: 7,
                background: "transparent", cursor: "pointer", color: "#9ea8b3",
                transition: "background 0.1s, color 0.1s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#f4f5f7"; e.currentTarget.style.color = "#475569"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#9ea8b3"; }}
              >
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span style={{
                  position: "absolute", top: 6, right: 6,
                  width: 5, height: 5, background: "#ef4444",
                  borderRadius: "50%", border: "1.5px solid white",
                }} />
              </button>

              {/* Divider */}
              <div style={{ width: 1, height: 16, background: "rgba(0,0,0,0.07)", margin: "0 6px" }} />

              {/* Avatar */}
              <div style={{ cursor: "pointer", padding: "4px 6px", borderRadius: 7 }}
                onMouseEnter={e => e.currentTarget.style.background = "#f4f5f7"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{
                  width: 26, height: 26, borderRadius: 7, overflow: "hidden", flexShrink: 0,
                  background: "#e2e5ea",
                  transform: "rotate(-3deg)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.18), 0 1px 3px rgba(0,0,0,0.1)",
                }}>
                  <img src="https://i.pravatar.cc/60?img=47" alt="Rachel Okhi"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              </div>
            </div>
          </header>

          {/* ── Scrollable page content ───────────────────────── */}
          <main style={{ flex: 1, overflowY: "auto" }}>


            {/* ── Metrics ──────────────────────────────────────── */}
            <div style={{
              display: "grid",
              gridTemplateColumns: isTablet ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
              padding: isMobile ? "0 20px" : "0 36px",
              columnGap: 0,
              rowGap: 0,
            }}>
              {METRICS.map((m, i) => {
                const col = isTablet ? 2 : 4;
                const isFirstInRow = i % col === 0;
                const isSecondRow  = isTablet && i >= 2;
                return (
                  <div key={m.label} style={{
                    paddingLeft: isFirstInRow ? 0 : isTablet ? 20 : 32,
                    paddingTop: isSecondRow ? 28 : isMobile ? 24 : 32,
                    paddingBottom: isMobile ? 28 : 36,
                    borderLeft: isFirstInRow ? "none" : "1px solid rgba(0,0,0,0.05)",
                    borderTop: isSecondRow ? "1px solid rgba(0,0,0,0.05)" : "none",
                  }}>
                    <div style={{ ...LABEL }}>{m.label}</div>

                    <div className="num-display" style={{
                      marginTop: 10,
                      fontSize: isTablet ? 24 : 30,
                      fontWeight: 600,
                      lineHeight: 1, letterSpacing: "-0.03em", color: "#111827",
                    }}>
                      {m.value}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 8 }}>
                      <span style={{ fontSize: 11.5, fontWeight: 500, lineHeight: 1, color: m.up ? "#16a34a" : "#dc2626" }}>
                        {m.up ? "↑" : "↓"} {m.change}
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 400, lineHeight: 1, color: "#cdd2da" }}>vs last period</span>
                    </div>

                    {m.label === "Wallet Balance" && (
                      <div style={{ marginTop: 6 }}>
                        <span className="mono" style={{ fontSize: 10.5, color: "#b0b8c4", lineHeight: 1 }}>≈ 1,420,904 sats</span>
                        {" · "}
                        <a href="#" style={{ fontSize: 10.5, fontWeight: 500, color: "#141414", textDecoration: "none" }}>
                          Top up →
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── Campaign Performance + Health (side-by-side on desktop) ── */}
            <div style={{
              borderTop: "1px solid rgba(0,0,0,0.04)",
              display: "flex",
              flexDirection: isTablet ? "column" : "row",
            }}>

              {/* Campaign Performance */}
              {(() => {
                const BAR_COLORS = ["#6b9fd4", "#e08a7a", "#6bb89a", "#d4a84b"];
                const sorted = [...CAMPAIGNS]
                  .sort((a, b) => parseFloat(b.ctr) - parseFloat(a.ctr))
                  .slice(0, 4);
                const maxCtr = parseFloat(sorted[0].ctr);
                const nameW = isMobile ? 100 : 140;
                return (
                  <div style={{
                    flex: 1, minWidth: 0,
                    paddingLeft: isMobile ? 20 : 36,
                    paddingRight: isTablet ? (isMobile ? 20 : 36) : 28,
                    borderRight: isTablet ? "none" : "1px solid rgba(0,0,0,0.04)",
                    borderBottom: isTablet ? "1px solid rgba(0,0,0,0.04)" : "none",
                  }}>
                    <div style={{
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between", flexWrap: "wrap", gap: 8,
                      padding: isMobile ? "20px 0 16px" : "28px 0 18px",
                    }}>
                      <span style={{
                        ...TS.heading, display: "flex", alignItems: "center",
                      }}>
                        Campaign Performance
                      </span>
                      <div style={{
                        display: "flex", alignItems: "center",
                        background: "#f4f5f7", borderRadius: 9, padding: 3, gap: 1,
                      }}>
                        {["7d", "30d", "90d"].map(r => (
                          <button key={r} onClick={() => setRange(r)} style={{
                            padding: "4px 11px", borderRadius: 6, border: "none",
                            background: range === r ? "#ffffff" : "transparent",
                            boxShadow: range === r ? "0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)" : "none",
                            color: range === r ? "#141414" : "#a3a3a3",
                            fontSize: 12, fontWeight: range === r ? 500 : 400,
                            cursor: "pointer", transition: "all 0.12s", whiteSpace: "nowrap",
                          }}>{r}</button>
                        ))}
                        <div style={{ width: 1, height: 14, background: "rgba(0,0,0,0.08)", margin: "0 2px" }} />
                        <button onClick={() => setRange("custom")} style={{
                          display: "flex", alignItems: "center", gap: 5,
                          padding: "4px 10px", borderRadius: 6, border: "none",
                          background: range === "custom" ? "#ffffff" : "transparent",
                          boxShadow: range === "custom" ? "0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)" : "none",
                          color: range === "custom" ? "#141414" : "#a3a3a3",
                          fontSize: 12, fontWeight: range === "custom" ? 500 : 400,
                          cursor: "pointer", transition: "all 0.12s", whiteSpace: "nowrap",
                        }}>
                          <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {isMobile ? "Mar 2026" : "Mar 1 – 24, 2026"}
                        </button>
                      </div>
                    </div>

                    <div style={{
                      display: "flex", alignItems: "center", gap: 12,
                      paddingTop: 14, paddingBottom: 8,
                      borderTop: "1px solid rgba(0,0,0,0.04)",
                      borderBottom: "1px solid rgba(0,0,0,0.04)",
                    }}>
                      <div style={{ width: nameW, flexShrink: 0, ...LABEL }}>Campaign</div>
                      <div style={{ flex: 1 }} />
                      <div style={{ width: 44, textAlign: "right", ...LABEL }}>CTR</div>
                    </div>

                    <div style={{ paddingBottom: isMobile ? 24 : 32 }}>
                      {sorted.map((c, i) => {
                        const pct = (parseFloat(c.ctr) / maxCtr) * 100;
                        const isTop = i === 0;
                        return (
                          <div key={c.name} style={{
                            display: "flex", alignItems: "center", gap: 12,
                            padding: "11px 0",
                            borderBottom: i < sorted.length - 1 ? "1px solid rgba(0,0,0,0.03)" : "none",
                          }}>
                            <div style={{
                              width: nameW, flexShrink: 0,
                              display: "flex", alignItems: "center",
                              minWidth: 0,
                            }}>
                              <span style={{
                                fontSize: 13,
                                fontWeight: 400,
                                color: "#374151",
                                letterSpacing: "-0.005em", lineHeight: 1,
                                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                              }}>
                                {c.name}
                              </span>
                            </div>

                            <div style={{ flex: 1, height: 10, background: "#f0f1f4", borderRadius: 99, overflow: "hidden" }}>
                              <div style={{
                                height: "100%", width: `${pct}%`,
                                background: BAR_COLORS[i], borderRadius: 99,
                                opacity: c.status === "Ended" ? 0.4 : c.status === "Paused" ? 0.55 : 1,
                              }} />
                            </div>

                            <span className="num" style={{
                              width: 44, textAlign: "right", flexShrink: 0,
                              fontSize: 13,
                              fontWeight: isTop ? 600 : 400,
                              color: isTop ? "#111827" : "#64748b",
                              lineHeight: 1,
                            }}>
                              {c.ctr}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Campaign Health */}
              <div style={{
                flex: 1, minWidth: 0,
                paddingLeft: isTablet ? (isMobile ? 20 : 36) : 28,
                paddingRight: isMobile ? 20 : 36,
              }}>
                <div style={{
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between", flexWrap: "wrap", gap: 8,
                  padding: isMobile ? "14px 0 12px" : "18px 0 14px",
                }}>
                  <span style={{ ...TS.heading, display: "flex", alignItems: "center" }}>
                    Campaign Health
                  </span>
                  <div style={{
                    display: "flex", alignItems: "center",
                    background: "#f4f5f7", borderRadius: 9, padding: 3, gap: 1,
                  }}>
                    {["7d", "30d", "90d"].map(r => (
                      <button key={r} onClick={() => setRange(r)} style={{
                        padding: "4px 11px", borderRadius: 6, border: "none",
                        background: range === r ? "#ffffff" : "transparent",
                        boxShadow: range === r ? "0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)" : "none",
                        color: range === r ? "#141414" : "#a3a3a3",
                        fontSize: 12, fontWeight: range === r ? 500 : 400,
                        cursor: "pointer", transition: "all 0.12s", whiteSpace: "nowrap",
                      }}>{r}</button>
                    ))}
                    <div style={{ width: 1, height: 14, background: "rgba(0,0,0,0.08)", margin: "0 2px" }} />
                    <button onClick={() => setRange("custom")} style={{
                      display: "flex", alignItems: "center", gap: 5,
                      padding: "4px 10px", borderRadius: 6, border: "none",
                      background: range === "custom" ? "#ffffff" : "transparent",
                      boxShadow: range === "custom" ? "0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)" : "none",
                      color: range === "custom" ? "#141414" : "#a3a3a3",
                      fontSize: 12, fontWeight: range === "custom" ? 500 : 400,
                      cursor: "pointer", transition: "all 0.12s", whiteSpace: "nowrap",
                    }}>
                      <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {isMobile ? "Mar 2026" : "Mar 1 – 24, 2026"}
                    </button>
                  </div>
                </div>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  rowGap: 0, columnGap: 0,
                  borderTop: "1px solid rgba(0,0,0,0.04)",
                }}>
                  {HEALTH.map((s, i) => {
                    const isFirstInRow = i % 2 === 0;
                    const isSecondRow  = i >= 2;
                    return (
                      <div key={s.label} style={{
                        paddingLeft: isFirstInRow ? 0 : 20,
                        paddingRight: isFirstInRow ? 24 : 0,
                        paddingTop: 20,
                        paddingBottom: isMobile ? 24 : 32,
                        borderLeft: isFirstInRow ? "none" : "1px solid rgba(0,0,0,0.05)",
                        borderTop: isSecondRow ? "1px solid rgba(0,0,0,0.05)" : "none",
                      }}>
                        <div style={{ ...LABEL }}>
                          {s.label}
                        </div>

                        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 8 }}>
                          <span className="num-display" style={{ fontSize: 20, fontWeight: 500, lineHeight: 1, letterSpacing: "-0.025em", color: "#0f172a" }}>
                            {s.value}
                          </span>
                          {s.delta && (
                            <span style={{ fontSize: 11.5, fontWeight: 500, lineHeight: 1, color: s.up ? "#16a34a" : "#dc2626" }}>
                              {s.up ? "↑" : "↓"} {s.delta}
                            </span>
                          )}
                        </div>

                        <div style={{ marginTop: 10, height: 2, background: "#eeeff1", borderRadius: 99, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${s.pct}%`, background: "#141414", borderRadius: 99 }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* ── Campaigns table ───────────────────────────────── */}
            {(() => {
              const parseVal = (c, col) => {
                if (col === "Views")  return parseInt(c.views.replace(/,/g, ""));
                if (col === "Clicks") return parseInt(c.clicks.replace(/,/g, ""));
                if (col === "Spend")  return parseFloat(c.spend.replace(/[$,]/g, ""));
                if (col === "CTR")    return parseFloat(c.ctr);
                if (col === "Name")   return c.name.toLowerCase();
                if (col === "Status") return c.status;
                return 0;
              };
              const rows = [...CAMPAIGNS]
                .filter(c => statusFilter === "All" || c.status === statusFilter)
                .sort((a, b) => {
                  if (!sortCol) return 0;
                  const av = parseVal(a, sortCol), bv = parseVal(b, sortCol);
                  if (typeof av === "string") return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
                  return sortDir === "asc" ? av - bv : bv - av;
                });

              const handleSort = col => {
                if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");
                else { setSortCol(col); setSortDir("asc"); }
              };

              const SortIcon = ({ col }) => {
                const active = sortCol === col;
                return (
                  <svg width="8" height="10" viewBox="0 0 8 10" fill="none" style={{ marginLeft: 4, flexShrink: 0, opacity: active ? 1 : 0.3 }}>
                    <path d="M4 0L7 3.5H1L4 0Z" fill={active && sortDir === "asc" ? "#141414" : "#9ea8b3"} />
                    <path d="M4 10L1 6.5H7L4 10Z" fill={active && sortDir === "desc" ? "#141414" : "#9ea8b3"} />
                  </svg>
                );
              };

              return (
                <div style={{
                  borderTop: "1px solid rgba(0,0,0,0.04)",
                  padding: isMobile ? "24px 0 28px 20px" : "32px 0 36px 36px",
                }}>
                  {/* Header row */}
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    flexWrap: "wrap", gap: 10,
                    marginBottom: 16, paddingRight: isMobile ? 20 : 36,
                  }}>
                    <span style={{ ...TS.heading }}>Campaigns</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                      {/* Status filter pills */}
                      <div style={{ display: "flex", alignItems: "center", background: "#f4f5f7", borderRadius: 9, padding: 3, gap: 1 }}>
                        {["All", "Active", "Paused", "Ended"].map(s => (
                          <button key={s} onClick={() => setStatusFilter(s)} style={{
                            padding: "4px 10px", borderRadius: 6, border: "none",
                            background: statusFilter === s ? "#ffffff" : "transparent",
                            boxShadow: statusFilter === s ? "0 1px 3px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)" : "none",
                            color: statusFilter === s ? "#141414" : "#a3a3a3",
                            fontSize: 12, fontWeight: statusFilter === s ? 500 : 400,
                            cursor: "pointer", transition: "all 0.12s", whiteSpace: "nowrap",
                          }}>{s}</button>
                        ))}
                      </div>
                      <button style={{
                        padding: "0 14px", background: "#141414", color: "white",
                        border: "none", borderRadius: 7, fontSize: 12, fontWeight: 500, lineHeight: 1,
                        cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
                        whiteSpace: "nowrap", alignSelf: "stretch",
                      }}>
                        + New Campaign
                      </button>
                    </div>
                  </div>

                  <div style={{ overflowX: "auto", paddingRight: isMobile ? 20 : 36 }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", minWidth: isMobile ? 480 : undefined }}>
                      <thead>
                        <tr>
                          {["Name", "Status", "Views", "Clicks", "Spend", "CTR"].map((h, i) => (
                            <th key={h} onClick={() => handleSort(h)} style={{
                              ...LABEL,
                              textAlign: i === 0 ? "left" : "right",
                              padding: "0 14px 12px",
                              paddingLeft: i === 0 ? 0 : 14,
                              borderBottom: "1px solid rgba(0,0,0,0.05)",
                              cursor: "pointer", userSelect: "none",
                              whiteSpace: "nowrap",
                            }}>
                              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: i === 0 ? "flex-start" : "flex-end", gap: 2 }}>
                                {h}<SortIcon col={h} />
                              </span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((c, i) => (
                          <tr key={i}
                            style={{ cursor: "pointer", transition: "background 0.1s", borderBottom: "1px solid rgba(0,0,0,0.035)" }}
                            onMouseEnter={e => e.currentTarget.style.background = "#f8f9fb"}
                            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                          >
                            <td style={{ padding: "12px 14px 12px 0", fontSize: 13, fontWeight: 450, letterSpacing: "-0.005em", lineHeight: 1, color: "#111827" }}>{c.name}</td>
                            <td style={{ padding: "12px 14px", textAlign: "right" }}><Badge status={c.status} /></td>
                            <td className="num" style={{ padding: "12px 14px", fontSize: 13, fontWeight: 400, color: "#8892a4", textAlign: "right" }}>{c.views}</td>
                            <td className="num" style={{ padding: "12px 14px", fontSize: 13, fontWeight: 400, color: "#8892a4", textAlign: "right" }}>{c.clicks}</td>
                            <td className="num" style={{ padding: "12px 14px", fontSize: 13, fontWeight: 400, color: "#e05252", textAlign: "right" }}>{c.spend}</td>
                            <td className="num" style={{ padding: "12px 14px", fontSize: 13, fontWeight: 500, color: "#16a34a", textAlign: "right" }}>{c.ctr}</td>
                          </tr>
                        ))}
                        {rows.length === 0 && (
                          <tr>
                            <td colSpan={6} style={{ padding: "24px 0", textAlign: "center", fontSize: 12.5, color: "#a3a3a3" }}>
                              No campaigns match this filter.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })()}
          </main>
        </div>
      </div>
    </div>
  );
}
