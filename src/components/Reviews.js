import React from 'react';
import { Star } from 'lucide-react';
import { reviews } from '../data/products';
import './Reviews.css';

export default function Reviews() {
  return (
    <section className="section reviews-section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Real feedback from verified purchasers who rely on Zenix Store for high-quality goods and fast support.
        </p>

        <div className="reviews-grid">
          {reviews.map((rev) => (
            <div key={rev.id} className="review-card">
              <div className="review-quote-mark">&ldquo;</div>
              
              {/* Star Rating */}
              <div className="review-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < rev.rating ? 'currentColor' : 'none'}
                    strokeWidth={2}
                  />
                ))}
              </div>

              {/* Comment text */}
              <p className="review-comment">{rev.comment}</p>

              {/* User Bio */}
              <div className="review-user-profile">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="review-avatar"
                />
                <div className="review-info">
                  <h4>{rev.name}</h4>
                  <span>{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
