import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import './Hero.css';

export default function Hero({ setActivePage }) {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        {/* Left Side: Content */}
        <div className="hero-content">
          <span className="hero-tagline">Next-Gen Essentials</span>
          <h2 className="hero-title">
            Elevate Your Style & <span>Innovation</span>
          </h2>
          <p className="hero-description">
            Discover curated high-end tech, accessories, fashion, and home lifestyle goods designed for modern living. Fast shipping, easy returns, and premium quality.
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => setActivePage('products')}
            >
              Shop Collection <ArrowRight size={18} />
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setActivePage('about')}
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Right Side: Showcase Image */}
        <div className="hero-image-wrapper">
          <div className="hero-circle-bg"></div>
          <img
            src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=600"
            alt="Premium Smartwatch Showcase"
            className="hero-img"
          />
          <div className="hero-badge-float glass">
            <div className="hero-badge-icon">
              <ShieldCheck size={20} />
            </div>
            <div className="hero-badge-info">
              <h4>100% Genuine</h4>
              <p>Certified Quality Products</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
