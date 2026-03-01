import React, { useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface NavItem {
  icon: string;
  label: string;
}

// ─── Data ──────────────────────────────────────────────────────────────────────

const NAV_ITEMS: NavItem[] = [
  { icon: "🏠", label: "Home" },
  { icon: "📅", label: "Schedule" },
  { icon: "👥", label: "Projects" },
  { icon: "✅", label: "Projects" },
  { icon: "↕️",  label: "Projects" },
  { icon: "📊", label: "Projects" },
  { icon: "⚙️",  label: "Projects" },
];

// ─── Component ─────────────────────────────────────────────────────────────────

export default function NavPan(): React.ReactElement {
  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <nav className="nav">

      {/* Logo — visual only */}
      <div className="nav-pan__logo">
        <span className="nav-pan__logo-icon">◱</span>
        <span className="nav-pan__logo-text">Coders</span>
      </div>

      {/* Nav links — your original structure, nav-pan__ only for visuals */}
      <ul className="nav-links">
        {NAV_ITEMS.map((item, i) => (
          <li 
            key={i} 
            className={`nav-pan__item${activeIndex === i ? " nav-pan__item--active" : ""}`}
            onClick={() => setActiveIndex(i)}
          >
            <span className="nav-pan__item-icon">{item.icon}</span>
            <span className="nav-pan__item-label">{item.label}</span>
          </li>
        ))}
      </ul>

      {/* User — visual only */}
      <div className="nav-pan__user">
        <div className="nav-pan__avatar" style={{ background: "#c084fc" }} />
        <div className="nav-pan__user-info">
          <span className="nav-pan__user-name">Ann Kowalski</span>
          <span className="nav-pan__user-role">Designer</span>
        </div>
      </div>

    </nav>
  );
}