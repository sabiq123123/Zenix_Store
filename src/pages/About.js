import React from 'react';
import { Award, ShieldCheck, Truck, Heart, Star, ShoppingBag } from 'lucide-react';
import { aboutProducts } from '../data/products';
import Footer from '../components/Footer';
import './About.css';

const valueItems = [
  {
    icon: <Award size={24} />,
    title: 'Curated Quality',
    desc: 'We select only the best products from reputable craftsmen and manufacturers worldwide, ensuring satisfaction.'
  },
  {
    icon: <ShieldCheck size={24} />,
    title: 'Secure Payments',
    desc: 'Shop with full confidence. We employ industry-standard encryption protocols to safeguard transaction details.'
  },
  {
    icon: <Truck size={24} />,
    title: 'Express Logistics',
    desc: 'No endless waiting. Enjoy automated dispatching and rapid tracking notifications straight to your inbox.'
  },
  {
    icon: <Heart size={24} />,
    title: 'Customer First',
    desc: 'Our support squad remains on standby 24/7. Friendly resolutions, straightforward refunds, and real human support.'
  }
];

export default function About({ setActivePage }) {
  return (
    <div className="about-page-wrapper">
      {/* Header Banner */}
      <section className="about-header">
        <div className="container">
          <h2>About Zenix Store</h2>
          <p>Our story, our core principles, and our pursuit of excellence.</p>
        </div>
      </section>

      {/* Story grid */}
      <section className="about-story-section">
        <div className="container about-story-grid">
          {/* Text block */}
          <div className="about-story-content">
            <h3>Pioneering Modern Shopping Experiences</h3>
            <p>
              Incepted in 2024, Zenix Store emerged out of a straightforward realization: online shopping had grown overly complex, crowded with low-grade options and slow response cycles. We set out to build a streamlined gateway to premium-tier lifestyle essentials.
            </p>
            <p>
              Based in DHA Phase II, Karachi — the heart of Pakistan's commercial hub — we serve customers across the country and beyond with curated high-performance tech, designer fashion, smart home essentials, and athletic gear.
            </p>
            <p>
              Whether it involves high-performance wireless audio headsets, designer travel gear, automated smart-lighting systems, or athletic gear, we curate products that deliver outstanding durability, elegance, and utility.
            </p>
          </div>

          {/* Graphic block */}
          <div className="about-story-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
              alt="Zenix Store Team Collaboration"
              className="about-story-img"
            />
          </div>
        </div>
      </section>

      {/* Values highlight section */}
      <section className="about-values-section">
        <div className="container">
          <h2 className="section-title">Our Brand Values</h2>
          <p className="section-subtitle">
            What drives our day-to-day operations and guides our curation standards.
          </p>

          <div className="grid-4">
            {valueItems.map((val, idx) => (
              <div key={idx} className="about-value-card">
                <div className="about-value-icon">{val.icon}</div>
                <h4>{val.title}</h4>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Premium Products Showcase ─────────────────────────── */}
      <section className="about-products-section section">
        <div className="container">
          <h2 className="section-title">Our Signature Products</h2>
          <p className="section-subtitle">
            A glimpse into the premium lineup that defines Zenix Store's commitment to excellence.
          </p>

          <div className="about-products-grid">
            {aboutProducts.map((prod) => (
              <div key={prod.id} className="about-product-card">
                <div className="about-product-img-wrapper">
                  <img src={prod.image} alt={prod.title} className="about-product-img" />
                  <div className="about-product-overlay">
                    <button
                      className="btn btn-primary"
                      onClick={() => setActivePage('products')}
                    >
                      <ShoppingBag size={16} /> Shop Now
                    </button>
                  </div>
                </div>
                <div className="about-product-info">
                  <span className="about-product-tagline">{prod.tagline}</span>
                  <h4 className="about-product-title">{prod.title}</h4>
                  <div className="about-product-footer">
                    <span className="about-product-price">${prod.price.toFixed(2)}</span>
                    <span className="about-product-stars">
                      <Star size={14} fill="currentColor" /> 4.8
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
