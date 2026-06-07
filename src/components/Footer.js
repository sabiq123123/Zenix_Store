import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

export default function Footer({ setActivePage }) {
  const handleNavClick = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Description */}
          <div className="footer-col-brand">
            <h3>Zenix<span>Store</span></h3>
            <p className="footer-description">
              Your premier destination for high-fidelity audio, designer wear, smart appliances, and premium sports equipment. Built for life.
            </p>
            <div className="footer-socials">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <span className="footer-link" onClick={() => handleNavClick('home')}>
                  Home
                </span>
              </li>
              <li>
                <span className="footer-link" onClick={() => handleNavClick('products')}>
                  All Products
                </span>
              </li>
              <li>
                <span className="footer-link" onClick={() => handleNavClick('about')}>
                  About Us
                </span>
              </li>
              <li>
                <span className="footer-link" onClick={() => handleNavClick('contact')}>
                  Contact Form
                </span>
              </li>
            </ul>
          </div>

          {/* Categories Quick Nav */}
          <div className="footer-col">
            <h4>Categories</h4>
            <ul className="footer-links">
              <li>
                <span className="footer-link" onClick={() => handleNavClick('products')}>
                  Electronics
                </span>
              </li>
              <li>
                <span className="footer-link" onClick={() => handleNavClick('products')}>
                  Fashion & Wear
                </span>
              </li>
              <li>
                <span className="footer-link" onClick={() => handleNavClick('products')}>
                  Home Decor
                </span>
              </li>
              <li>
                <span className="footer-link" onClick={() => handleNavClick('products')}>
                  Gym Equipment
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={18} />
                <span>D.H.A Phase II Extension, Phase 2 Commercial Area, Defence Housing Authority, Karachi, 75500, Pakistan</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={18} />
                <a href="https://wa.me/923404873004" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>03404873004</a>
              </li>
              <li className="footer-contact-item">
                <Mail size={18} />
                <span>support@zenixstore.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Zenix Store. All rights reserved. Designed for premium experiences.
          </p>
          <div className="footer-bottom-links">
            <a href="#privacy" className="footer-bottom-link">Privacy Policy</a>
            <a href="#terms" className="footer-bottom-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
