import React from "react";
import "./TeamPanel.css";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface TeamStat {
  label: string;
  value: string;
  delta: string;
  icon: string;
}

interface Team {
  id: number;
  title: string;
  subtitle: string | null;
  progress: number | null;
  comments: number | null;
  members: number | null;
  avatars: string[];
  bars?: number[];
}

// ─── Sample Data ───────────────────────────────────────────────────────────────

const TEAM_STATS: TeamStat[] = [
  { label: "Total Users", value: "1240", delta: "+124", icon: "👥" },
  { label: "Active Users", value: "562",  delta: "+124", icon: "🧑‍💻" },
  { label: "Dynamics",     value: "25",   delta: "",     icon: "⏱" },
];

const TEAMS: Team[] = [
  {
    id: 1,
    title: "UX UI Design",
    subtitle: "Design and creative",
    progress: 20,
    comments: 5,
    members: 3,
    avatars: ["#c084fc", "#818cf8", "#f472b6"],
  },
  {
    id: 2,
    title: "Marketing",
    subtitle: "Design and creative",
    progress: 70,
    comments: 5,
    members: 3,
    avatars: ["#60a5fa", "#34d399", "#fbbf24"],
  },
  {
    id: 3,
    title: "Development",
    subtitle: null,
    progress: null,
    comments: null,
    members: null,
    avatars: [],
    bars: [60, 80, 45, 90, 55, 75, 40, 85, 65, 50],
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function AvatarStack({ colors }: { colors: string[] }) {
  return (
    <div className="team-panel__avatars">
      {colors.map((bg, i) => (
        <div
          key={i}
          className="team-panel__avatar team-panel__avatar--placeholder"
          style={{ background: bg }}
        />
      ))}
    </div>
  );
}

function ProgressBar({ pct }: { pct: number }) {
  return (
    <div>
      <div className="team-panel__progress-label">
        <span className="team-panel__progress-text">Progress</span>
        <span className="team-panel__progress-pct">{pct}%</span>
      </div>
      <div className="team-panel__progress-track">
        <div
          className="team-panel__progress-fill"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function BarChart({ bars }: { bars: number[] }) {
  const max = Math.max(...bars);
  return (
    <div className="team-panel__bar-chart">
      {bars.map((h, i) => (
        <div
          key={i}
          className="team-panel__bar"
          style={{ height: `${(h / max) * 100}%` }}
        />
      ))}
    </div>
  );
}

function TeamCard({ team }: { team: Team }) {
  const isDev = team.progress === null;

  return (
    <div className="team-panel__card">
      <div>
        <p className="team-panel__card-title">{team.title}</p>
        {team.subtitle && (
          <p className="team-panel__card-subtitle">{team.subtitle}</p>
        )}
      </div>

      {!isDev && <AvatarStack colors={team.avatars} />}

      {!isDev && team.progress !== null && <ProgressBar pct={team.progress} />}

      {isDev && team.bars && <BarChart bars={team.bars} />}

      {!isDev && (
        <div className="team-panel__card-footer">
          <span className="team-panel__meta-item">
            <span className="team-panel__meta-icon">💬</span>
            {team.comments}
          </span>
          <span className="team-panel__meta-item">
            <span className="team-panel__meta-icon">👤</span>
            {team.members}
          </span>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function TeamPanel(): React.ReactElement {
  return (
    <div className="team-panel__wrapper">
      {/* Header */}
      <div className="team-panel__header">
        <h2 className="team-panel__title">Team</h2>
        <span className="team-panel__badge">+6</span>
        <button className="team-panel__add-btn" aria-label="Add member">
          +
        </button>

        <div className="team-panel__stats">
          {TEAM_STATS.map((s) => (
            <div className="team-panel__stat" key={s.label}>
              <div className="team-panel__stat-icon">{s.icon}</div>
              <div className="team-panel__stat-info">
                <span className="team-panel__stat-label">{s.label}</span>
                <span>
                  <span className="team-panel__stat-value">{s.value}</span>
                  {s.delta && (
                    <span className="team-panel__stat-delta">{s.delta}</span>
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dark grid */}
      <div className="team-panel__grid">
        {TEAMS.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </div>
  );
}
