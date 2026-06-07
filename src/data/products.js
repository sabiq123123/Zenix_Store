// Mock Product Data for Zenix Store

export const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'fashion', name: 'Fashion' },
  { id: 'home', name: 'Home & Living' },
  { id: 'fitness', name: 'Fitness & Sports' }
];

export const products = [
  // ─── ELECTRONICS ───────────────────────────────────────────────────────────
  {
    id: 1,
    title: 'AuraPods Max Wireless',
    category: 'electronics',
    price: 189.99,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    description: 'Experience pure audio bliss. The AuraPods Max offers hybrid active noise cancellation, high-fidelity spatial audio, and an ultra-comfortable mesh canopy design.',
    featured: true,
    features: ['Active Noise Cancellation', '30-Hour Battery Life', 'Spatial Audio support', 'Bluetooth 5.2']
  },
  {
    id: 2,
    title: 'Zenix Watch Pro',
    category: 'electronics',
    price: 249.99,
    rating: 4.9,
    reviews: 86,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    description: 'The ultimate wearable companion. Track your daily workouts, heart rate, blood oxygen levels, and stay connected with a stunning always-on AMOLED display.',
    featured: true,
    features: ['Always-On AMOLED Display', 'GPS & Heart Rate Tracking', '5 ATM Water Resistant', '7-Day Battery Life']
  },
  {
    id: 3,
    title: 'SoundWave Mini Speaker',
    category: 'electronics',
    price: 45.00,
    rating: 4.4,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600',
    description: 'Small size, massive sound. This IPX7 waterproof speaker produces clear highs and deep bass. Perfect for hiking, pool parties, or desk setups.',
    featured: false,
    features: ['10W Immersive Audio Output', 'IPX7 Fully Waterproof', '15 Hours Continuous Playtime', 'TWS Pairing Capability']
  },
  {
    id: 4,
    title: 'ProTab Ultra 12" Tablet',
    category: 'electronics',
    price: 399.99,
    rating: 4.7,
    reviews: 201,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600',
    description: 'A powerhouse in a slim form. The ProTab Ultra features a 120Hz OLED display, octa-core chipset, stylus support, and an all-day 10,000 mAh battery.',
    featured: true,
    features: ['12" 120Hz OLED Display', 'Octa-Core Performance Chip', 'Stylus & Keyboard Compatible', '10,000 mAh Battery']
  },
  {
    id: 5,
    title: 'Nexus 4K Drone',
    category: 'electronics',
    price: 329.99,
    rating: 4.6,
    reviews: 58,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=600',
    description: 'Capture stunning aerial shots in 4K Ultra HD. Obstacle avoidance, 30-min flight time, and 5km transmission range make this drone unbeatable.',
    featured: false,
    features: ['4K Ultra HD Camera', '3-Axis Gimbal Stabilization', '30-Min Flight Endurance', '5km HD Transmission']
  },
  {
    id: 6,
    title: 'MechKey Gaming Keyboard',
    category: 'electronics',
    price: 89.99,
    rating: 4.8,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600',
    description: 'Tactile precision for gamers and creators. Per-key RGB, hot-swappable mechanical switches, and a durable aluminium body make every keystroke count.',
    featured: false,
    features: ['Hot-Swappable Mechanical Switches', 'Per-Key RGB Lighting', 'Aluminium Alloy Chassis', 'USB-C Detachable Cable']
  },
  // ─── FASHION ──────────────────────────────────────────────────────────────
  {
    id: 7,
    title: 'Minimalist Leather Backpack',
    category: 'fashion',
    price: 79.99,
    rating: 4.6,
    reviews: 215,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
    description: 'Perfect blend of style and utility. Crafted with full-grain water-resistant leather, featuring a padded 15.6" laptop compartment and ergonomic straps.',
    featured: true,
    features: ['Genuine Full-Grain Leather', 'Padded 15.6" Laptop Sleeve', 'Water-Resistant Exterior', 'Hidden Security Pocket']
  },
  {
    id: 8,
    title: 'AeroFlex Running Sneakers',
    category: 'fashion',
    price: 119.99,
    rating: 4.5,
    reviews: 142,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
    description: 'Run on clouds. Engineered with breathable mesh, advanced shock-absorption foam midsoles, and high-traction rubber outer soles for unmatched pacing.',
    featured: false,
    features: ['Breathable Engineered Mesh', 'Responsive Foam Cushioning', 'High-Traction Grip Pattern', 'Ultra-Lightweight (240g)']
  },
  {
    id: 9,
    title: 'Retro Classic Sunglasses',
    category: 'fashion',
    price: 29.99,
    rating: 4.3,
    reviews: 54,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600',
    description: 'Unmistakable retro style. Equipped with polarized UV400 lenses to block glare, housed in an impact-resistant light frame.',
    featured: false,
    features: ['UV400 Polarized Protection', 'Scratch-Resistant Lenses', 'Comfortable Nose Pads', 'Unisex Frame Design']
  },
  {
    id: 10,
    title: 'Luxe Merino Wool Jacket',
    category: 'fashion',
    price: 149.99,
    rating: 4.7,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=600',
    description: 'Stay warm and look sharp. This slim-fit merino wool jacket offers natural temperature regulation, moisture wicking, and a tailored silhouette for any occasion.',
    featured: false,
    features: ['100% Merino Wool', 'Slim Tailored Fit', 'Natural Moisture Wicking', 'Machine Washable']
  },
  {
    id: 11,
    title: 'Urban Crossbody Sling Bag',
    category: 'fashion',
    price: 49.99,
    rating: 4.5,
    reviews: 173,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
    description: 'Sleek, compact, and ready for city life. Anti-theft hidden pockets, USB charging port, and TSA-friendly build make it the perfect travel companion.',
    featured: false,
    features: ['Anti-Theft Hidden Zipper', 'Built-in USB Charging Port', 'Water-Resistant Nylon', 'Adjustable Chest Strap']
  },
  // ─── HOME & LIVING ────────────────────────────────────────────────────────
  {
    id: 12,
    title: 'Smart LED Ambience Lamp',
    category: 'home',
    price: 54.99,
    rating: 4.7,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600',
    description: 'Set the perfect mood for any room. With 16 million colors, customizable effects, voice control support (Alexa/Google), and smart wake-up routines.',
    featured: true,
    features: ['16 Million Colors (RGBIC)', 'App & Voice Control Support', 'Music Sync Mode', 'Wake-up Timer']
  },
  {
    id: 13,
    title: 'Aroma Diffuser Premium',
    category: 'home',
    price: 38.50,
    rating: 4.7,
    reviews: 183,
    image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=600',
    description: 'Elevate your workspace ambiance. Ultrasonic misting technology paired with a wood grain base and warm LED breathing lights.',
    featured: false,
    features: ['500ml Reservoir Capacity', 'Whisper-Quiet Misting', 'Auto Shut-Off Safety Switch', '7 Color Cycling LED Lights']
  },
  {
    id: 14,
    title: 'Nordic Ceramic Cookware Set',
    category: 'home',
    price: 129.99,
    rating: 4.8,
    reviews: 264,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=600',
    description: 'Cook in style with this 5-piece premium ceramic non-stick cookware set. PFOA-free coating, oven-safe up to 450°F, and compatible with all hob types.',
    featured: false,
    features: ['PFOA-Free Ceramic Coating', 'Oven-Safe up to 450°F', 'All-Hob Compatible (incl. Induction)', 'Dishwasher Safe']
  },
  {
    id: 15,
    title: 'Velvet Cloud Throw Pillow Set',
    category: 'home',
    price: 34.99,
    rating: 4.4,
    reviews: 391,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600',
    description: 'Transform your living space with sumptuous velvet throw pillows. Set of 2 with removable covers, hypoallergenic filling, and a range of rich palette colors.',
    featured: false,
    features: ['Set of 2 Cushion Covers', 'Hypoallergenic Filling', 'Removable & Washable Cover', '10 Color Variants Available']
  },
  // ─── FITNESS & SPORTS ────────────────────────────────────────────────────
  {
    id: 16,
    title: 'Ergonomic Smart Dumbbells',
    category: 'fitness',
    price: 159.99,
    rating: 4.8,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=600',
    description: 'Upgrade your home gym. Adjust your training load on the fly from 2.5 to 25 lbs with a simple handle dial shift, reducing gym space clutter.',
    featured: false,
    features: ['Dial weight adjustment system', 'Replaces 10 distinct dumbbells', 'Textured metal alloy handle grip', 'Durable safety tray stand']
  },
  {
    id: 17,
    title: 'FlexiBand Resistance Set',
    category: 'fitness',
    price: 24.99,
    rating: 4.6,
    reviews: 310,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
    description: 'Complete full-body workouts anywhere. Five stackable latex resistance bands ranging from 10 to 50 lbs, with padded handles and door anchors.',
    featured: false,
    features: ['5 Heavy-Duty Latex Bands', 'Cushioned Anti-Slip Handles', 'Sturdy Steel Clipping Rings', 'Convenient Carrying Bag Included']
  },
  {
    id: 18,
    title: 'ProFit Yoga & Pilates Mat',
    category: 'fitness',
    price: 44.99,
    rating: 4.7,
    reviews: 528,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
    description: 'Grip, comfort, and durability on every session. This 6mm thick eco-TPE mat offers superior non-slip grip, sweat resistance, and alignment guide markers.',
    featured: false,
    features: ['Eco-Friendly TPE Material', '6mm Cushion Thickness', 'Alignment Guide Markings', 'Carry Strap & Bag Included']
  }
];

export const reviews = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    rating: 5,
    date: 'May 14, 2026',
    comment: 'The Zenix Watch Pro is incredible! The battery easily lasts a week, and tracking my runs has never been so seamless. The display is gorgeous in direct sunlight.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 2,
    name: 'Marcus Chen',
    rating: 5,
    date: 'April 28, 2026',
    comment: 'Outstanding build quality on the leather backpack. Fits my Macbook perfectly and doesn\'t strain my shoulders even when heavily loaded. Highly recommend Zenix Store!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 3,
    name: 'Elena Rostova',
    rating: 4,
    date: 'May 02, 2026',
    comment: 'The AuraPods sound spectacular. Noise cancellation blocks out the office chatter perfectly. Knocked off one star because shipping took an extra day, but product is top-tier.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'
  }
];

export const aboutProducts = [
  {
    id: 1,
    title: 'AuraPods Max Wireless',
    tagline: 'Audio Perfection',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    price: 189.99
  },
  {
    id: 2,
    title: 'Zenix Watch Pro',
    tagline: 'Wearable Intelligence',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    price: 249.99
  },
  {
    id: 4,
    title: 'ProTab Ultra 12" Tablet',
    tagline: 'Power & Portability',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600',
    price: 399.99
  },
  {
    id: 7,
    title: 'Minimalist Leather Backpack',
    tagline: 'Style Meets Function',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600',
    price: 79.99
  }
];
