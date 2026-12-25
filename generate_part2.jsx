import fs from 'fs';
import path from 'path';

const ROOT = 'd:/north-vibe';

function writeFile(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trimStart(), 'utf8');
  console.log(`Created: ${relPath}`);
}

// 1. Types
writeFile('src/types/index.js', `/**
 * @typedef {Object} Garment
 * @property {string} id
 * @property {string} name
 * @property {string} category
 * @property {number} price
 * @property {string} currency
 * @property {string} description
 * @property {string[]} images
 * @property {string[]} sizes
 * @property {string[]} colors
 * @property {number} stock
 * @property {boolean} isDrop
 * @property {string} printId
 * @property {string[]} details
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id
 * @property {string} garmentId
 * @property {string} name
 * @property {number} price
 * @property {string} size
 * @property {string} color
 * @property {string} image
 * @property {number} quantity
 */

/**
 * @typedef {Object} DropRelease
 * @property {string} id
 * @property {string} title
 * @property {string} releaseDate
 * @property {string} status - 'upcoming' | 'live' | 'archived'
 * @property {string} description
 * @property {Garment[]} items
 */

export const ItemCategories = ['Outerwear', 'Bottoms', 'Tops', 'Accessories'];
`);

// 2. Styles
writeFile('src/styles/globals.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-primary: #0a0a0c;
  --bg-secondary: #121217;
  --bg-elevated: #1a1a22;
  --fg-primary: #f4f4f7;
  --fg-muted: #8e8e9f;
  --accent-cyan: #00e5ff;
  --accent-crimson: #ff2a5f;
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-highlight: rgba(0, 229, 255, 0.3);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  background-color: var(--bg-primary);
  color: var(--fg-primary);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  overflow-x: hidden;
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: var(--bg-primary);
}

::-webkit-scrollbar-thumb {
  background: #2a2a35;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--accent-cyan);
}

/* Keyframe Animations */
@keyframes marquee {
  0% { transform: translateX(0%); }
  100% { transform: translateX(-50%); }
}

.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 25s linear infinite;
}

.animate-marquee:hover {
  animation-play-state: paused;
}

/* Glassmorphism Classes */
.glass-panel {
  background: rgba(18, 18, 23, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
}

.glow-cyan {
  box-shadow: 0 0 25px rgba(0, 229, 255, 0.15);
}
`);

// 3. Constants
writeFile('src/constants/site.js', `export const SITE_CONFIG = {
  name: 'NORTH VIBE',
  shortName: 'NV',
  tagline: 'Architectural Streetwear & Cybernetic Utility',
  description: 'Limited edition high-density technical garments engineered for modern urban environments.',
  url: 'https://north-vibe.com',
  navigation: [
    { label: 'RACK', href: '#rack' },
    { label: 'DROP 04', href: '#drop' },
    { label: 'COLLECTION', href: '#shop' },
    { label: 'LOOKBOOK', href: '#lookbook' },
    { label: 'MANIFESTO', href: '#story' },
  ],
  socials: [
    { platform: 'Instagram', handle: '@northvibe.archive', url: 'https://instagram.com' },
    { platform: 'Twitter / X', handle: '@north_vibe', url: 'https://x.com' },
    { platform: 'Discord', handle: 'North Vibe Society', url: 'https://discord.com' },
  ],
  supportEmail: 'concierge@north-vibe.com',
};
`);

writeFile('src/constants/garments.js', `export const GARMENTS = [
  {
    id: 'nv-01',
    name: 'NV-01 Modular Parka',
    category: 'Outerwear',
    price: 380,
    currency: 'USD',
    description: '3-Layer weather-resistant technical parka featuring detachable magnetic tactical pouches, sealed laser seams, and an adjustable hood cowl.',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&auto=format&fit=crop&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Obsidian Black', 'Sub-Zero Grey'],
    stock: 14,
    isDrop: true,
    printId: 'print-alpha',
    details: ['3L Ripstop Membrane', 'Magnetic Cobra Buckle', 'Internal Sling System']
  },
  {
    id: 'nv-02',
    name: 'NV-02 Kinetic Cargo Pants',
    category: 'Bottoms',
    price: 240,
    currency: 'USD',
    description: 'Articulated ergonomic cargo trousers with dual waterproof side zips, deep bellow pockets, and ankle cinch tabs.',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?w=900&auto=format&fit=crop&q=80'
    ],
    sizes: ['30', '32', '34', '36'],
    colors: ['Phantom Black', 'Olive Drab'],
    stock: 9,
    isDrop: true,
    printId: 'print-beta',
    details: ['Cordura 500D Reinforcement', 'Fidlock Buckle Adjusters', '8 Storage Compartments']
  },
  {
    id: 'nv-03',
    name: 'NV-03 Obsidian Heavy Hoodie',
    category: 'Tops',
    price: 195,
    currency: 'USD',
    description: '500 GSM French Terry loopback cotton hoodie with structured double-layered hood and tonal high-density rubberized crest.',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=900&auto=format&fit=crop&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Onyx Matte'],
    stock: 22,
    isDrop: false,
    printId: 'print-gamma',
    details: ['500 GSM Custom Knit', 'Drop-Shoulder Boxy Fit', 'Hidden Kangeroo Media Pocket']
  },
  {
    id: 'nv-04',
    name: 'NV-04 Stealth Technical Vest',
    category: 'Outerwear',
    price: 220,
    currency: 'USD',
    description: 'Modular chest rig / vest hybrid built for multi-layer city commuting. Molle grid attachment points with insulated front core.',
    images: [
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&auto=format&fit=crop&q=80'
    ],
    sizes: ['M', 'L'],
    colors: ['Carbon Black'],
    stock: 5,
    isDrop: true,
    printId: 'print-delta',
    details: ['Laser-cut Molle Matrix', 'Primaloft Micro-fill', 'Modular Carabiner Clips']
  },
  {
    id: 'nv-05',
    name: 'NV-05 Monolith Heavyweight Tee',
    category: 'Tops',
    price: 90,
    currency: 'USD',
    description: '280 GSM combed organic cotton oversized t-shirt. Pre-shrunk with seamless collar construction and subtle side hem split.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&auto=format&fit=crop&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Obsidian Black', 'Chalk White'],
    stock: 35,
    isDrop: false,
    printId: 'print-alpha',
    details: ['280 GSM Heavy Combed Cotton', 'Silicone Softened Wash', 'Reflective N-V Back Tag']
  },
  {
    id: 'nv-06',
    name: 'NV-06 Tactical Crossbody Pack',
    category: 'Accessories',
    price: 135,
    currency: 'USD',
    description: 'X-Pac VX21 waterproof laminate messenger pack. Quick-release seatbelt strap with YKK Aquaguard zips.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=900&auto=format&fit=crop&q=80'
    ],
    sizes: ['ONE SIZE'],
    colors: ['Stealth Black'],
    stock: 18,
    isDrop: false,
    printId: 'print-beta',
    details: ['X-Pac VX21 Laminate', 'YKK Aquaguard Hardware', 'Padded Tablet Compartment']
  }
];
`);

writeFile('src/constants/lookbook.js', `export const LOOKBOOK_SEASONS = [
  {
    id: 'season-04',
    title: 'SEASON 04 // SPECTRAL STATIC',
    location: 'Reykjavik Geothermal Station & Tokyo Shinjuku Overpass',
    photographer: 'S. Vance Studio',
    items: [
      {
        id: 'lb-1',
        title: 'FRAME 01: MONOLITH ASCENT',
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&auto=format&fit=crop&q=85',
        caption: 'NV-01 Modular Parka under arctic mist conditions.',
        garmentId: 'nv-01'
      },
      {
        id: 'lb-2',
        title: 'FRAME 02: KINETIC DRIFT',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=85',
        caption: 'NV-02 Ergonomic Cargos paired with NV-04 Tactical Vest.',
        garmentId: 'nv-02'
      },
      {
        id: 'lb-3',
        title: 'FRAME 03: SUB-ZERO FREQUENCY',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&auto=format&fit=crop&q=85',
        caption: 'Detailed profile of high-density 500 GSM loopback cotton.',
        garmentId: 'nv-03'
      },
      {
        id: 'lb-4',
        title: 'FRAME 04: URBAN HARBOR SILHOUETTE',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&auto=format&fit=crop&q=85',
        caption: 'All-weather technical shell in high-contrast shadow.',
        garmentId: 'nv-01'
      }
    ]
  }
];
`);

// 4. Hooks
writeFile('src/hooks/use-focus-trap.js', `import { useEffect, useRef } from 'react';

export function useFocusTrap(isActive = false) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const el = containerRef.current;
    const focusableElements = el.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (firstElement) firstElement.focus();

    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement?.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement?.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive]);

  return containerRef;
}
`);

writeFile('src/hooks/use-reduced-motion.js', `import { useState, useEffect } from 'react';

export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return prefersReducedMotion;
}
`);

writeFile('src/hooks/use-scroll-lock.js', `import { useEffect } from 'react';

export function useScrollLock(lock = false) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    
    if (lock) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [lock]);
}
`);

writeFile('src/hooks/use-studio.js', `import { useState, useCallback } from 'react';

export function useStudio() {
  const [activeGarmentIndex, setActiveGarmentIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isInspecting, setIsInspecting] = useState(false);
  const [lightingMode, setLightingMode] = useState('studio'); // 'studio' | 'neon' | 'monochrome'

  const nextGarment = useCallback((totalItems) => {
    setActiveGarmentIndex((prev) => (prev + 1) % totalItems);
  }, []);

  const prevGarment = useCallback((totalItems) => {
    setActiveGarmentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  }, []);

  const resetCamera = useCallback(() => {
    setRotationAngle(0);
    setZoomLevel(1);
  }, []);

  return {
    activeGarmentIndex,
    setActiveGarmentIndex,
    rotationAngle,
    setRotationAngle,
    zoomLevel,
    setZoomLevel,
    isInspecting,
    setIsInspecting,
    lightingMode,
    setLightingMode,
    nextGarment,
    prevGarment,
    resetCamera,
  };
}
`);

// 5. Lib general
writeFile('src/lib/utils.js', `import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
`);

writeFile('src/lib/money.js', `export function formatMoney(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateSubtotal(items = []) {
  return items.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
}
`);

writeFile('src/lib/products.js', `import { GARMENTS } from '../constants/garments.js';

export function getProductById(id) {
  return GARMENTS.find((g) => g.id === id) || null;
}

export function getProductsByCategory(category) {
  if (!category || category === 'All') return GARMENTS;
  return GARMENTS.filter((g) => g.category.toLowerCase() === category.toLowerCase());
}

export function getDropProducts() {
  return GARMENTS.filter((g) => g.isDrop);
}
`);

writeFile('src/lib/scroll.js', `export function scrollToElement(id) {
  const el = document.getElementById(id.replace('#', ''));
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function getScrollProgress() {
  if (typeof window === 'undefined') return 0;
  const h = document.documentElement;
  const b = document.body;
  const st = 'scrollTop';
  const sh = 'scrollHeight';
  return (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight);
}
`);

writeFile('src/lib/shop.js', `import { storage } from './modulify/storage.js';

const CART_KEY = 'nv_shopping_bag_v1';

export const shop = {
  getCart() {
    return storage.get(CART_KEY) || [];
  },

  addItem(garment, size = 'M', color = 'Obsidian Black') {
    const current = this.getCart();
    const existingIndex = current.findIndex(
      (item) => item.garmentId === garment.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      current[existingIndex].quantity += 1;
    } else {
      current.push({
        id: \`\${garment.id}-\${size}-\${Date.now()}\`,
        garmentId: garment.id,
        name: garment.name,
        price: garment.price,
        size,
        color,
        image: garment.images[0],
        quantity: 1,
      });
    }

    storage.set(CART_KEY, current);
    return current;
  },

  updateQuantity(itemId, quantity) {
    let current = this.getCart();
    if (quantity <= 0) {
      current = current.filter((item) => item.id !== itemId);
    } else {
      current = current.map((item) => (item.id === itemId ? { ...item, quantity } : item));
    }
    storage.set(CART_KEY, current);
    return current;
  },

  removeItem(itemId) {
    const current = this.getCart().filter((item) => item.id !== itemId);
    storage.set(CART_KEY, current);
    return current;
  },

  clearCart() {
    storage.remove(CART_KEY);
    return [];
  }
};
`);

writeFile('src/lib/stock.js', `import { GARMENTS } from '../constants/garments.js';

export function checkStock(garmentId) {
  const product = GARMENTS.find((g) => g.id === garmentId);
  if (!product) return { status: 'out_of_stock', count: 0 };
  
  if (product.stock <= 0) return { status: 'out_of_stock', count: 0 };
  if (product.stock <= 8) return { status: 'low_stock', count: product.stock };
  return { status: 'in_stock', count: product.stock };
}
`);

writeFile('src/lib/window.js', `export function getWindowSize() {
  if (typeof window === 'undefined') {
    return { width: 1200, height: 800, isMobile: false, isTablet: false };
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    isMobile: window.innerWidth < 768,
    isTablet: window.innerWidth >= 768 && window.innerWidth < 1024,
  };
}
`);

writeFile('src/lib/db.js', `export const db = {
  subscribers: new Set(['archive@north-vibe.com']),
  orders: [],
  contactMessages: [],

  addSubscriber(email) {
    if (!email || !email.includes('@')) return false;
    this.subscribers.add(email.toLowerCase());
    return true;
  },

  addContactMessage(data) {
    const entry = { id: \`msg_\${Date.now()}\`, timestamp: new Date().toISOString(), ...data };
    this.contactMessages.push(entry);
    return entry;
  },

  createOrder(cartItems, customerDetails) {
    const order = {
      id: \`ORD-NV-\${Math.floor(100000 + Math.random() * 900000)}\`,
      createdAt: new Date().toISOString(),
      items: cartItems,
      customer: customerDetails,
      status: 'confirmed',
    };
    this.orders.push(order);
    return order;
  }
};
`);

writeFile('src/lib/modulify/email.js', `export const emailService = {
  async sendOrderConfirmation(order) {
    console.log(\`[EmailService] Order confirmation sent to \${order.customer?.email} for Order #\${order.id}\`);
    return { success: true };
  },

  async sendBackInStockAlert(email, garmentId) {
    console.log(\`[EmailService] Back in stock alert queued for \${email} on item \${garmentId}\`);
    return { success: true };
  }
};
`);

writeFile('src/lib/modulify/storage.js', `export const storage = {
  get(key) {
    if (typeof window === 'undefined') return null;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  },

  remove(key) {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }
};
`);

console.log('Part 2 written successfully.');
