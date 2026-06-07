import React, { useState } from 'react';
import { ShoppingCart, X, Minus, Plus, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import './Cart.css';

export default function Cart({
  cart,
  cartOpen,
  setCartOpen,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart
}) {
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Computations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutSuccess(true);
    // Timeout to clear cart and close drawer
    setTimeout(() => {
      onClearCart();
      setCheckoutSuccess(false);
      setCartOpen(false);
    }, 3500);
  };

  return (
    <div className={`cart-overlay ${cartOpen ? 'open' : ''}`} onClick={() => setCartOpen(false)}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {checkoutSuccess ? (
          /* Checkout Success Animation Screen */
          <div className="cart-empty-state" style={{ padding: '2rem', textAlign: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={64} color="var(--success)" style={{ animation: 'scaleUp 0.4s ease forwards' }} />
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '1.5rem', color: 'var(--text-primary)' }}>
              Order Confirmed!
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '300px', margin: '0.5rem auto 1.5rem auto' }}>
              Thank you for shopping at Zenix Store. Your premium items will be shipped shortly.
            </p>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Closing cart drawer...</span>
          </div>
        ) : (
          /* Normal Cart Operations */
          <>
            {/* Header */}
            <div className="cart-header">
              <h3>
                <ShoppingCart size={22} />
                Shopping Cart
              </h3>
              <button
                className="cart-close-btn"
                onClick={() => setCartOpen(false)}
                aria-label="Close Cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Item List Container */}
            <div className="cart-items-container">
              {cart.length === 0 ? (
                <div className="cart-empty-state">
                  <ShoppingCart size={48} strokeWidth={1.5} />
                  <p>Your shopping cart is empty</p>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setCartOpen(false)}
                    style={{ fontSize: '0.85rem' }}
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="cart-item-img"
                    />
                    <div className="cart-item-details">
                      <h4 className="cart-item-title">{item.title}</h4>
                      <p className="cart-item-price">${item.price.toFixed(2)}</p>
                      
                      <div className="cart-item-controls">
                        {/* Quantity controls */}
                        <div className="cart-qty-selector">
                          <button
                            className="cart-qty-btn"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="cart-qty-val">{item.quantity}</span>
                          <button
                            className="cart-qty-btn"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Delete button */}
                        <button
                          className="cart-item-delete"
                          onClick={() => onRemoveFromCart(item.id)}
                          title="Remove item"
                          aria-label={`Remove ${item.title}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Calculation */}
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="cart-summary-total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <button
                  className="btn btn-primary cart-checkout-btn"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout <ArrowRight size={18} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
