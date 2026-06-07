import React from 'react';
import { Star, Plus } from 'lucide-react';
import './ProductCard.css';

export default function ProductCard({ product, onAddToCart }) {
  const { title, price, rating, reviews, image, category, description } = product;

  // Render Star Ratings
  const renderStars = (ratingValue) => {
    const stars = [];
    const floorRating = Math.floor(ratingValue);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          fill={i <= floorRating ? 'currentColor' : 'none'}
          strokeWidth={2}
        />
      );
    }
    return stars;
  };

  return (
    <article className="product-card">
      {/* Category Badge overlay */}
      <div className="product-card-badge">{category}</div>

      {/* Image frame */}
      <div className="product-card-image-wrapper">
        <img
          src={image}
          alt={title}
          className="product-card-img"
          loading="lazy"
        />
      </div>

      {/* Card Info details */}
      <div className="product-card-content">
        <div className="product-card-rating">
          {renderStars(rating)}
          <span className="product-card-reviews">({reviews} reviews)</span>
        </div>
        
        <h3 className="product-card-title">{title}</h3>
        
        <p className="product-card-description">{description}</p>
        
        <div className="product-card-footer">
          <div className="product-card-price">
            <span>$</span>{price.toFixed(2)}
          </div>
          <button
            className="product-add-btn"
            onClick={() => onAddToCart(product)}
            title="Add to Cart"
            aria-label={`Add ${title} to Cart`}
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
