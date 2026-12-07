import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        LUXORA
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About us</a></li>
        <li><a href="#sell">Sell</a></li>
        <li><a href="#blog">Blog</a></li>
        <li><a href="#service">Service</a></li>
      </ul>

      <a href="#contact" className="contact-btn">

        Contact Us
      </a>

    </nav>
  );
}

export default Navbar;