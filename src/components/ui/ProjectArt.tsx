import type { ProjectKind } from "@/types/project";

interface ProjectArtProps {
  kind: ProjectKind;
}

const FILLED_CALENDAR_CELLS = new Set([
  0, 1, 2, 3, 7, 8, 9, 10, 14, 15, 16, 21, 22, 23, 24, 28, 29, 30, 31, 32,
]);
const DASHBOARD_BARS = [22, 38, 28, 64, 48, 76, 52];
const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

function CalendarArt() {
  return (
    <svg viewBox="0 0 280 180" width="100%" height="100%">
      <text x="14" y="22" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="1">
        VIBECALENDAR · NOV
      </text>
      <text x="266" y="22" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" textAnchor="end">
        17 / 30
      </text>
      <g transform="translate(14, 36)">
        {Array.from({ length: 35 }, (_, i) => {
          const x = (i % 7) * 36;
          const y = Math.floor(i / 7) * 26;
          const on = FILLED_CALENDAR_CELLS.has(i);
          return (
            <rect
              key={i}
              x={x} y={y}
              width="30" height="20" rx="4"
              fill={on ? "var(--accent)" : "rgba(255,255,255,0.04)"}
              stroke="rgba(255,255,255,0.08)"
            />
          );
        })}
      </g>
    </svg>
  );
}

function ChatArt() {
  return (
    <svg viewBox="0 0 280 180" width="100%" height="100%">
      <text x="14" y="22" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="1">
        HOTELIQ · QUERY
      </text>
      <g transform="translate(14, 36)">
        <rect width="180" height="22" rx="6" fill="rgba(255,255,255,0.05)" />
        <text x="10" y="15" fill="var(--text-primary)" fontFamily="var(--font-mono)" fontSize="9">
          family hotels in barcelona
        </text>
        <rect y="32" width="252" height="40" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" />
        <text x="10" y="50" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="8">
          name        rooms  family  metro
        </text>
        <text x="10" y="64" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="8">
          hotel arts   483    ✓       0.4km
        </text>
        <rect y="80" width="252" height="14" rx="3" fill="rgba(255,255,255,0.03)" />
        <rect y="80" width={160} height="14" rx="3" fill="var(--accent)" opacity="0.4" />
        <rect y="100" width="252" height="14" rx="3" fill="rgba(255,255,255,0.03)" />
        <rect y="100" width={120} height="14" rx="3" fill="var(--accent)" opacity="0.25" />
      </g>
    </svg>
  );
}

function DashboardArt() {
  return (
    <svg viewBox="0 0 280 180" width="100%" height="100%">
      <text x="14" y="22" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="1">
        SIGNAL · WEEK 21
      </text>
      <text x="14" y="44" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="22">
        42
        <tspan fontSize="11" fill="var(--text-secondary)">h focused</tspan>
      </text>
      <g transform="translate(14, 80)">
        {DASHBOARD_BARS.map((b, i) => (
          <g key={i}>
            <rect x={i * 36} y={80 - b} width="22" height={b} rx="3" fill="var(--accent)" opacity={0.55 + i * 0.05} />
            <text x={i * 36 + 11} y={94} fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="7" textAnchor="middle">
              {DAY_LABELS[i]}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function ProjectArt({ kind }: ProjectArtProps) {
  switch (kind) {
    case "calendar": return <CalendarArt />;
    case "chat":     return <ChatArt />;
    case "dashboard":return <DashboardArt />;
    default:         return null;
  }
}
