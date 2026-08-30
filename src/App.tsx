import { useState, useRef, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════════════════ */
type Screen = "dashboard" | "mentor" | "assessment" | "practice" | "mistake" | "progress";

/* ═══════════════════════════════════════════════════════════════════════════
   DESIGN TOKENS
═══════════════════════════════════════════════════════════════════════════ */
const C = {
  /* Sidebar */
  navy:     "#0B0F2E",
  navyMid:  "#141840",
  navyCard: "#1A1F4A",

  /* Brand */
  brand:     "#5B5FEF",
  brandSoft: "#EEF0FE",
  violet:    "#7C3AED",

  /* Cyan — AI accent */
  cyan:     "#00CFED",
  cyanSoft: "#E0F9FF",

  /* Teal / Mint */
  teal:     "#14B8A6",
  tealSoft: "#CCFBF1",

  /* Semantic */
  emerald:     "#10B981",
  emeraldSoft: "#D1FAE5",
  amber:       "#F59E0B",
  amberSoft:   "#FEF3C7",
  orange:      "#F97316",
  orangeSoft:  "#FFEDD5",
  rose:        "#EF4444",
  roseSoft:    "#FEE2E2",
  purple:      "#A855F7",
  purpleSoft:  "#F3E8FF",

  /* Text */
  ink900: "#0B0F2E",
  ink700: "#1C2047",
  ink500: "#4B5280",
  ink300: "#8890B8",
  ink100: "#C4CAE2",

  /* Surfaces */
  bg:     "#EEF0FF",
  card:   "#FFFFFF",
  surf1:  "#F5F7FF",
  surf2:  "#ECEFFE",
  surf3:  "#E0E4F8",
  border: "#E0E4F8",
} as const;

/* Gradient shorthands */
const G = {
  brand:    `linear-gradient(135deg, ${C.brand} 0%, ${C.violet} 100%)`,
  navPill:  `linear-gradient(135deg, #5B5FEF 0%, #00CFED 100%)`,
  cyan:     `linear-gradient(135deg, ${C.cyan} 0%, ${C.brand} 100%)`,
  teal:     `linear-gradient(135deg, ${C.teal} 0%, ${C.emerald} 100%)`,
  banner:   `linear-gradient(135deg, #00C6E0 0%, #9333EA 100%)`,
  hero:     `linear-gradient(165deg, #0C1240 0%, #12174A 45%, #1A0E3A 100%)`,
  violet:   `linear-gradient(135deg, ${C.violet} 0%, ${C.brand} 100%)`,
  mathBar:  `linear-gradient(90deg, #4F46E5 0%, #06B6D4 100%)`,
  englBar:  `linear-gradient(90deg, #10B981 0%, #14B8A6 100%)`,
  physBar:  `linear-gradient(90deg, #A855F7 0%, #6366F1 100%)`,
  urduBar:  `linear-gradient(90deg, #F97316 0%, #FBBF24 100%)`,
  upgrade:  `linear-gradient(135deg, #7C3AED 0%, #5B5FEF 100%)`,
} as const;

/* ═══════════════════════════════════════════════════════════════════════════
   ICON PRIMITIVES
═══════════════════════════════════════════════════════════════════════════ */
type IP = { size?: number; className?: string };

function Ico({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const Icons = {
  grid:      ({ size = 18 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,
  bot:       ({ size = 18 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a2 2 0 0 1 2 2v1h2a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h2V4a2 2 0 0 1 2-2z"/><circle cx="9" cy="13" r="1" fill="currentColor"/><circle cx="15" cy="13" r="1" fill="currentColor"/><path d="M9 17s1 1 3 1 3-1 3-1"/></svg>,
  clipboard: ({ size = 18 }: IP = {}) => <Ico size={size} d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" />,
  pen:       ({ size = 18 }: IP = {}) => <Ico size={size} d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />,
  search:    ({ size = 18 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  chart:     ({ size = 18 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  send:      ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="currentColor" stroke="none"/></svg>,
  clip:      ({ size = 16 }: IP = {}) => <Ico size={size} d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />,
  sparkle:   ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l2.09 6.26L21 10l-6.91 1.74L12 18l-2.09-6.26L3 10l6.91-1.74L12 2z"/><path d="M19 14l.94 2.82L23 18l-3.06.18L19 21l-.94-2.82L15 18l3.06-.18L19 14z" opacity=".5"/></svg>,
  fire:      ({ size = 16 }: IP = {}) => <Ico size={size} d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />,
  check:     ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  chevron:   ({ size = 14 }: IP = {}) => <Ico size={size} d="m9 18 6-6-6-6" />,
  chevDown:  ({ size = 14 }: IP = {}) => <Ico size={size} d="m6 9 6 6 6-6" />,
  menu:      ({ size = 20 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  x:         ({ size = 18 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  bell:      ({ size = 18 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  trend:     ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  target:    ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>,
  book:      ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  alert:     ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17" strokeWidth="3"/></svg>,
  mic:       ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>,
  arrowRight:({ size = 14 }: IP = {}) => <Ico size={size} d="M5 12h14m-7-7 7 7-7 7" />,
  trophy:    ({ size = 20 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>,
  star:      ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  lock:      ({ size = 16 }: IP = {}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
};

/* ═══════════════════════════════════════════════════════════════════════════
   MINI SPARKLINE
═══════════════════════════════════════════════════════════════════════════ */
function Sparkline({ data, color, width = 80, height = 36 }: {
  data: number[]; color: string; width?: number; height?: number;
}) {
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pad = 4;
  const w = width - pad * 2, h = height - pad * 2;
  const pts = data.map((v, i) => [
    pad + (i / (data.length - 1)) * w,
    pad + h - ((v - min) / range) * h,
  ] as [number, number]);
  const d = pts.reduce((acc, p, i) => {
    if (i === 0) return `M ${p[0]} ${p[1]}`;
    const prev = pts[i - 1];
    const cpx = (prev[0] + p[0]) / 2;
    return `${acc} C ${cpx} ${prev[1]}, ${cpx} ${p[1]}, ${p[0]} ${p[1]}`;
  }, "");
  const fillD = `${d} L ${pts[pts.length-1][0]} ${height} L ${pts[0][0]} ${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillD} fill={`url(#sg-${color.replace('#','')})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ROBOT SVG ILLUSTRATION (for banner card)
═══════════════════════════════════════════════════════════════════════════ */
function RobotIllustration() {
  return (
    <svg viewBox="0 0 90 100" width="90" height="100" className="flex-shrink-0">
      {/* Antenna */}
      <line x1="45" y1="6" x2="45" y2="18" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity=".8"/>
      <circle cx="45" cy="4" r="4" fill="white" opacity=".9"/>
      <circle cx="45" cy="4" r="2" fill="#00CFED"/>
      {/* Head */}
      <rect x="16" y="16" width="58" height="44" rx="14" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
      {/* Screen / face */}
      <rect x="24" y="24" width="42" height="24" rx="8" fill="rgba(0,207,237,0.85)"/>
      {/* Left eye */}
      <circle cx="36" cy="36" r="6" fill="white"/>
      <circle cx="37" cy="35" r="3.5" fill="#0B0F2E"/>
      <circle cx="38.5" cy="33.5" r="1.2" fill="white" opacity=".8"/>
      {/* Right eye */}
      <circle cx="54" cy="36" r="6" fill="white"/>
      <circle cx="55" cy="35" r="3.5" fill="#0B0F2E"/>
      <circle cx="56.5" cy="33.5" r="1.2" fill="white" opacity=".8"/>
      {/* Mouth */}
      <path d="M37 44 Q45 50 53 44" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      {/* Neck */}
      <rect x="38" y="58" width="14" height="6" rx="3" fill="rgba(255,255,255,0.25)"/>
      {/* Body */}
      <rect x="20" y="64" width="50" height="28" rx="10" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
      {/* Chest button */}
      <circle cx="45" cy="78" r="5" fill="rgba(0,207,237,0.7)"/>
      <circle cx="45" cy="78" r="2.5" fill="rgba(255,255,255,0.9)"/>
      {/* Arm L */}
      <rect x="6" y="66" width="13" height="10" rx="5" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
      {/* Arm R */}
      <rect x="71" y="66" width="13" height="10" rx="5" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
      {/* Stars around */}
      <circle cx="8" cy="25" r="1.5" fill="white" opacity=".6"/>
      <circle cx="82" cy="20" r="1" fill="white" opacity=".5"/>
      <circle cx="78" cy="50" r="1.5" fill="white" opacity=".4"/>
      <circle cx="12" cy="55" r="1" fill="white" opacity=".5"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MOON + STARS (for hero card)
═══════════════════════════════════════════════════════════════════════════ */
function MoonIllustration() {
  return (
    <svg viewBox="0 0 120 140" width="120" height="140" className="absolute right-4 top-4 opacity-80 pointer-events-none">
      {/* Stars */}
      {[[20,18],[88,12],[100,40],[15,60],[95,75],[35,90],[80,100]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r={1+Math.random()*1.5} fill="white" opacity={0.4+Math.random()*0.4}/>
      ))}
      <circle cx="95" cy="8" r="2" fill="white" opacity=".7"/>
      <circle cx="10" cy="35" r="1.5" fill="white" opacity=".5"/>
      {/* Crescent moon */}
      <path d="M70 20 C50 20 36 36 36 58 C36 80 50 96 70 96 C54 88 44 74 44 58 C44 42 54 28 70 20Z"
        fill="rgba(255,255,255,0.12)" />
      <path d="M75 18 C52 18 34 36 34 60 C34 84 52 102 75 102 C58 96 46 80 46 60 C46 40 58 24 75 18Z"
        fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
      {/* Inner dark circle creating crescent */}
      <circle cx="82" cy="58" r="36" fill="#12174A"/>
      {/* Glow */}
      <circle cx="57" cy="60" r="22" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED CARD
═══════════════════════════════════════════════════════════════════════════ */
function Card({ children, className = "", style = {} }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) {
  return (
    <div className={`bg-white rounded-2xl shadow-card ${className}`}
      style={{ border: `1px solid ${C.border}`, ...style }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PROGRESS BAR
═══════════════════════════════════════════════════════════════════════════ */
function Bar({ pct, grad }: { pct: number; grad: string }) {
  return (
    <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: C.surf3 }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: grad, transition: "width 1s ease" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DARK SIDEBAR
═══════════════════════════════════════════════════════════════════════════ */
const NAV = [
  { id: "dashboard",  label: "Dashboard",       Icon: Icons.grid      },
  { id: "mentor",     label: "AI Mentor",        Icon: Icons.bot       },
  { id: "assessment", label: "Assessment",       Icon: Icons.clipboard },
  { id: "practice",   label: "Practice",         Icon: Icons.pen       },
  { id: "mistake",    label: "Mistake Analyzer", Icon: Icons.search    },
  { id: "progress",   label: "My Progress",      Icon: Icons.chart     },
] as const;

const STREAK_DATA = [3, 5, 4, 7, 6, 8, 7];

function Sidebar({ active, onChange, mobile, onClose }: {
  active: Screen; onChange: (s: Screen) => void; mobile?: boolean; onClose?: () => void;
}) {
  return (
    <aside className="h-full flex flex-col" style={{ background: C.navy }}>
      {/* Logo */}
      <div className="px-5 pt-6 pb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: G.cyan }}>
            <Icons.sparkle size={15} />
          </div>
          <div>
            <p className="font-display font-bold text-[15px] leading-none text-white">Mentora AI</p>
            <p className="text-[10px] font-mono mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
              Your AI Learning Mentor
            </p>
          </div>
        </div>
        {mobile && (
          <button onClick={onClose} className="p-1 rounded-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
            <Icons.x size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {NAV.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button key={id}
              onClick={() => { onChange(id as Screen); onClose?.(); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium text-left transition-all duration-150"
              style={{
                background: isActive ? G.navPill : "transparent",
                color: isActive ? "#fff" : "rgba(255,255,255,0.5)",
              }}>
              <span className="flex-shrink-0" style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.35)" }}>
                <Icon size={16} />
              </span>
              {label}
            </button>
          );
        })}
      </nav>

      {/* Upgrade to Pro card */}
      <div className="mx-3 mb-3 p-4 rounded-2xl" style={{ background: C.navyCard }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: G.upgrade }}>
            <Icons.star size={13} />
          </div>
          <p className="font-display font-bold text-[13px] text-white">Upgrade to Pro</p>
        </div>
        <p className="text-[11px] mb-3 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
          Unlock advanced AI features and personalized insights.
        </p>
        <button className="w-full py-2 rounded-xl text-[12px] font-bold text-white transition-all hover:opacity-90 active:scale-[.98]"
          style={{ background: G.upgrade }}>
          Upgrade Now
        </button>
      </div>

      {/* Learning Streak card */}
      <div className="mx-3 mb-4 p-4 rounded-2xl overflow-hidden relative" style={{ background: C.navyCard }}>
        <div className="flex items-center justify-between mb-1">
          <p className="text-[12px] font-semibold text-white">Learning Streak</p>
          <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: G.brand }}>
            <Icons.sparkle size={11} />
          </div>
        </div>
        <p className="font-display font-bold text-[32px] text-white leading-none">7</p>
        <p className="text-[11px] mb-3" style={{ color: "rgba(255,255,255,0.4)" }}>days · Keep it up! 🔥</p>
        <Sparkline data={STREAK_DATA} color={C.cyan} width={160} height={36} />
      </div>
    </aside>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DASHBOARD HEADER (search + notifications + profile)
═══════════════════════════════════════════════════════════════════════════ */
function DashboardHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <div className="flex items-center gap-4 px-6 pt-5 pb-4">
      <button onClick={onMenuClick} className="md:hidden p-1.5 rounded-lg" style={{ color: C.ink300 }}>
        <Icons.menu size={20} />
      </button>
      {/* Search */}
      <div className="flex-1 max-w-sm flex items-center gap-2.5 px-4 py-2.5 rounded-xl"
        style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <span style={{ color: C.ink300 }}><Icons.search size={15} /></span>
        <input className="flex-1 text-[13px] outline-none bg-transparent" placeholder="Search anything..."
          style={{ color: C.ink700 }} />
      </div>
      <div className="ml-auto flex items-center gap-3">
        {/* Notification bell */}
        <div className="relative">
          <button className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-white"
            style={{ background: C.card, border: `1px solid ${C.border}`, color: C.ink500 }}>
            <Icons.bell size={16} />
          </button>
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] font-bold"
            style={{ background: C.rose }}>9</span>
        </div>
        {/* User profile */}
        <div className="flex items-center gap-2.5 pl-1">
          <img
            src="https://images.unsplash.com/photo-1618937995753-94fe3bd8375c?w=64&h=64&fit=crop&crop=face&auto=format"
            alt="Ali Hassan"
            className="w-9 h-9 rounded-xl object-cover flex-shrink-0"
            style={{ border: `2px solid ${C.border}` }}
          />
          <div className="hidden sm:block">
            <p className="text-[13px] font-semibold leading-tight font-display" style={{ color: C.ink900 }}>Ali Hassan</p>
            <p className="text-[11px]" style={{ color: C.ink300 }}>Class 10 · Lahore</p>
          </div>
          <span style={{ color: C.ink300 }}><Icons.chevDown size={14} /></span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   GENERIC TOPBAR (non-dashboard screens)
═══════════════════════════════════════════════════════════════════════════ */
const SCREEN_META: Record<Screen, { title: string; sub: string }> = {
  dashboard:  { title: "Dashboard",        sub: "Good evening, Ali" },
  mentor:     { title: "AI Mentor",        sub: "Your personal learning mentor" },
  assessment: { title: "Assessment",       sub: "Let's understand your level" },
  practice:   { title: "Practice",         sub: "Sharpen your skills" },
  mistake:    { title: "Mistake Analyzer", sub: "Learn from every error" },
  progress:   { title: "My Progress",      sub: "Track your growth" },
};

function TopBar({ screen, onMenuClick }: { screen: Screen; onMenuClick: () => void }) {
  const { title, sub } = SCREEN_META[screen];
  return (
    <header className="flex-shrink-0 flex items-center gap-4 px-6 py-4 bg-white"
      style={{ borderBottom: `1px solid ${C.border}` }}>
      <button onClick={onMenuClick} className="md:hidden p-1.5 rounded-lg" style={{ color: C.ink300 }}>
        <Icons.menu size={20} />
      </button>
      <div>
        <h1 className="font-display font-bold text-[17px]" style={{ color: C.ink900 }}>{title}</h1>
        <p className="text-[12px]" style={{ color: C.ink300 }}>{sub}</p>
      </div>
      <div className="ml-auto flex items-center gap-2.5">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold"
          style={{ background: C.navy, border: `1px solid rgba(0,207,237,0.25)` }}>
          <span style={{ color: C.cyan }}><Icons.sparkle size={11} /></span>
          <span style={{ color: C.cyan }}>MENTORA AI</span>
        </div>
        <img src="https://images.unsplash.com/photo-1618937995753-94fe3bd8375c?w=64&h=64&fit=crop&crop=face&auto=format"
          alt="Ali Hassan" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DASHBOARD — LEARNING JOURNEY STRIP
═══════════════════════════════════════════════════════════════════════════ */
const JOURNEY_STEPS = [
  { label: "Assess",   num: 1, done: true  },
  { label: "Teach",    num: 2, done: true  },
  { label: "Practice", num: 3, done: false, active: true },
  { label: "Analyze",  num: 4, done: false },
  { label: "Adapt",    num: 5, done: false },
];

function JourneyStrip() {
  return (
    <div>
      <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.12em] mb-3" style={{ color: C.ink300 }}>
        Your Learning Journey
      </p>
      <div className="flex items-center w-full">
        {JOURNEY_STEPS.map((step, i) => (
          <div key={step.label} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-bold font-mono"
                style={{
                  background: step.done ? G.navPill : step.active ? G.brand : C.surf3,
                  color: step.done || step.active ? "#fff" : C.ink300,
                  boxShadow: step.active ? `0 0 0 4px ${C.brandSoft}` : undefined,
                }}>
                {step.done ? <Icons.check size={14} /> : step.num}
              </div>
              <span className="text-[10px] font-medium whitespace-nowrap"
                style={{ color: step.active ? C.brand : step.done ? C.ink500 : C.ink100 }}>
                {step.label}
              </span>
            </div>
            {i < JOURNEY_STEPS.length - 1 && (
              <div className="flex-1 mx-1 mb-3" style={{
                height: 2, borderRadius: 99,
                background: i < 2 ? `linear-gradient(90deg, ${C.cyan}, ${C.brand})` : C.surf3,
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DASHBOARD SCREEN
═══════════════════════════════════════════════════════════════════════════ */

/* Subject icons */
function SubjectIcon({ subject, color, bg }: { subject: string; color: string; bg: string }) {
  const icons: Record<string, React.ReactNode> = {
    math:    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>,
    english: <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"><path d="M3 4h10M3 8h7M3 12h9"/><text x="2" y="13" fill={color} fontSize="9" fontWeight="700" fontFamily="serif">Aa</text></svg>,
    physics: <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"><circle cx="8" cy="8" r="2.5"/><ellipse cx="8" cy="8" rx="7" ry="3"/><ellipse cx="8" cy="8" rx="7" ry="3" style={{transform:"rotate(60deg)",transformOrigin:"8px 8px"}}/><ellipse cx="8" cy="8" rx="7" ry="3" style={{transform:"rotate(-60deg)",transformOrigin:"8px 8px"}}/></svg>,
    urdu:    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"><path d="M2 3h12M2 7h8M2 11h10"/><rect x="10" y="9" width="4" height="5" rx="1" fill={bg} stroke={color}/></svg>,
  };
  return (
    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: bg }}>
      {icons[subject]}
    </div>
  );
}

/* Activity icon */
function ActivityIcon({ type }: { type: "check" | "chat" | "assessment" }) {
  const cfg = {
    check:      { bg: C.emeraldSoft, color: C.emerald, icon: <Icons.check size={13} /> },
    chat:       { bg: C.purpleSoft,  color: C.purple,  icon: <Icons.bot   size={13} /> },
    assessment: { bg: C.amberSoft,   color: C.amber,   icon: <Icons.clipboard size={13} /> },
  }[type];
  return (
    <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
      style={{ background: cfg.bg, color: cfg.color }}>
      {cfg.icon}
    </div>
  );
}

function DashboardScreen({ onNav }: { onNav: (s: Screen) => void }) {
  const subjects = [
    { key: "math",    name: "Mathematics", sub: "Algebra Basics",   pct: 80, grad: G.mathBar, iconColor: C.brand,  iconBg: C.brandSoft },
    { key: "english", name: "English",     sub: "Grammar",          pct: 65, grad: G.englBar, iconColor: C.teal,   iconBg: C.tealSoft  },
    { key: "physics", name: "Physics",     sub: "Motion",           pct: 45, grad: G.physBar, iconColor: C.purple, iconBg: C.purpleSoft},
    { key: "urdu",    name: "Urdu",        sub: "Literature",       pct: 70, grad: G.urduBar, iconColor: C.orange, iconBg: C.orangeSoft},
  ];

  const activities = [
    { type: "check"      as const, text: "Solved 5 practice questions in Algebra",  time: "2 hours ago"       },
    { type: "chat"       as const, text: "AI Mentor explained Linear Equations",     time: "Today, 4:30 PM"    },
    { type: "assessment" as const, text: "Completed Assessment: Algebra Basics",     time: "Yesterday, 8:15 PM"},
  ];

  const statCards = [
    { val: "48",  label: "Questions Done", sub: "This Week",       color: C.teal,   data: [20,28,22,36,30,42,48] },
    { val: "68%", label: "Accuracy Rate",  sub: "+4% from last wk",color: C.purple, data: [50,55,58,60,62,65,68] },
    { val: "7d",  label: "Learning Streak",sub: "Keep it up!",     color: C.orange, data: [2,4,3,5,6,7,7] },
  ];

  return (
    <div className="space-y-0">
      {/* Greeting */}
      <div className="mb-4">
        <h2 className="font-display text-[26px] font-bold leading-tight"
          style={{ background: G.violet, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          Good evening, Ali 👋
        </h2>
        <p className="text-[13px] mt-0.5" style={{ color: C.ink300 }}>Ready to continue your learning journey?</p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5">

        {/* ── LEFT COLUMN ── */}
        <div className="space-y-4">

          {/* Hero card */}
          <div className="relative overflow-hidden rounded-2xl p-6 min-h-[220px]"
            style={{ background: G.hero }}>
            <MoonIllustration />
            {/* Stars */}
            {[[15,25],[25,15],[40,8],[80,30],[50,20]].map(([x,y],i)=>(
              <div key={i} className="absolute w-1 h-1 rounded-full bg-white opacity-50"
                style={{ left: `${x}%`, top: `${y}%` }} />
            ))}
            {/* Horizon glow */}
            <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
              style={{ background: "linear-gradient(0deg, rgba(91,95,239,0.25) 0%, transparent 100%)" }} />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full" style={{ background: C.emerald, boxShadow: `0 0 6px ${C.emerald}` }} />
                <span className="text-[11px] font-mono font-semibold" style={{ color: C.emerald }}>AI MENTOR • ACTIVE</span>
              </div>
              <h3 className="font-display font-bold text-[22px] text-white leading-snug mb-2">
                Ready to continue your<br/>learning journey?
              </h3>
              <p className="text-[13px] mb-5" style={{ color: "rgba(255,255,255,0.55)" }}>
                1 practice question left to hit today's goal.
              </p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => onNav("mentor")}
                  className="px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white transition-all hover:brightness-110 active:scale-[.97]"
                  style={{ background: G.brand }}>
                  Chat with Mentora AI
                </button>
                <button onClick={() => onNav("practice")}
                  className="px-5 py-2.5 rounded-xl text-[13px] font-semibold transition-all hover:bg-opacity-20 active:scale-[.97]"
                  style={{ background: "rgba(255,255,255,0.10)", color: "white", border: "1.5px solid rgba(255,255,255,0.25)" }}>
                  Continue Practice →
                </button>
              </div>
            </div>
          </div>

          {/* Learning Progress */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-[15px]" style={{ color: C.ink900 }}>Learning Progress</h3>
              <button className="flex items-center gap-1 text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors hover:bg-gray-50"
                style={{ color: C.ink300, border: `1px solid ${C.border}` }}>
                This Week <Icons.chevDown size={13} />
              </button>
            </div>
            <div className="space-y-4">
              {subjects.map(s => (
                <div key={s.key} className="flex items-center gap-3">
                  <SubjectIcon subject={s.key} color={s.iconColor} bg={s.iconBg} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <span className="text-[13px] font-semibold" style={{ color: C.ink700 }}>{s.name}</span>
                        <span className="text-[12px] ml-1.5" style={{ color: C.ink300 }}>— {s.sub}</span>
                      </div>
                      <span className="text-[12px] font-semibold font-mono ml-3" style={{ color: C.ink500 }}>{s.pct}%</span>
                    </div>
                    <Bar pct={s.pct} grad={s.grad} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-5">
            <h3 className="font-display font-bold text-[15px] mb-4" style={{ color: C.ink900 }}>Recent Activity</h3>
            <div className="space-y-3">
              {activities.map((a, i) => (
                <div key={i} className="flex items-center gap-3">
                  <ActivityIcon type={a.type} />
                  <p className="flex-1 text-[13px]" style={{ color: C.ink700 }}>{a.text}</p>
                  <span className="text-[11px] font-mono flex-shrink-0" style={{ color: C.ink100 }}>{a.time}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full py-2.5 text-[13px] font-semibold rounded-xl transition-colors hover:bg-indigo-50"
              style={{ color: C.brand, border: `1px solid ${C.border}` }}>
              View All Activity
            </button>
          </Card>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="space-y-4">

          {/* Mentora AI banner */}
          <div className="relative overflow-hidden rounded-2xl p-5 flex items-center justify-between"
            style={{ background: G.banner, minHeight: 90 }}>
            <div className="relative z-10">
              <p className="font-display font-bold text-[18px] text-white leading-tight">Mentora AI</p>
              <p className="text-[12px] mt-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>Always here to guide you</p>
            </div>
            <div className="absolute right-0 top-0 bottom-0 flex items-center pr-2 pointer-events-none">
              <RobotIllustration />
            </div>
            {/* Decorative orb */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full pointer-events-none"
              style={{ background: "rgba(255,255,255,0.10)" }} />
          </div>

          {/* Learning Journey */}
          <Card className="p-5">
            <JourneyStrip />
          </Card>

          {/* AI Recommendation */}
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background: G.brand }}>
                <Icons.sparkle size={15} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-[14px] mb-1" style={{ color: C.ink900 }}>Your AI Recommendation</p>
                <p className="text-[12px] leading-relaxed" style={{ color: C.ink500 }}>
                  You should practice solving linear equations before moving to the next topic.
                </p>
              </div>
              <button onClick={() => onNav("practice")}
                className="flex-shrink-0 px-3 py-2 rounded-xl text-[12px] font-semibold text-white transition-all hover:brightness-110 active:scale-[.97]"
                style={{ background: G.brand }}>
                Start Practice
              </button>
            </div>
          </Card>

          {/* Stat mini-cards */}
          <div className="grid grid-cols-3 gap-2.5">
            {statCards.map(s => (
              <Card key={s.label} className="p-3">
                <p className="font-display font-bold text-[18px] leading-none mb-0.5"
                  style={{ color: s.color }}>{s.val}</p>
                <p className="text-[10px] font-semibold leading-tight" style={{ color: C.ink700 }}>{s.label}</p>
                <p className="text-[10px] mb-2" style={{ color: C.ink100 }}>{s.sub}</p>
                <Sparkline data={s.data} color={s.color} width={90} height={32} />
              </Card>
            ))}
          </div>

          {/* Today's Goal */}
          <Card className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-display font-bold text-[14px]" style={{ color: C.ink900 }}>Today's Goal</p>
                <p className="text-[12px] mt-0.5" style={{ color: C.ink500 }}>Complete 3 Algebra practice questions</p>
              </div>
              <span className="text-2xl">🏆</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden mb-2" style={{ background: C.surf3 }}>
              <div className="h-full rounded-full" style={{ width: "66%", background: G.brand, transition: "width 1s ease" }} />
            </div>
            <p className="text-[12px] font-semibold text-right" style={{ color: C.ink300 }}>
              <strong style={{ color: C.ink900 }}>2</strong> / 3 completed
            </p>
          </Card>

          {/* Suggested Next Topic */}
          <Card className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{ background: C.tealSoft, color: C.teal }}>
                <Icons.book size={15} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wide mb-0.5" style={{ color: C.ink300 }}>
                  Suggested Next Topic
                </p>
                <p className="font-display font-bold text-[14px]" style={{ color: C.ink900 }}>Inequalities</p>
                <p className="text-[12px]" style={{ color: C.ink300 }}>Based on your performance</p>
              </div>
              <button onClick={() => onNav("practice")}
                className="flex-shrink-0 flex items-center gap-1 text-[12px] font-semibold transition-colors hover:opacity-80"
                style={{ color: C.brand }}>
                Start Learning <Icons.arrowRight size={13} />
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   AI MENTOR SCREEN
═══════════════════════════════════════════════════════════════════════════ */
type ChatMsg = { role: "ai" | "user"; text: string; time: string };

const INIT_CHAT: ChatMsg[] = [
  { role: "ai",   time: "8:42 PM", text: "Hi! I'm your Mentora AI 👋\n\nI'll help you understand Algebra step by step — instead of simply giving you the answer, I'll guide you to discover it yourself.\n\nWhat topic would you like to explore today?" },
  { role: "user", time: "8:43 PM", text: "مجھے equations سمجھ نہیں آ رہیں۔" },
  { role: "ai",   time: "8:43 PM", text: "کوئی بات نہیں! 😊 ہم ساتھ مل کر یہ سیکھیں گے۔\n\nپہلے ہم ایک بہت آسان example سے شروع کرتے ہیں:\n\n  2x + 5 = 15\n\nThink of 'x' as a mystery box 📦 — we need to find what number is hiding inside. Can you guess what it might be?" },
];

const CHIPS = ["Explain more simply", "Give me a hint", "Give me a practice question", "Show me step by step"];
const AI_REPLY = "بہت اچھا! 🎯 Let me walk you through it:\n\nStep 1 — Move the constant:\n  2x + 5 − 5 = 15 − 5\n  2x = 10\n\nStep 2 — Divide both sides by 2:\n  x = 5\n\nNow you try: solve 3x + 2 = 11. Take your time!";

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function ChatBubble({ msg }: { msg: ChatMsg }) {
  const isAI = msg.role === "ai";
  return (
    <div className={`flex gap-3 ${isAI ? "" : "flex-row-reverse"}`} style={{ animation: "fadeUp .35s ease both" }}>
      {isAI ? (
        <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center"
          style={{ background: G.cyan }}>
          <Icons.bot size={14} />
        </div>
      ) : (
        <img src="https://images.unsplash.com/photo-1618937995753-94fe3bd8375c?w=64&h=64&fit=crop&crop=face&auto=format"
          alt="Ali" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
      )}
      <div className={`max-w-[75%] flex flex-col gap-1 ${isAI ? "items-start" : "items-end"}`}>
        <div className="px-4 py-3 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line"
          style={isAI
            ? { background: "#fff", border: `1px solid ${C.border}`, color: C.ink700, boxShadow: "0 1px 6px rgba(91,95,239,.06)" }
            : { background: G.brand, color: "#fff" }}>
          {msg.text}
        </div>
        <span className="text-[10px] font-mono px-1" style={{ color: C.ink100 }}>{msg.time}</span>
      </div>
    </div>
  );
}

function MentorScreen() {
  const [msgs, setMsgs]     = useState<ChatMsg[]>(INIT_CHAT);
  const [input, setInput]   = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef           = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const send = useCallback((text: string) => {
    const t = text.trim(); if (!t) return;
    setMsgs(p => [...p, { role: "user", text: t, time: nowTime() }]);
    setInput(""); setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs(p => [...p, { role: "ai", text: AI_REPLY, time: nowTime() }]);
    }, 1900);
  }, []);

  return (
    <div className="flex flex-col h-full -m-6">
      <div className="flex items-center gap-3 px-5 py-3.5 flex-shrink-0 bg-white" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: G.cyan }}>
          <Icons.bot size={16} />
        </div>
        <div>
          <p className="font-display font-bold text-[14px]" style={{ color: C.ink900 }}>Mentora AI</p>
          <p className="text-[11px]" style={{ color: C.ink300 }}>Your personal learning mentor</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: C.emerald, boxShadow: `0 0 6px ${C.emerald}` }} />
          <span className="text-[11px] font-semibold" style={{ color: C.emerald }}>Online</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4" style={{ background: C.surf1 }}>
        {msgs.map((m, i) => <ChatBubble key={i} msg={m} />)}
        {typing && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: G.cyan }}><Icons.bot size={14} /></div>
            <div className="px-4 py-3.5 rounded-2xl flex gap-2 items-center" style={{ background: "#fff", border: `1px solid ${C.border}` }}>
              {[0,1,2].map(i => <span key={i} className="w-2 h-2 rounded-full" style={{ background: C.ink300, animation: `dotBlink 1.4s ${i*0.16}s ease-in-out infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="px-5 pt-3 pb-2 flex gap-2 flex-wrap flex-shrink-0 bg-white" style={{ borderTop: `1px solid ${C.border}` }}>
        {CHIPS.map(c => (
          <button key={c} onClick={() => send(c)}
            className="text-[11px] font-medium px-3 py-1.5 rounded-xl border transition-all hover:border-indigo-400 hover:text-indigo-500"
            style={{ borderColor: C.border, color: C.ink300, background: C.surf1 }}>{c}</button>
        ))}
      </div>
      <div className="px-4 pb-4 pt-2 flex-shrink-0 bg-white">
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl" style={{ background: C.surf1, border: `1.5px solid ${C.border}` }}>
          <button className="p-1.5 flex-shrink-0" style={{ color: C.ink100 }}><Icons.clip size={15} /></button>
          <button className="p-1.5 flex-shrink-0" style={{ color: C.ink100 }}><Icons.mic size={15} /></button>
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && send(input)}
            placeholder="Ask Mentora AI... (English or اردو)"
            className="flex-1 text-[13px] outline-none bg-transparent" style={{ color: C.ink700 }} />
          <button onClick={() => send(input)} disabled={!input.trim()}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white flex-shrink-0 transition-all hover:brightness-110 disabled:opacity-40"
            style={{ background: G.cyan, color: C.navy }}>
            <Icons.send size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ASSESSMENT SCREEN
═══════════════════════════════════════════════════════════════════════════ */
const QUESTIONS = [
  { q: "Solve: 2x + 5 = 15",                opts: ["x = 4", "x = 5", "x = 6", "x = 10"],       ans: 1 },
  { q: "What is y in: 3y − 9 = 0?",         opts: ["y = 0", "y = 3", "y = 9", "y = −3"],       ans: 1 },
  { q: "Simplify: 4(x + 2)",                opts: ["4x + 2", "4x + 6", "4x + 8", "x + 8"],     ans: 2 },
  { q: "If x + 7 = 12, then x = ?",         opts: ["4", "5", "6", "7"],                          ans: 1 },
  { q: "Which expression is a linear eq.?", opts: ["x² = 9", "2x + 1 = 7", "x³ = 8", "√x = 4"], ans: 1 },
];

const PROFILE_DATA = [
  { label: "Algebra Basics",   pct: 80, color: C.emerald },
  { label: "Variables",        pct: 70, color: C.brand   },
  { label: "Linear Equations", pct: 45, color: C.amber   },
  { label: "Equation Solving", pct: 40, color: C.rose    },
];

function AssessmentScreen() {
  const [idx, setIdx]         = useState(0);
  const [sel, setSel]         = useState<number | null>(null);
  const [confirmed, setConf]  = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone]       = useState(false);

  const q = QUESTIONS[idx];

  const handleNext = () => {
    const next = [...answers, sel!];
    setAnswers(next);
    if (idx < QUESTIONS.length - 1) { setIdx(i => i + 1); setSel(null); setConf(false); }
    else setDone(true);
  };

  if (done) {
    const score = answers.filter((a, i) => a === QUESTIONS[i].ans).length;
    return (
      <div className="max-w-lg mx-auto space-y-5">
        <Card className="p-6 text-center">
          <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: G.cyan }}><Icons.sparkle size={22} /></div>
          <h2 className="font-display font-bold text-[22px]" style={{ color: C.ink900 }}>Assessment Complete!</h2>
          <p className="text-[13px] mt-1 mb-4" style={{ color: C.ink300 }}>Score: <strong style={{ color: C.ink700 }}>{score} / {QUESTIONS.length}</strong></p>
          <div className="relative inline-flex items-center justify-center" style={{ width: 96, height: 96 }}>
            <svg width="96" height="96" style={{ transform: "rotate(-90deg)", position: "absolute" }}>
              <circle cx="48" cy="48" r="40" fill="none" stroke={C.surf3} strokeWidth="8"/>
              <circle cx="48" cy="48" r="40" fill="none" stroke={C.brand} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={251} strokeDashoffset={251 * (1 - score/QUESTIONS.length)}
                style={{ transition: "stroke-dashoffset 1s ease" }}/>
            </svg>
            <p className="font-display font-bold text-[22px] relative z-10" style={{ color: C.ink900 }}>{score}/{QUESTIONS.length}</p>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-display font-bold text-[15px] mb-4" style={{ color: C.ink900 }}>Topic Mastery Profile</h3>
          {PROFILE_DATA.map(p => (
            <div key={p.label} className="mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-medium" style={{ color: C.ink700 }}>{p.label}</span>
                <span className="font-mono text-[11px]" style={{ color: C.ink300 }}>{p.pct}%</span>
              </div>
              <Bar pct={p.pct} grad={`linear-gradient(90deg, ${p.color}, ${p.color}aa)`} />
            </div>
          ))}
        </Card>
        <button onClick={() => { setDone(false); setIdx(0); setSel(null); setConf(false); setAnswers([]); }}
          className="w-full py-3 rounded-xl text-[13px] font-semibold text-white hover:brightness-110 active:scale-[.98] transition-all"
          style={{ background: G.brand }}>
          Retake Assessment
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-widest" style={{ color: C.ink300 }}>
            Question {idx + 1} of {QUESTIONS.length}
          </p>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: C.surf3 }}>
          <div className="h-full rounded-full" style={{ width: `${((idx+1)/QUESTIONS.length)*100}%`, background: G.cyan, transition: "width .5s ease" }}/>
        </div>
      </div>
      <Card className="overflow-hidden">
        <div className="h-0.5" style={{ background: G.navPill }} />
        <div className="p-6 pb-4">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-3" style={{ color: C.cyan }}>📐 Mathematics · Algebra</p>
          <div className="rounded-xl p-4 text-center mb-5" style={{ background: C.surf1, border: `1px solid ${C.border}` }}>
            <p className="font-mono font-semibold text-[20px]" style={{ color: C.ink900 }}>{q.q}</p>
          </div>
          <div className="space-y-2.5">
            {q.opts.map((opt, i) => {
              let st: React.CSSProperties = { borderColor: C.border, background: "#fff", color: C.ink700 };
              let lSt: React.CSSProperties = { background: C.surf2, color: C.ink300 };
              if (sel === i && !confirmed) { st = { borderColor: C.brand, background: C.brandSoft, color: C.brand }; lSt = { background: C.brand, color: "#fff" }; }
              if (confirmed && i === q.ans) { st = { borderColor: C.emerald, background: C.emeraldSoft, color: C.ink700 }; lSt = { background: C.emerald, color: "#fff" }; }
              if (confirmed && sel === i && i !== q.ans) { st = { borderColor: C.rose, background: C.roseSoft, color: C.ink700 }; lSt = { background: C.rose, color: "#fff" }; }
              return (
                <button key={i} onClick={() => !confirmed && setSel(i)} disabled={confirmed}
                  className="w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border text-[13px] font-medium transition-all hover:scale-[1.01] disabled:cursor-default"
                  style={st}>
                  <span className="w-6 h-6 rounded-lg flex-shrink-0 flex items-center justify-center text-[11px] font-bold font-mono" style={lSt}>{String.fromCharCode(65+i)}</span>
                  {opt}
                  {confirmed && i === q.ans && <span className="ml-auto" style={{ color: C.emerald }}><Icons.check size={15}/></span>}
                </button>
              );
            })}
          </div>
        </div>
        {confirmed && (
          <div className="px-6 pb-4">
            <div className="rounded-xl p-3 text-[13px] font-medium" style={{ background: sel===q.ans ? C.emeraldSoft : C.roseSoft, color: sel===q.ans ? C.emerald : C.rose }}>
              {sel === q.ans ? "✓ Correct! Well done." : `✗ The correct answer is ${q.opts[q.ans]}.`}
            </div>
          </div>
        )}
        <div className="px-6 pb-6">
          {!confirmed
            ? <button onClick={() => sel!==null && setConf(true)} disabled={sel===null} className="w-full py-2.5 rounded-xl text-[13px] font-semibold text-white hover:brightness-110 disabled:opacity-40 transition-all" style={{ background: G.brand }}>Confirm Answer</button>
            : <button onClick={handleNext} className="w-full py-2.5 rounded-xl text-[13px] font-semibold text-white hover:brightness-110 transition-all" style={{ background: G.brand }}>{idx < QUESTIONS.length-1 ? "Next Question →" : "See My Results →"}</button>
          }
        </div>
      </Card>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PRACTICE SCREEN
═══════════════════════════════════════════════════════════════════════════ */
function PracticeScreen() {
  const [answer, setAnswer] = useState("");
  const [hint, setHint]     = useState(false);
  const [result, setResult] = useState<"correct"|"wrong"|null>(null);
  const [step, setStep]     = useState(0);
  const STEPS = [
    { label: "Move constant to right side", eq: "2x = 15 − 5" },
    { label: "Simplify right side",         eq: "2x = 10"     },
    { label: "Divide both sides by 2",      eq: "x = 5"       },
  ];
  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="flex gap-2">
        {[{l:"Practice Challenge",c:C.brand,bg:C.brandSoft},{l:"Linear Equations",c:C.cyan,bg:C.cyanSoft},{l:"Medium",c:C.amber,bg:C.amberSoft}].map(t=>(
          <span key={t.l} className="text-[10px] font-mono font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full" style={{ color: t.c, background: t.bg }}>{t.l}</span>
        ))}
      </div>
      <Card className="overflow-hidden">
        <div className="p-8 text-center relative overflow-hidden" style={{ background: G.hero, borderBottom: `1px solid ${C.border}` }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 70% 50%, rgba(0,207,237,0.12), transparent 60%)" }}/>
          <p className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-3 relative z-10" style={{ color: "rgba(255,255,255,0.45)" }}>Solve for x</p>
          <p className="font-mono font-bold text-[36px] text-white relative z-10">2x + 5 = 15</p>
          <p className="text-[12px] mt-2 relative z-10" style={{ color: "rgba(255,255,255,0.4)" }}>Find the value of x that satisfies this equation.</p>
        </div>
        <div className="p-6 space-y-4">
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.border}` }}>
            <div className="px-4 py-3 flex items-center justify-between" style={{ background: C.surf1 }}>
              <p className="text-[12px] font-semibold" style={{ color: C.ink500 }}>Step-by-step guide</p>
              <button onClick={() => setStep(s => s < 3 ? s+1 : 0)} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg hover:bg-white transition-colors" style={{ color: C.cyan }}>
                {step === 0 ? "Show steps" : step < 3 ? "Next step →" : "Reset"}
              </button>
            </div>
            {step > 0 && (
              <div className="px-4 pb-4 space-y-2">
                {STEPS.slice(0,step).map((s,i) => (
                  <div key={i} className="flex items-center gap-3 py-2">
                    <span className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold" style={{ background: G.cyan }}>{i+1}</span>
                    <div><p className="text-[11px]" style={{ color: C.ink300 }}>{s.label}</p><p className="font-mono text-[13px] font-semibold" style={{ color: C.ink700 }}>{s.eq}</p></div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <label className="block text-[12px] font-medium mb-2" style={{ color: C.ink300 }}>Your answer</label>
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl" style={{ background: C.surf1, border: `1.5px solid ${C.border}` }}>
              <span className="font-mono text-[13px]" style={{ color: C.ink300 }}>x =</span>
              <input value={answer} onChange={e => { setAnswer(e.target.value); setResult(null); }} type="number" placeholder="Enter value"
                className="flex-1 font-mono text-[15px] font-semibold outline-none bg-transparent" style={{ color: C.ink900 }}/>
            </div>
          </div>
          {result==="correct" && <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl" style={{ background: C.emeraldSoft }}><span style={{ color: C.emerald }}><Icons.check size={16}/></span><p className="text-[13px] font-semibold" style={{ color: C.emerald }}>Correct! x = 5. Excellent work 🎉</p></div>}
          {result==="wrong"   && <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl" style={{ background: C.roseSoft }}><span style={{ color: C.rose }}><Icons.alert size={16}/></span><p className="text-[13px] font-medium" style={{ color: C.rose }}>Not quite. Check the hint or try a different value.</p></div>}
          {hint && <div className="px-4 py-3 rounded-xl" style={{ background: C.amberSoft }}><p className="text-[12px] font-bold mb-1" style={{ color: C.amber }}>💡 Hint</p><p className="text-[13px]" style={{ color: "#92400E" }}>First subtract 5 from both sides: 2x = 10. Then divide both sides by 2.</p></div>}
          <div className="flex gap-2.5">
            <button onClick={() => setResult(parseFloat(answer)===5 ? "correct" : "wrong")} disabled={!answer}
              className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white hover:brightness-110 disabled:opacity-40 transition-all" style={{ background: G.brand }}>
              Submit Answer
            </button>
            <button onClick={() => setHint(true)} className="px-4 py-2.5 rounded-xl text-[13px] font-semibold border transition-all hover:border-amber-400 hover:text-amber-500"
              style={{ borderColor: C.border, color: C.ink300, background: C.surf1 }}>Get Hint</button>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MISTAKE ANALYZER
═══════════════════════════════════════════════════════════════════════════ */
const ANALYSIS_STEPS = [
  { icon:"📝", label:"Student Answer",       content:"2x + 5 = 15 → 2x = 15 + 5 = 20 → x = 10", mono:true,  scheme:{ bg:C.surf1,       border:C.border,   head:C.ink300,   body:C.ink500  }},
  { icon:"✅", label:"What You Understood",  content:"You correctly identified that the constant (5) needs to be moved to the other side.", mono:false, scheme:{ bg:C.emeraldSoft, border:"#A7F3D0", head:C.emerald, body:"#065F46" }},
  { icon:"⚠️", label:"Where You Went Wrong", content:"You added 5 instead of subtracting. When a term crosses the equals sign, its sign flips: +5 becomes −5.", mono:false, scheme:{ bg:C.roseSoft, border:"#FCA5A5", head:C.rose, body:"#991B1B" }},
  { icon:"🧠", label:"AI Explanation",       content:"An equation is a balance scale ⚖️\n\n2x + 5 − 5 = 15 − 5\n2x = 10\nx = 5", mono:false, scheme:{ bg:C.cyanSoft, border:"#A5F3FC", head:C.cyan,    body:"#0E7490" }},
  { icon:"💡", label:"Hint",                  content:"What happens to the sign of +5 when you move it to the other side?", mono:false, scheme:{ bg:C.amberSoft, border:"#FDE68A", head:C.amber, body:"#92400E" }},
];

function MistakeScreen() {
  const [tryAgain, setTryAgain] = useState(false);
  const [val, setVal]           = useState("");
  const [res, setRes]           = useState<boolean|null>(null);
  return (
    <div className="max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background: G.cyan }}><Icons.search size={16}/></div>
        <div><h2 className="font-display font-bold text-[16px]" style={{ color: C.ink900 }}>AI Mistake Analyzer</h2><p className="text-[12px]" style={{ color: C.ink300 }}>Understanding exactly where you went wrong</p></div>
      </div>
      <Card className="px-5 py-4">
        <p className="text-[11px] font-mono font-semibold uppercase tracking-widest mb-2" style={{ color: C.ink300 }}>Question</p>
        <p className="font-mono font-bold text-[20px]" style={{ color: C.ink900 }}>Solve: 2x + 5 = 15</p>
      </Card>
      {ANALYSIS_STEPS.map((s,i) => (
        <div key={i}>
          <div className="rounded-2xl p-4 border" style={{ background: s.scheme.bg, borderColor: s.scheme.border }}>
            <div className="flex items-center gap-2 mb-2"><span className="text-base">{s.icon}</span><p className="text-[11px] font-mono font-bold uppercase tracking-wider" style={{ color: s.scheme.head }}>{s.label}</p></div>
            <p className={`text-[13px] leading-relaxed whitespace-pre-line ${s.mono ? "font-mono" : ""}`} style={{ color: s.scheme.body }}>{s.content}</p>
          </div>
          {i < ANALYSIS_STEPS.length-1 && (
            <div className="flex justify-center my-1.5">
              <div className="flex flex-col items-center"><div className="w-px h-3" style={{ background: C.ink100 }}/><span style={{ color: C.ink100 }}><Icons.chevron size={12}/></span></div>
            </div>
          )}
        </div>
      ))}
      {tryAgain ? (
        <Card className="p-5 space-y-3">
          <p className="text-[13px] font-semibold" style={{ color: C.ink700 }}>Now solve it yourself:</p>
          <div className="text-center py-3 rounded-xl font-mono font-bold text-[20px]" style={{ background: C.surf1, color: C.ink900 }}>2x + 5 = 15</div>
          <div className="flex gap-2.5">
            <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl" style={{ background: C.surf1, border: `1.5px solid ${C.border}` }}>
              <span className="font-mono text-[13px]" style={{ color: C.ink300 }}>x =</span>
              <input value={val} onChange={e => { setVal(e.target.value); setRes(null); }} type="number" placeholder="your answer"
                className="flex-1 font-mono text-[15px] font-semibold outline-none bg-transparent" style={{ color: C.ink900 }}/>
            </div>
            <button onClick={() => setRes(parseFloat(val)===5)} className="px-4 py-3 rounded-xl text-[13px] font-semibold text-white hover:brightness-110 transition-all" style={{ background: G.brand }}>Check</button>
          </div>
          {res===true  && <div className="px-4 py-3 rounded-xl text-[13px] font-semibold" style={{ background: C.emeraldSoft, color: C.emerald }}>🎉 Perfect! x = 5. You've got it!</div>}
          {res===false && <div className="px-4 py-3 rounded-xl text-[13px] font-medium"  style={{ background: C.roseSoft, color: C.rose }}>Not quite — revisit the AI explanation above.</div>}
        </Card>
      ) : (
        <button onClick={() => setTryAgain(true)} className="w-full py-3 rounded-xl text-[13px] font-semibold text-white hover:brightness-110 active:scale-[.98] transition-all" style={{ background: G.brand }}>Try Again</button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PROGRESS SCREEN
═══════════════════════════════════════════════════════════════════════════ */
const WEEKLY = [{ day:"Mon",mins:25 },{ day:"Tue",mins:40 },{ day:"Wed",mins:55 },{ day:"Thu",mins:30 },{ day:"Fri",mins:45 },{ day:"Sat",mins:20 },{ day:"Sun",mins:35 }];
const TOPICS_FULL = [
  { label:"Algebra Basics",     pct:80, color:C.emerald },
  { label:"Variables & Exprs.", pct:70, color:C.teal    },
  { label:"Linear Equations",   pct:45, color:C.amber   },
  { label:"Equation Solving",   pct:40, color:C.rose    },
  { label:"Word Problems",      pct:35, color:C.rose    },
  { label:"Graphing Lines",     pct:20, color:C.rose    },
];

function StatusBadge({ pct }: { pct: number }) {
  const [l,col,bg] = pct>=75 ? ["Strong",C.emerald,C.emeraldSoft] : pct>=55 ? ["Good",C.brand,C.brandSoft] : pct>=40 ? ["Developing",C.amber,C.amberSoft] : ["Needs Practice",C.rose,C.roseSoft];
  return <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full" style={{ color: col, background: bg }}>{l}</span>;
}

function ProgressScreen() {
  const KPI = [
    { label:"Overall Mastery",  val:"72%",    sub:"Mathematics",      Icon:Icons.target, color:C.brand,  bg:C.brandSoft  },
    { label:"Learning Streak",  val:"7 days", sub:"Best: 14 days",    Icon:Icons.fire,   color:C.amber,  bg:C.amberSoft  },
    { label:"Questions Done",   val:"48",     sub:"This week",        Icon:Icons.book,   color:C.cyan,   bg:C.cyanSoft   },
    { label:"Quiz Accuracy",    val:"68%",    sub:"+4% vs last week", Icon:Icons.trend,  color:C.violet, bg:C.purpleSoft },
  ];
  const max = Math.max(...WEEKLY.map(d=>d.mins));
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI.map((k,i) => (
          <Card key={k.label} className="p-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: k.bg, color: k.color }}><k.Icon size={15}/></div>
            <p className="font-display font-bold text-[24px] leading-none" style={{ color: C.ink900 }}>{k.val}</p>
            <p className="text-[12px] font-medium mt-1" style={{ color: C.ink500 }}>{k.label}</p>
            <p className="text-[11px] mt-0.5" style={{ color: C.ink100 }}>{k.sub}</p>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-bold text-[15px]" style={{ color: C.ink900 }}>Topic Mastery</h3>
          </div>
          <div className="space-y-4">
            {TOPICS_FULL.map(t => (
              <div key={t.label} className="flex items-center gap-4">
                <p className="text-[13px] font-medium flex-shrink-0 w-44" style={{ color: C.ink700 }}>{t.label}</p>
                <div className="flex-1 min-w-0"><Bar pct={t.pct} grad={`linear-gradient(90deg, ${t.color}, ${t.color}99)`}/></div>
                <span className="font-mono text-[11px] w-8 text-right flex-shrink-0" style={{ color: C.ink300 }}>{t.pct}%</span>
                <div className="flex-shrink-0 w-28 flex justify-end"><StatusBadge pct={t.pct}/></div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5 flex flex-col">
          <h3 className="font-display font-bold text-[15px]" style={{ color: C.ink900 }}>Weekly Activity</h3>
          <p className="text-[12px] mb-4 mt-0.5" style={{ color: C.ink300 }}>Minutes studied · this week</p>
          <div className="flex items-end gap-1.5 flex-1">
            {WEEKLY.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full rounded-t-lg" style={{ height: `${(d.mins/max)*88}px`, background: d.day==="Wed" ? G.navPill : C.surf3 }}/>
                <span className="text-[10px] font-mono" style={{ color: d.day==="Wed" ? C.cyan : C.ink300 }}>{d.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 flex justify-between text-[12px]" style={{ borderTop: `1px solid ${C.border}` }}>
            <span style={{ color: C.ink300 }}>Total</span>
            <span className="font-mono font-semibold" style={{ color: C.ink700 }}>250 min</span>
          </div>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4"><span>⚠️</span><h3 className="font-display font-bold text-[14px]" style={{ color: C.ink900 }}>Needs Practice</h3></div>
          <div className="space-y-2">
            {["Linear Equations","Equation Solving","Word Problems","Graphing Lines"].map(t=>(
              <div key={t} className="flex items-center justify-between px-3 py-2.5 rounded-xl" style={{ background: C.roseSoft }}>
                <span className="text-[13px]" style={{ color: C.ink700 }}>{t}</span>
                <span style={{ color: C.ink100 }}><Icons.chevron size={12}/></span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4"><span>💪</span><h3 className="font-display font-bold text-[14px]" style={{ color: C.ink900 }}>You're Strong At</h3></div>
          <div className="space-y-2">
            {["Algebra Basics","Variables & Expressions"].map(t=>(
              <div key={t} className="flex items-center justify-between px-3 py-2.5 rounded-xl" style={{ background: C.emeraldSoft }}>
                <span className="text-[13px]" style={{ color: C.ink700 }}>{t}</span>
                <span style={{ color: C.emerald }}><Icons.check size={14}/></span>
              </div>
            ))}
          </div>
        </Card>
        <div className="rounded-2xl p-5" style={{ background: C.navy, border: `1px solid rgba(0,207,237,0.20)` }}>
          <div className="flex items-center gap-2 mb-3"><span style={{ color: C.cyan }}><Icons.sparkle size={15}/></span><p className="text-[11px] font-mono font-bold uppercase tracking-wider" style={{ color: C.cyan }}>Recommended Next</p></div>
          <p className="font-display font-bold text-[15px] mb-2 text-white">Linear Equations — Chapter 3</p>
          <p className="text-[12px] mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Based on your assessment profile and recent mistake patterns.</p>
          <div className="flex justify-between text-[11px] font-mono font-semibold">
            <span style={{ color: "rgba(255,255,255,0.35)" }}>Est. time</span>
            <span style={{ color: C.cyan }}>~25 minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   APP SHELL
═══════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [mobileOpen, setMobile] = useState(false);
  const isMentor = screen === "mentor";
  const isDash   = screen === "dashboard";

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: C.bg }}>
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-col w-[230px] flex-shrink-0 h-full">
        <Sidebar active={screen} onChange={setScreen} />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 md:hidden" style={{ background: "rgba(8,13,39,0.6)" }}
            onClick={() => setMobile(false)} />
          <div className="fixed left-0 top-0 h-full w-[230px] z-50 md:hidden">
            <Sidebar active={screen} onChange={setScreen} mobile onClose={() => setMobile(false)} />
          </div>
        </>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {isDash ? (
          /* Dashboard has its own inline header */
          <div className="flex-shrink-0 bg-white" style={{ borderBottom: `1px solid ${C.border}` }}>
            <DashboardHeader onMenuClick={() => setMobile(true)} />
          </div>
        ) : (
          <TopBar screen={screen} onMenuClick={() => setMobile(true)} />
        )}

        <main key={screen} className={`flex-1 overflow-y-auto ${isMentor ? "flex flex-col" : ""}`}
          style={{ background: isDash ? C.surf1 : C.bg, animation: "pageEnter .36s ease both" }}>
          {isMentor ? (
            <div className="flex-1 flex flex-col p-6 h-full"><MentorScreen /></div>
          ) : (
            <div className="p-6">
              {screen === "dashboard"  && <DashboardScreen onNav={setScreen} />}
              {screen === "assessment" && <AssessmentScreen />}
              {screen === "practice"   && <PracticeScreen />}
              {screen === "mistake"    && <MistakeScreen />}
              {screen === "progress"   && <ProgressScreen />}
            </div>
          )}
        </main>
      </div>

      <style>{`
        @keyframes pageEnter { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeUp    { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes dotBlink  { 0%,80%,100% { transform:scale(.7); opacity:.4; } 40% { transform:scale(1); opacity:1; } }
        .shadow-card { box-shadow: 0 1px 3px rgba(11,15,46,.05), 0 3px 10px rgba(91,95,239,.06); }
        * { scrollbar-width:thin; scrollbar-color:transparent transparent; }
        *:hover { scrollbar-color:rgba(139,144,179,.3) transparent; }
      `}</style>
    </div>
  );
}
