import React, { useState } from 'react';
import { ShoppingBag, ShoppingCart, Sun, Moon, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({
  activePage,
  setActivePage,
  cartCount,
  setCartOpen,
  darkMode,
  setDarkMode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('zenix-theme', next ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const handleNavClick = (page) => {
    setActivePage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header glass">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <div className="navbar-logo" onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>
          <ShoppingBag size={28} />
          <h1 className="navbar-logo-text">
            Zenix<span>Store</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li>
              <span
                className={`navbar-link ${activePage === 'home' ? 'active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                Home
              </span>
            </li>
            <li>
              <span
                className={`navbar-link ${activePage === 'products' ? 'active' : ''}`}
                onClick={() => handleNavClick('products')}
              >
                Products
              </span>
            </li>
            <li>
              <span
                className={`navbar-link ${activePage === 'about' ? 'active' : ''}`}
                onClick={() => handleNavClick('about')}
              >
                About Us
              </span>
            </li>
            <li>
              <span
                className={`navbar-link ${activePage === 'contact' ? 'active' : ''}`}
                onClick={() => handleNavClick('contact')}
              >
                Contact
              </span>
            </li>
          </ul>
        </nav>

        {/* Right Actions Area */}
        <div className="navbar-actions">
          {/* Light/Dark Toggle */}
          <button
            className="btn-icon theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart Icon Button */}
          <div className="cart-btn-wrapper">
            <button
              className="btn-icon"
              onClick={() => setCartOpen(true)}
              aria-label="Open Cart"
            >
              <ShoppingCart size={20} />
            </button>
            {cartCount > 0 && (
              <span className="badge cart-badge">{cartCount}</span>
            )}
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            className="btn-icon mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
