import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Categories.css';

const homeCategories = [
  {
    id: 'electronics',
    name: 'Electronics',
    count: '3 Products',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'fashion',
    name: 'Fashion',
    count: '3 Products',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'home',
    name: 'Home & Living',
    count: '2 Products',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'fitness',
    name: 'Fitness & Sports',
    count: '2 Products',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600'
  }
];

export default function Categories({ onCategorySelect }) {
  return (
    <section className="section categories-section" style={{ background: 'var(--surface-alt)' }}>
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">
          Find exactly what you need. Dive into our curated sections filled with premium goods.
        </p>

        <div className="categories-container">
          {homeCategories.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => onCategorySelect(cat.id)}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="category-card-img"
              />
              <div className="category-card-overlay">
                <h3 className="category-card-title">{cat.name}</h3>
                <span className="category-card-subtitle">
                  {cat.count} <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
