import React from "react";

export default function Header(): React.ReactElement {
  return (
    <header className="hdr__wrapper">

      {/* Video call — black pill */}
      <span className="hdr__pill hdr__pill--dark">
        <span className="hdr__pill-icon">📹</span>
        <span className="hdr__pill-label">Video call</span>
      </span>

      {/* Time + Weather pill */}
      <span className="hdr__pill hdr__pill--light">
        <span className="hdr__pill-icon">🕐</span>
        <span className="hdr__pill-label hdr__time">14:20</span>
        <span className="hdr__divider" />
        <span className="hdr__pill-icon">☀️</span>
        <span className="hdr__pill-label">23° Sunny</span>
      </span>

      {/* Search pill */}
      <span className="hdr__pill hdr__pill--light hdr__pill--search">
        <span className="hdr__pill-icon">🔍</span>
        <input
          className="hdr__search-input"
          type="text"
          placeholder="Type searching..."
        />
      </span>

      {/* Icon buttons */}
      <div className="hdr__actions">
        <button className="hdr__icon-btn" aria-label="Notifications">
          🔔
        </button>
        <button className="hdr__icon-btn hdr__icon-btn--badge" aria-label="Messages">
          ✉️
          <span className="hdr__badge">+9</span>
        </button>
      </div>

    </header>
  );
}