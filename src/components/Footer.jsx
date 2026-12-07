import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkedAlt,
  FaPhoneAlt,} from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa6";

function Footer() {
  return (
    
    <footer className="footer-section" id="contact">


      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-about">
          <h2>LUXORA<span>.</span></h2>

          <p>
            Discover exceptional properties and experience
            luxury living with LUXORA. We help you find
            a place that truly feels like home.
          </p>

          <div className="footer-socials">
            <a href="#facebook"><FaFacebookF /></a>
            <a href="#instagram"><FaInstagram /></a>
            <a href="#linkedin"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#blog">Our Blog</a></li>
          </ul>
        </div>

        {/* Our Services */}
        <div className="footer-links">
          <h3>Our Services</h3>

          <ul>
            <li><a href="#residential">Residential Properties</a></li>
            <li><a href="#commercial">Commercial Properties</a></li>
            <li><a href="#property">Property Management</a></li>
            <li><a href="#consulting">Real Estate Consulting</a></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p><FaMapMarkedAlt />Balaghat, Madhya Pradesh, India</p>
          <p><FaEnvelope />info@luxora.com</p>
          <p><FaPhoneAlt />+91 98765 43210</p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2026 LUXORA. All Rights Reserved.</p>

        <div>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer;