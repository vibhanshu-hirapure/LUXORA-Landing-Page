import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="logo">
        LUXORA
      </div>

      {/* Hamburger Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation Menu */}
      <div className={`nav-menu ${menuOpen ? "open" : ""}`}>

        <ul className="nav-links">

          <li><a href="#home" onClick={closeMenu}>Home</a></li>

          <li><a href="#about" onClick={closeMenu}>About us</a></li>

          <li><a href="#sell" onClick={closeMenu}>Sell</a></li>

          <li><a href="#blog" onClick={closeMenu}>Blog</a></li>

          <li><a href="#service" onClick={closeMenu}>Service</a></li>

        </ul>

        <a
          href="#contact"
          className="contact-btn"
          onClick={closeMenu}
        >
          Contact Us
        </a>

      </div>

    </nav>
  );
}

export default Navbar;