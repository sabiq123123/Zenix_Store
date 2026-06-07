import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import Reviews from '../components/Reviews';
import Footer from '../components/Footer';

export default function Home({ onAddToCart, setActivePage, onCategorySelect }) {
  return (
    <div className="home-page-wrapper">
      {/* Hero Header Area */}
      <Hero setActivePage={setActivePage} />

      {/* Product Categories grid */}
      <Categories onCategorySelect={onCategorySelect} />

      {/* Top collections display */}
      <FeaturedProducts
        onAddToCart={onAddToCart}
        setActivePage={setActivePage}
      />

      {/* Social reviews deck */}
      <Reviews />

      {/* Page Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
