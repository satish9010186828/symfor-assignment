// FoodieSection.jsx
import React from "react";
import "./index.css";

export default function FoodieSection() {
  return (
    <section className="foodie-section">
      <div className="overlay" />

      {/* Header / Navbar */}
      <header className="header">
        <div className="logo">FoodieLand</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#vendors">Vendors</a>
          <a href="#events">Events</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Section Content */}
      <div className="content-container">
        <div className="text-video-wrapper">
          {/* Left column - text */}
          <div className="text-column">
            <h1 className="headline">
              <span className="highlight">FoodieLand</span> is a renowned outdoor festival
            </h1>

            <p className="description">
              Featuring food, shopping, games, and live entertainment. Celebrating food,
              community, culture, and diversity with over 16+ annual events across America.
            </p>

            <div className="vendors-info">
              <div className="line" />
              <div>
                <h3 className="vendors">200+ Food & Retail</h3>
                <p className="vendors">Vendors</p>
              </div>
            </div>
          </div>

          {/* Right column - YouTube video */}
          <div className="video-column">
            <div className="video-card">
              <div className="video-wrapper">
                <iframe
                  title="FoodieLand Promo"
                  src="https://youtu.be/I9e_uS7YLig" 
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
