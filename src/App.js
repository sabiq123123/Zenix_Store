import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './components/Cart';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  // Theme state initialization
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('zenix-theme');
    return savedTheme === 'dark';
  });

  // Routing state
  const [activePage, setActivePage] = useState('home');
  // Catalog category sync state
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Shopping cart state
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('zenix-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);

  // Sync theme with HTML attribute
  useEffect(() => {
    const currentTheme = darkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [darkMode]);

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem('zenix-cart', JSON.stringify(cart));
  }, [cart]);

  // Add Item to Cart
  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    // Open drawer for immediate checkout/cart response
    setCartOpen(true);
  };

  // Adjust item quantity inside cart drawer
  const handleUpdateQuantity = (productId, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: nextQty } : item
      )
    );
  };

  // Remove single item from cart list
  const handleRemoveFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Clear cart contents entirely
  const handleClearCart = () => {
    setCart([]);
  };

  // Handle Category selection from Home page
  const handleCategorySelect = (categoryKey) => {
    setSelectedCategory(categoryKey);
    setActivePage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compute total items in cart
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Router layout render switch
  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return (
          <Home
            onAddToCart={handleAddToCart}
            setActivePage={setActivePage}
            onCategorySelect={handleCategorySelect}
          />
        );
      case 'products':
        return (
          <Products
            onAddToCart={handleAddToCart}
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
            setActivePage={setActivePage}
          />
        );
      case 'about':
        return <About setActivePage={setActivePage} />;
      case 'contact':
        return <Contact setActivePage={setActivePage} />;
      default:
        return (
          <Home
            onAddToCart={handleAddToCart}
            setActivePage={setActivePage}
            onCategorySelect={handleCategorySelect}
          />
        );
    }
  };

  return (
    <div className="app-layout-wrapper">
      {/* Live Animated Background Canvas */}
      <LiveBackground darkMode={darkMode} />

      {/* Shared Header Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        cartCount={cartCount}
        setCartOpen={setCartOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Pages Switch */}
      <main>{renderActivePage()}</main>

      {/* Shared Sliding Drawer Cart */}
      <Cart
        cart={cart}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {/* WhatsApp Floating Action Button */}
      <WhatsAppButton />
    </div>
  );
}

/* ── Live Animated Background ── */
function LiveBackground({ darkMode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particle configuration
    const PARTICLE_COUNT = 55;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2.5 + 0.8,
      dx: (Math.random() - 0.5) * 0.45,
      dy: (Math.random() - 0.5) * 0.45,
      opacity: Math.random() * 0.5 + 0.2
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDark = darkMode;
      const particleColor = isDark ? '130, 120, 255' : '79, 70, 229';
      const lineColor = isDark ? '99, 102, 241' : '99, 102, 241';

      // Draw connecting lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.12;
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${p.opacity})`;
        ctx.fill();

        // Move
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [darkMode]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none'
      }}
    />
  );
}
