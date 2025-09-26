// SocialSection.jsx
import React from "react";
import "./index.css";

const LOCATIONS = [
  "Los Angeles",
  "Bay Area",
  "San Diego",
  "Sacramento",
  "Las Vegas",
  "Phoenix",
  "Texas",
  "Seattle",
];

const SOCIALS = [
  { id: "ig", label: "Follow us @foodielandla", icon: "instagram", bg: "linear-gradient(45deg,#feda75,#d62976)" },
  { id: "fb", label: "Follow us @foodielandla", icon: "facebook", bg: "#3b5998" },
  { id: "tt", label: "Follow us @foodielandnm", icon: "tiktok", bg: "#010101" },
  { id: "tw", label: "Follow us @foodielandnm", icon: "twitter", bg: "#1DA1F2" },
];

function SocialIcon({ name }) {
  // simple inline SVGs for the icons
  switch (name) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="white" strokeWidth="1.6" fill="none" />
          <circle cx="12" cy="12" r="3.4" stroke="white" strokeWidth="1.4" fill="none" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="white" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
          <path d="M18 2h-3a4 4 0 0 0-4 4v2H8v3h3v7h3v-7h2.5l.5-3H14V6a1 1 0 0 1 1-1h3z" fill="white" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
          <path d="M9 9v6a3 3 0 1 0 3-3V6h3" stroke="white" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="6" cy="18" r="3" fill="white" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
          <path d="M23 4.5a9.2 9.2 0 0 1-2.6.7A4.5 4.5 0 0 0 22.3 3a9 9 0 0 1-2.9 1.1A4.5 4.5 0 0 0 12 7.6v.6A12.8 12.8 0 0 1 3 4.8a4.5 4.5 0 0 0 1.4 6A4.4 4.4 0 0 1 2 10v.1a4.5 4.5 0 0 0 3.6 4.4 4.6 4.6 0 0 1-2 .1 4.5 4.5 0 0 0 4.2 3.1 9.1 9.1 0 0 1-5.6 1.9A9.4 9.4 0 0 1 2 21" stroke="white" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    default:
      return null;
  }
}

export default function Section5() {
  return (
    <section className="social-section">
      <h2 className="social-heading">CHECK US OUT ON SOCIAL MEDIA</h2>

      <div className="locations-row" role="tablist" aria-label="locations">
        {LOCATIONS.map((loc, i) => (
          <button
            key={loc}
            className={`location-pill ${i === 0 ? "active" : ""}`}
            type="button"
            aria-pressed={i === 0}
          >
            {loc}
          </button>
        ))}
      </div>

      <div className="social-cards" role="list">
        {SOCIALS.map((s) => (
          <div key={s.id} className="social-card" role="listitem">
            <div className="social-icon" style={{ background: s.bg }}>
              <SocialIcon name={s.icon} />
            </div>
            <div className="social-text">
              <div className="follow-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <footer className="site-footer">
        <div className="footer-left">
          © 2025 <span className="brand">FOODIELAND LLC.</span> All Rights Reserved.
          <span className="sep">|</span>
          <a href="#privacy">Privacy Policy</a>
          <span className="sep">|</span>
          <a href="#terms">Terms of Use</a>
        </div>
        <div className="footer-right" aria-hidden>
          <a className="mini-icon" href="#fb" aria-label="Facebook">
            {/* small fb */}
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M18 2h-3a4 4 0 0 0-4 4v2H8v3h3v7h3v-7h2.5l.5-3H14V6a1 1 0 0 1 1-1h3z" fill="white"/></svg>
          </a>
          <a className="mini-icon" href="#ig" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="18" height="18"><rect x="3" y="3" width="18" height="18" rx="5" stroke="white" strokeWidth="1.6" fill="none"/><circle cx="12" cy="12" r="3.4" stroke="white" strokeWidth="1.4" fill="none"/></svg>
          </a>
          <a className="mini-icon" href="#tt" aria-label="TikTok">
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M9 9v6a3 3 0 1 0 3-3V6h3" stroke="white" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a className="mini-icon" href="#yt" aria-label="YouTube">
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M22 8a2 2 0 0 0-1.9-1.4C18.7 6 12 6 12 6s-6.7 0-8.1.6A2 2 0 0 0 2 8v8a2 2 0 0 0 1.9 1.4C5.3 18 12 18 12 18s6.7 0 8.1-.6A2 2 0 0 0 22 16V8z" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 9l5 3-5 3z" fill="white"/></svg>
          </a>
        </div>
      </footer>
    </section>
  );
}
