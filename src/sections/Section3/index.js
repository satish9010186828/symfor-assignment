// SectionThree.jsx
import React from "react";
import "./index.css";

export default function Section3() {
  return (
    <section className="section-three">
      <h2 className="section-three-heading">WHAT TO EXPECT</h2>

      <div className="section-three-inner">
        {/* Row 1: Image left, text right */}
        <div className="expect-row">
          <div className="expect-image">
            <img
              src="https://foodielandnm.com/wp-content/uploads/2022/12/img2-1.jpg"
              alt="FoodieLand crowd and vendor row"
            />
            <div className="expect-icon" aria-hidden>
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7h18M7 7v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7" />
                <path d="M8 3v4M16 3v4" />
              </svg>
            </div>
          </div>

          <div className="expect-text">
            <h3 className="expect-title">Food</h3>
            <p className="expect-body">
              At FoodieLand, we believe that food brings people together, so we’ve created a space to connect communities with an unforgettable food experience.
              Festival attendees will discover an abundance of one of a kind and exciting foods with a creative modern twist.
            </p>
          </div>
        </div>

        {/* Row 2: Text left, image right */}
        <div className="expect-row reverse">
          <div className="expect-text">
            <h3 className="expect-title">Shopping</h3>
            <p className="expect-body">
              Small businesses are at the heart of our event. FoodieLand’s boutique vendors craft exceptional products and one-of-a-kind,
              artisanal goods. Shopping at FoodieLand means showing your support for our neighborhood businesses and helping communities thrive.
            </p>
          </div>

          <div className="expect-image">
            <img
              src="https://foodielandnm.com/wp-content/uploads/2022/12/img3-1.jpg"
              alt="FoodieLand market aerial"
            />
            <div className="expect-icon" aria-hidden>
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v6M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
                <path d="M8 12h8M8 16h8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
