// SectionFour.jsx
import React from "react";
import "./index.css";

export default function Section4() {
  return (
    <section className="section-four">
      <div className="section-four-inner">
        {/* Row 1: Games */}
        <div className="feature-row">
          <div className="feature-image">
            <img
              src="https://foodielandnm.com/wp-content/uploads/2022/12/img5.jpg"
              alt="FoodieLand Games"
            />
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="28"
                height="28"
                stroke="white"
                fill="none"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 19h18v-2l-9-7-9 7v2zM9 19V8l3-2 3 2v11" />
              </svg>
            </div>
            <h3 className="feature-title">Games</h3>
            <p className="feature-body">
              There’s no shortage of family-friendly games and activities at FoodieLand.
              Have a go at a rousing carnival game, take part in a food-eating competition,
              or try out an interactive game or attraction. Play and compete with others
              for an assortment of prizes.
            </p>
          </div>
        </div>

        {/* Row 2: Live Entertainment */}
        <div className="feature-row reverse">
          <div className="feature-image">
            <img
              src="https://foodielandnm.com/wp-content/uploads/2022/12/img5.jpg"
              alt="Live Entertainment"
            />
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="28"
                height="28"
                stroke="white"
                fill="none"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>
            <h3 className="feature-title">Live Entertainment</h3>
            <p className="feature-body">
              Get ready to experience an incredible line up of music, performances,
              and entertainment for the whole family. Bring your food and settle in
              at our seating area by the stage. Our two grand stages host a variety
              of productions, including live music from local artists and DJs, and more.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
