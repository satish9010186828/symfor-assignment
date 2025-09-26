// EventsSection.jsx
import React from "react";
import "./index.css";

const LOCATIONS = [
  { name: "Austin", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60" },
  { name: "Dallas", img: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=800&q=60" },
  { name: "Fort Worth", img: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=60" },
  { name: "Houston", img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=800&q=60" },
  { name: "Los Angeles", img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=800&q=60" },
  { name: "Las Vegas", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=60" },
  { name: "Portland", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=60" },
  { name: "Phoenix", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=60" },
  { name: "San Diego", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60" },
  { name: "San Francisco", img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=60" },
  { name: "San Jose", img: "https://images.unsplash.com/photo-1524492412937-4961f7f1b2f4?auto=format&fit=crop&w=800&q=60" },
  { name: "Sacramento", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=60" },
  { name: "San Antonio", img: "https://images.unsplash.com/photo-1504595403659-9088ce801e29?auto=format&fit=crop&w=800&q=60" },
  { name: "Seattle", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60" },
];

function CityTile({ name }) {
  // simple inline SVG icon (food / city combo)
  return (
    <button className="city-tile" type="button">
      <svg className="city-icon" viewBox="0 0 24 24" width="48" height="48" aria-hidden>
        <path d="M4 7h4v9H4zM9 4h3v12H9zM14 9h3v7h-3zM19 6h1v10h-1z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="7.5" cy="18" r="0.8" fill="currentColor" />
      </svg>
      <div className="city-name">{name.toUpperCase()}</div>
    </button>
  );
}

function FeaturedEventCard({ name = "PHOENIX", location = "Phoenix Raceway", date = "October 10–12, 2025", img }) {
  return (
    <div className="featured-wrap">
      <div className="featured-card">
        <div className="featured-image">
          <img src={img} alt={`${name} event`} />
        </div>
        <div className="featured-info">
          <h3 className="featured-title">{name}</h3>
          <p className="featured-location">{location}</p>
          <hr className="featured-divider" />
          <p className="featured-date">{date}</p>
        </div>
      </div>
    </div>
  );
}

export default function EventsSection() {
  return (
    <section className="events-section">
         <FeaturedEventCard
        img="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
      />
      <h2 className="section-heading">Event Locations</h2>

      <div className="cities-grid" aria-label="event locations">
        {LOCATIONS.map((loc) => (
          <CityTile key={loc.name} name={loc.name} />
        ))}
      </div>

      {/* centered featured event card — uses a foodie image */}
     
    </section>
  );
}
