import React from 'react';
import { ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import './FeaturedProducts.css';

export default function FeaturedProducts({ onAddToCart, setActivePage }) {
  // Filter for featured products (e.g. top 4)
  const featured = products.filter(product => product.featured).slice(0, 4);

  return (
    <section className="section featured-section">
      <div className="container">
        <div className="featured-header">
          <h2 className="section-title">Featured Collections</h2>
          <p className="section-subtitle">
            Explore our most popular and highly-rated products, curated specifically for premium lifestyles.
          </p>
        </div>

        <div className="grid-4">
          {featured.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        <div className="featured-footer">
          <button
            className="btn btn-primary"
            onClick={() => setActivePage('products')}
          >
            Explore Full Catalog <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
