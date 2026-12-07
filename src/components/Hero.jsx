import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Left Content */}
      <div className="hero-content">

        <h1>
          FIND YOUR PERFECT HOME
          <br />
          WITH CONFIDENCE
        </h1>

        <p>
          Your dream home is just a few clicks away.
          Trusted agents, real photos, and complete
          details — no surprises.
        </p>

        {/* <button className="explore-btn">
          Explore Properties <span>↗</span>
        </button> */}

      </div>

      {/* Right Search Form */}
      <div className="search-box">

        <h2>Find the best place</h2>

        <div className="input-group">
          <label>Property Type</label>

          <select>
            <option value="">Select a Type</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Commercial</option>
          </select>
        </div>

        <div className="input-group">
          <label>Location</label>

          <select>
            <option value="">Select Location</option>
            <option>Indore</option>
            <option>Bhopal</option>
            <option>Delhi</option>
            <option>Mumbai</option>
          </select>
        </div>

        <div className="input-group">
          <label>Price</label>

          <select>
            <option value="">Select Price</option>
            <option>Below ₹20 Lakh</option>
            <option>₹20 - ₹50 Lakh</option>
            <option>₹50 Lakh - ₹1 Crore</option>
            <option>Above ₹1 Crore</option>
          </select>
        </div>

        <button className="search-btn">
          Search
        </button>

      </div>

    </section>
  );
}

export default Hero;