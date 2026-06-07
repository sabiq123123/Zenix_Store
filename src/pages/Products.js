import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Inbox, RefreshCw } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import './Products.js.css';

export default function Products({ onAddToCart, selectedCategory, onCategorySelect, setActivePage }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Filter and Sort Logic (useMemo for optimal performance)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Category Filter
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(item => item.category === selectedCategory);
    }

    // 2. Search Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(item => 
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    }

    // 3. Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    onCategorySelect('all');
    setSortBy('default');
  };

  return (
    <div className="products-page-wrapper">
      {/* Page Header */}
      <section className="products-page-banner">
        <div className="container">
          <h2>Product Catalog</h2>
          <p>Browse through our collection of premium, state-of-the-art items.</p>
        </div>
      </section>

      {/* Sticky Filter & Search Bar */}
      <section className="filter-bar-section">
        <div className="container filter-bar-container">
          <div className="filter-top-row">
            {/* Search Input */}
            <div className="search-wrapper">
              <Search className="search-icon-float" size={18} />
              <input
                type="text"
                className="search-input"
                placeholder="Search products by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Sort Select */}
            <div className="sort-select-wrapper">
              <SlidersHorizontal size={16} />
              <label htmlFor="sort-select">Sort By</label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="category-pills-row">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`category-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategorySelect(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Catalog Display Grid */}
      <section className="catalog-section">
        <div className="container">
          {filteredProducts.length === 0 ? (
            /* Empty state when no matches */
            <div className="no-results-card">
              <Inbox size={48} strokeWidth={1.5} />
              <h3>No products found</h3>
              <p>We couldn't find any items matching your current filters or search query.</p>
              <button
                className="btn btn-primary"
                onClick={handleResetFilters}
              >
                <RefreshCw size={16} /> Reset Filters
              </button>
            </div>
          ) : (
            /* Catalog Grid list */
            <div className="grid-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
