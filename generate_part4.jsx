import fs from 'fs';
import path from 'path';

const ROOT = 'd:/north-vibe';

function writeFile(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trimStart(), 'utf8');
  console.log(`Created: ${relPath}`);
}

// 1. General Components
writeFile('src/components/generals/seo.jsx', `import Head from 'next/head';
import { SITE_CONFIG } from '../../constants/site.js';

export function SEO({
  title = SITE_CONFIG.name,
  description = SITE_CONFIG.description,
  ogImage = '/favicon.svg'
}) {
  const fullTitle = title === SITE_CONFIG.name ? title : \`\${title} | \${SITE_CONFIG.name}\`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="theme-color" content="#0a0a0c" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    </Head>
  );
}
`);

writeFile('src/components/generals/layout.jsx', `import { useState } from 'react';
import { SiteHeader } from '../landing/site-header.jsx';
import { SiteFooter } from '../landing/site-footer.jsx';
import { Bag } from '../landing/bag.jsx';
import { MobileMenu } from '../landing/mobile-menu.jsx';

export function Layout({ children, onOpenViewer }) {
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f4f4f7] flex flex-col font-sans selection:bg-[#00e5ff] selection:text-black">
      <SiteHeader
        onOpenBag={() => setIsBagOpen(true)}
        onOpenMenu={() => setIsMobileMenuOpen(true)}
      />
      
      <main className="flex-1 w-full relative">
        {children}
      </main>

      <SiteFooter />

      {/* Slide-out Cart/Bag */}
      <Bag isOpen={isBagOpen} onClose={() => setIsBagOpen(false)} />

      {/* Mobile Navigation */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </div>
  );
}
`);

// 2. Landing styles helper
writeFile('src/components/landing/styles.js', `export const landingStyles = {
  sectionHeading: "text-xs tracking-[0.3em] uppercase text-[#00e5ff] font-mono mb-2",
  sectionTitle: "text-3xl md:text-5xl font-black tracking-tight text-white uppercase",
  badge: "px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase rounded border",
  buttonPrimary: "bg-[#00e5ff] hover:bg-white text-black font-mono text-xs uppercase tracking-widest px-6 py-3.5 transition-all duration-300 flex items-center justify-center gap-2 font-bold",
  buttonSecondary: "border border-white/20 hover:border-[#00e5ff] text-white hover:text-[#00e5ff] font-mono text-xs uppercase tracking-widest px-6 py-3.5 transition-all duration-300 flex items-center justify-center gap-2",
  card: "bg-[#121217] border border-white/5 hover:border-[#00e5ff]/40 transition-all duration-300 p-4",
};
`);

// 3. Drawer primitive
writeFile('src/components/landing/drawer.jsx', `import { useScrollLock } from '../../hooks/use-scroll-lock.js';
import { useFocusTrap } from '../../hooks/use-focus-trap.js';

export function Drawer({ isOpen, onClose, title, children }) {
  useScrollLock(isOpen);
  const containerRef = useFocusTrap(isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Body */}
      <div 
        ref={containerRef}
        className="relative z-10 w-full max-w-md bg-[#0f0f14] border-l border-white/10 h-full flex flex-col shadow-2xl p-6 overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <h2 className="text-sm font-mono tracking-widest uppercase text-white font-bold">{title}</h2>
          <button 
            onClick={onClose}
            className="text-white/60 hover:text-[#00e5ff] p-1 font-mono text-sm uppercase transition-colors"
            aria-label="Close Drawer"
          >
            ✕ CLOSE
          </button>
        </div>
        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}
`);

// 4. Availability indicator
writeFile('src/components/landing/availability.jsx', `export function Availability({ stock = 0 }) {
  if (stock <= 0) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono uppercase bg-red-950/40 text-red-400 border border-red-800/50 rounded">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
        ARCHIVED / SOLD OUT
      </span>
    );
  }

  if (stock <= 8) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono uppercase bg-amber-950/40 text-amber-300 border border-amber-700/50 rounded">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        LOW STOCK [{stock} REMAINING]
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono uppercase bg-emerald-950/40 text-emerald-300 border border-emerald-800/50 rounded">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
      IN STOCK
    </span>
  );
}
`);

// 5. Bag (Cart Drawer)
writeFile('src/components/landing/bag.jsx', `import { useState, useEffect } from 'react';
import { Drawer } from './drawer.jsx';
import { shop } from '../../lib/shop.js';
import { formatMoney, calculateSubtotal } from '../../lib/money.js';

export function Bag({ isOpen, onClose }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setItems(shop.getCart());
    }
  }, [isOpen]);

  const handleUpdate = (id, delta) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    const updated = shop.updateQuantity(id, item.quantity + delta);
    setItems([...updated]);
  };

  const handleRemove = (id) => {
    const updated = shop.removeItem(id);
    setItems([...updated]);
  };

  const subtotal = calculateSubtotal(items);

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="DISPATCH BAG">
      {items.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center text-center">
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest mb-4">YOUR BAG IS CURRENTLY EMPTY</p>
          <button
            onClick={onClose}
            className="border border-white/20 hover:border-[#00e5ff] text-white hover:text-[#00e5ff] font-mono text-xs uppercase px-4 py-2 transition-colors"
          >
            BROWSE COLLECTION
          </button>
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between">
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 bg-white/[0.02] border border-white/5 items-center">
                <img src={item.image} alt={item.name} className="w-16 h-20 object-cover border border-white/10" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-mono font-bold uppercase truncate text-white">{item.name}</h4>
                  <p className="text-[10px] font-mono text-white/50">{item.size} / {item.color}</p>
                  <p className="text-xs font-mono text-[#00e5ff] mt-1">{formatMoney(item.price)}</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleUpdate(item.id, -1)}
                      className="w-6 h-6 border border-white/20 text-xs text-white hover:border-[#00e5ff] flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono text-white px-1">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdate(item.id, 1)}
                      className="w-6 h-6 border border-white/20 text-xs text-white hover:border-[#00e5ff] flex items-center justify-center"
                    >
                      +
                    </button>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="ml-auto text-[10px] font-mono text-white/40 hover:text-red-400 uppercase"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 space-y-4">
            <div className="flex justify-between items-center text-xs font-mono uppercase">
              <span className="text-white/60">SUBTOTAL</span>
              <span className="text-white font-bold">{formatMoney(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono uppercase text-white/40">
              <span>ESTIMATED TAX & SHIPPING</span>
              <span>CALCULATED AT CHECKOUT</span>
            </div>
            <button
              onClick={() => alert('Proceeding to Stripe Checkout session simulation...')}
              className="w-full bg-[#00e5ff] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest py-3.5 transition-colors"
            >
              PROCEED TO SECURE CHECKOUT
            </button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
`);

// 6. Header
writeFile('src/components/landing/site-header.jsx', `import { SITE_CONFIG } from '../../constants/site.js';

export function SiteHeader({ onOpenBag, onOpenMenu }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0c]/85 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded bg-white text-black font-black flex items-center justify-center text-sm font-mono tracking-tighter group-hover:bg-[#00e5ff] transition-colors">
            NV
          </div>
          <span className="font-mono text-sm tracking-[0.25em] font-black uppercase text-white group-hover:text-[#00e5ff] transition-colors">
            {SITE_CONFIG.name}
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {SITE_CONFIG.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-mono text-xs tracking-widest uppercase text-white/70 hover:text-[#00e5ff] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenBag}
            className="flex items-center gap-2 border border-white/20 hover:border-[#00e5ff] px-3.5 py-1.5 text-xs font-mono uppercase tracking-widest text-white transition-colors"
          >
            <span>BAG</span>
            <span className="w-2 h-2 rounded-full bg-[#00e5ff]" />
          </button>

          <button
            onClick={onOpenMenu}
            className="md:hidden p-2 text-white/80 hover:text-white font-mono text-xs uppercase"
            aria-label="Open Menu"
          >
            MENU
          </button>
        </div>
      </div>
    </header>
  );
}
`);

// 7. Footer
writeFile('src/components/landing/site-footer.jsx', `import { SITE_CONFIG } from '../../constants/site.js';

export function SiteFooter() {
  return (
    <footer className="w-full bg-[#070709] border-t border-white/5 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <h3 className="font-mono text-lg font-black tracking-widest uppercase text-white">
              {SITE_CONFIG.name}
            </h3>
            <p className="font-mono text-xs text-white/50 leading-relaxed max-w-xs">
              {SITE_CONFIG.description}
            </p>
            <p className="font-mono text-[10px] text-[#00e5ff]">
              LAT 64.1466° N / LON 21.9426° W
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">SYSTEM INDEX</h4>
            <ul className="space-y-2 font-mono text-xs">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/70 hover:text-[#00e5ff] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">COMMUNICATIONS</h4>
            <ul className="space-y-2 font-mono text-xs">
              {SITE_CONFIG.socials.map((soc) => (
                <li key={soc.platform}>
                  <a href={soc.url} target="_blank" rel="noreferrer" className="text-white/70 hover:text-[#00e5ff] transition-colors">
                    {soc.platform} [{soc.handle}]
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">CLIENT SERVICE</h4>
            <p className="font-mono text-xs text-white/70 mb-2">
              Inquiries & Press:
            </p>
            <a href={\`mailto:\${SITE_CONFIG.supportEmail}\`} className="font-mono text-xs text-[#00e5ff] hover:underline">
              {SITE_CONFIG.supportEmail}
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="font-mono text-[10px] text-white/30 uppercase tracking-wider">
            © {new Date().getFullYear()} {SITE_CONFIG.name} CORP. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 font-mono text-[10px] text-white/30 uppercase">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF DISPATCH</a>
            <a href="#" className="hover:text-white transition-colors">AUTHENTICITY VERIFICATION</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
`);

// 8. Mobile Menu
writeFile('src/components/landing/mobile-menu.jsx', `import { SITE_CONFIG } from '../../constants/site.js';

export function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0c] flex flex-col p-6 animate-fadeIn">
      <div className="flex justify-between items-center pb-6 border-b border-white/10">
        <span className="font-mono text-sm tracking-widest font-black uppercase text-white">
          {SITE_CONFIG.name}
        </span>
        <button
          onClick={onClose}
          className="font-mono text-xs uppercase text-white/60 hover:text-[#00e5ff]"
        >
          ✕ CLOSE
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center space-y-6">
        {SITE_CONFIG.navigation.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={onClose}
            className="font-mono text-2xl uppercase tracking-widest font-bold text-white hover:text-[#00e5ff] transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="border-t border-white/10 pt-6">
        <p className="font-mono text-xs text-white/40 uppercase mb-2">Direct Contact</p>
        <p className="font-mono text-sm text-[#00e5ff]">{SITE_CONFIG.supportEmail}</p>
      </div>
    </div>
  );
}
`);

// 9. Marquee band
writeFile('src/components/landing/marquee-band.jsx', `export function MarqueeBand({ text = 'NORTH VIBE // LIMITED RUN // HIGH-DENSITY FABRIC // ARCHITECTURAL UTILITY // GLOBAL COURIER DISPATCH' }) {
  const repeated = Array(6).fill(text).join('  —  ');

  return (
    <div className="w-full bg-[#121217] border-y border-white/10 py-3 overflow-hidden select-none">
      <div className="animate-marquee whitespace-nowrap font-mono text-[11px] tracking-[0.25em] uppercase text-white/80">
        {repeated}
      </div>
    </div>
  );
}
`);

// 10. Reveal wrapper
writeFile('src/components/landing/reveal.jsx', `export function Reveal({ children, className = '' }) {
  return (
    <div className={\`transition-all duration-700 ease-out \${className}\`}>
      {children}
    </div>
  );
}
`);

// 11. Rack Canvas
writeFile('src/components/landing/rack-canvas.jsx', `import { useRef, useEffect } from 'react';
import { RackScene } from '../../lib/rack/scene.js';
import { StudioRunner } from '../../lib/studio/runner.js';
import { GARMENTS } from '../../constants/garments.js';

export function RackCanvas({ activeIndex, onSelectIndex }) {
  const canvasRef = useRef(null);
  const runnerRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new RackScene(canvas);
    sceneRef.current = scene;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const runner = new StudioRunner(scene, () => {
      const rect = canvas.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });

    runnerRef.current = runner;
    runner.start();

    return () => {
      runner.stop();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.setActiveIndex(activeIndex);
    }
  }, [activeIndex]);

  return (
    <div className="relative w-full h-[320px] md:h-[400px] bg-gradient-to-b from-[#0a0a0c] via-[#101017] to-[#0a0a0c] border border-white/5 rounded-lg overflow-hidden group">
      {/* Top HUD */}
      <div className="absolute top-4 left-4 z-10 font-mono text-[10px] tracking-widest text-[#00e5ff] uppercase flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-ping" />
        VIRTUAL RACK CANV-01 // ACTIVE CAPSULE
      </div>

      <div className="absolute top-4 right-4 z-10 font-mono text-[10px] text-white/50 uppercase">
        ITEM {activeIndex + 1} OF {GARMENTS.length}
      </div>

      {/* Canvas */}
      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing block" />

      {/* Bottom rack slider navigation */}
      <div className="absolute bottom-4 inset-x-4 flex justify-between items-center z-10 pointer-events-none">
        <button
          onClick={() => onSelectIndex(Math.max(0, activeIndex - 1))}
          className="pointer-events-auto bg-black/60 backdrop-blur border border-white/20 hover:border-[#00e5ff] text-white px-3 py-1 font-mono text-xs uppercase"
        >
          ← PREV
        </button>

        <div className="flex gap-1.5 pointer-events-auto">
          {GARMENTS.map((_, i) => (
            <button
              key={i}
              onClick={() => onSelectIndex(i)}
              className={\`h-1.5 transition-all \${i === activeIndex ? 'w-6 bg-[#00e5ff]' : 'w-2 bg-white/20'}\`}
              aria-label={\`Select item \${i + 1}\`}
            />
          ))}
        </div>

        <button
          onClick={() => onSelectIndex(Math.min(GARMENTS.length - 1, activeIndex + 1))}
          className="pointer-events-auto bg-black/60 backdrop-blur border border-white/20 hover:border-[#00e5ff] text-white px-3 py-1 font-mono text-xs uppercase"
        >
          NEXT →
        </button>
      </div>
    </div>
  );
}
`);

// 12. Info panel
writeFile('src/components/landing/info-panel.jsx', `import { Availability } from './availability.jsx';
import { formatMoney } from '../../lib/money.js';

export function InfoPanel({ garment, onAddToBag, onOpenInspect }) {
  if (!garment) return null;

  return (
    <div className="bg-[#121217] border border-white/10 p-6 md:p-8 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#00e5ff] uppercase block mb-1">
              {garment.category} // SPEC
            </span>
            <h3 className="text-xl md:text-2xl font-mono font-black uppercase text-white">
              {garment.name}
            </h3>
          </div>
          <span className="text-lg font-mono font-bold text-white">
            {formatMoney(garment.price)}
          </span>
        </div>

        <div className="mb-4">
          <Availability stock={garment.stock} />
        </div>

        <p className="font-mono text-xs text-white/60 leading-relaxed mb-6">
          {garment.description}
        </p>

        <div className="border-t border-white/10 pt-4 mb-6">
          <h4 className="font-mono text-[10px] tracking-widest text-white/40 uppercase mb-2">TECHNICAL ATTRIBUTES</h4>
          <ul className="space-y-1">
            {garment.details?.map((detail, idx) => (
              <li key={idx} className="font-mono text-xs text-white/80 flex items-center gap-2">
                <span className="text-[#00e5ff]">›</span> {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
        <button
          onClick={() => onAddToBag(garment)}
          className="flex-1 bg-[#00e5ff] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest py-3 transition-colors"
        >
          ADD TO BAG
        </button>
        <button
          onClick={() => onOpenInspect(garment)}
          className="border border-white/20 hover:border-white text-white font-mono text-xs uppercase tracking-widest px-4 py-3 transition-colors"
        >
          FULL SCREEN VIEW
        </button>
      </div>
    </div>
  );
}
`);

// 13. Viewer overlay
writeFile('src/components/landing/viewer-overlay.jsx', `import { useScrollLock } from '../../hooks/use-scroll-lock.js';

export function ViewerOverlay({ isOpen, garment, onClose }) {
  useScrollLock(isOpen);

  if (!isOpen || !garment) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col p-6 animate-fadeIn">
      {/* Top Controls */}
      <div className="flex justify-between items-center pb-4 border-b border-white/10">
        <div className="font-mono text-xs uppercase tracking-widest text-[#00e5ff]">
          INSPECTION OVERLAY // {garment.name}
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-[#00e5ff] font-mono text-xs uppercase px-3 py-1 border border-white/20"
        >
          ✕ CLOSE
        </button>
      </div>

      {/* Main image viewer */}
      <div className="flex-1 flex items-center justify-center p-4">
        <img
          src={garment.images[0]}
          alt={garment.name}
          className="max-h-[75vh] max-w-full object-contain border border-white/10 shadow-2xl"
        />
      </div>

      {/* Footer Specs */}
      <div className="border-t border-white/10 pt-4 flex justify-between items-center text-xs font-mono text-white/60">
        <div>COLORS: {garment.colors?.join(', ')}</div>
        <div>AVAILABLE SIZES: {garment.sizes?.join(' / ')}</div>
      </div>
    </div>
  );
}
`);

// 14. Drop section
writeFile('src/components/landing/drop-section.jsx', `import { useState, useEffect } from 'react';
import { Availability } from './availability.jsx';
import { formatMoney } from '../../lib/money.js';

export function DropSection({ garments, onAddToBag, onOpenInspect }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 42, minutes: 18, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        return { ...prev, hours: Math.max(0, prev.hours - 1), minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dropItems = garments.filter((g) => g.isDrop);

  return (
    <section id="drop" className="py-24 max-w-7xl mx-auto px-4 md:px-8">
      {/* Drop Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/10 pb-6 gap-6">
        <div>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#ff2a5f] block mb-2">
            LIMITED CAPSULE RELEASE
          </span>
          <h2 className="text-3xl md:text-5xl font-mono font-black uppercase text-white">
            DROP 04 // SPECTRAL
          </h2>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-4 bg-[#121217] border border-white/10 p-3">
          <div className="text-center font-mono">
            <span className="text-2xl font-black text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="block text-[9px] text-white/40">HRS</span>
          </div>
          <span className="text-white/40">:</span>
          <div className="text-center font-mono">
            <span className="text-2xl font-black text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="block text-[9px] text-white/40">MIN</span>
          </div>
          <span className="text-white/40">:</span>
          <div className="text-center font-mono">
            <span className="text-2xl font-black text-[#00e5ff]">{String(timeLeft.seconds).padStart(2, '0')}</span>
            <span className="block text-[9px] text-white/40">SEC</span>
          </div>
        </div>
      </div>

      {/* Drop Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {dropItems.map((item) => (
          <div key={item.id} className="group bg-[#121217] border border-white/10 hover:border-[#00e5ff] transition-all duration-300 flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-black/40">
              <img
                src={item.images[0]}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <Availability stock={item.stock} />
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-mono text-sm font-bold uppercase text-white">{item.name}</h3>
                  <span className="font-mono text-sm font-bold text-[#00e5ff]">{formatMoney(item.price)}</span>
                </div>
                <p className="font-mono text-xs text-white/50 line-clamp-2 mb-4">{item.description}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onAddToBag(item)}
                  className="flex-1 bg-white hover:bg-[#00e5ff] text-black font-mono text-xs font-bold uppercase py-2.5 transition-colors"
                >
                  ADD TO BAG
                </button>
                <button
                  onClick={() => onOpenInspect(item)}
                  className="px-3 border border-white/20 hover:border-white text-white font-mono text-xs uppercase transition-colors"
                >
                  VIEW
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
`);

// 15. Shop section
writeFile('src/components/landing/shop-section.jsx', `import { useState } from 'react';
import { formatMoney } from '../../lib/money.js';
import { Availability } from './availability.jsx';

const CATEGORIES = ['All', 'Outerwear', 'Bottoms', 'Tops', 'Accessories'];

export function ShopSection({ garments, onAddToBag, onOpenInspect }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? garments
    : garments.filter((g) => g.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="shop" className="py-24 max-w-7xl mx-auto px-4 md:px-8 border-t border-white/10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
        <div>
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-2">
            CORE CATALOGUE
          </span>
          <h2 className="text-3xl md:text-5xl font-mono font-black uppercase text-white">
            ARCHIVE & RELEASES
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={\`px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors border \${
                activeCategory === cat
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-transparent text-white/60 border-white/15 hover:border-white'
              }\`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item) => (
          <div key={item.id} className="group bg-[#101015] border border-white/5 hover:border-white/30 transition-all flex flex-col">
            <div className="relative aspect-[3/4] overflow-hidden bg-black/40">
              <img
                src={item.images[0]}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <Availability stock={item.stock} />
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-mono text-sm font-bold uppercase text-white">{item.name}</h3>
                  <span className="font-mono text-sm font-bold text-white/90">{formatMoney(item.price)}</span>
                </div>
                <p className="font-mono text-[11px] text-white/40 mb-4">{item.category} // {item.sizes?.join(', ')}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onAddToBag(item)}
                  className="flex-1 border border-white/20 hover:border-[#00e5ff] hover:text-[#00e5ff] text-white font-mono text-xs uppercase py-2 transition-colors"
                >
                  ADD TO BAG
                </button>
                <button
                  onClick={() => onOpenInspect(item)}
                  className="px-3 border border-white/10 hover:border-white text-white/70 hover:text-white font-mono text-xs uppercase"
                >
                  DETAILS
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
`);

// 16. Lookbook section
writeFile('src/components/landing/lookbook-section.jsx', `import { LOOKBOOK_SEASONS } from '../../constants/lookbook.js';

export function LookbookSection() {
  const currentSeason = LOOKBOOK_SEASONS[0];

  return (
    <section id="lookbook" className="py-24 max-w-7xl mx-auto px-4 md:px-8 border-t border-white/10">
      <div className="mb-12">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-2">
          VISUAL FIELD ARCHIVE
        </span>
        <h2 className="text-3xl md:text-5xl font-mono font-black uppercase text-white mb-2">
          {currentSeason.title}
        </h2>
        <p className="font-mono text-xs text-white/50">
          FIELD LOCATION: {currentSeason.location} // PHOTO: {currentSeason.photographer}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {currentSeason.items.map((frame) => (
          <div key={frame.id} className="group relative overflow-hidden border border-white/10 bg-black aspect-[4/5]">
            <img
              src={frame.image}
              alt={frame.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-6">
              <span className="font-mono text-xs text-[#00e5ff] uppercase tracking-widest">{frame.title}</span>
              <p className="font-mono text-xs text-white/80 mt-1">{frame.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
`);

// 17. Story section
writeFile('src/components/landing/story-section.jsx', `export function StorySection() {
  return (
    <section id="story" className="py-24 max-w-5xl mx-auto px-4 md:px-8 border-t border-white/10">
      <div className="space-y-8">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block">
          MANIFESTO // DOCTRINE 01
        </span>
        <h2 className="text-3xl md:text-5xl font-mono font-black uppercase text-white leading-tight">
          ARCHITECTURAL ARMOR FOR THE POST-DIGITAL LANDSCAPE.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-xs text-white/70 leading-relaxed">
          <p>
            North Vibe was conceived in the extreme contrast between sub-zero arctic winds and high-density megalopolis grids. We refuse disposable fast-fashion cycles, engineering modular garments with military-grade ripstop textiles, magnetic hardware, and ergonomic ergonomics.
          </p>
          <p>
            Every silhouette is built in limited, numbered capsules. Our digital rack visualizer guarantees geometric precision before fabric cutting begins. Designed for longevity, adaptability, and pure urban utility.
          </p>
        </div>
      </div>
    </section>
  );
}
`);

// 18. Newsletter section
writeFile('src/components/landing/newsletter-section.jsx', `import { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-20 bg-[#0e0e14] border-y border-white/10">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-2">
          FREQUENCY SUBSCRIPTION
        </span>
        <h2 className="text-2xl md:text-4xl font-mono font-black uppercase text-white mb-4">
          RECEIVE PRIORITY ACCESS TO DROP 05
        </h2>
        <p className="font-mono text-xs text-white/60 mb-8 max-w-lg mx-auto">
          Private keys dispatched 1 hour ahead of public releases. Zero promotional noise.
        </p>

        {status === 'success' ? (
          <div className="p-4 bg-emerald-950/40 border border-emerald-800 text-emerald-300 font-mono text-xs uppercase">
            COMMUNICATION CHANNEL ESTABLISHED. YOU ARE ON THE DISPATCH ROSTER.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER EMAIL ADDRESS..."
              required
              className="flex-1 bg-black/60 border border-white/20 focus:border-[#00e5ff] px-4 py-3 font-mono text-xs text-white uppercase placeholder:text-white/30 outline-none"
            />
            <button
              type="submit"
              className="bg-[#00e5ff] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors"
            >
              ENROLL
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
`);

// 19. Contact section
writeFile('src/components/landing/contact-section.jsx', `import { useState } from 'react';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch {
      alert('Transmission failed. Please check network.');
    }
  };

  return (
    <section id="contact" className="py-20 max-w-3xl mx-auto px-4 md:px-8">
      <div className="text-center mb-10">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-2">
          TRANSMISSION
        </span>
        <h2 className="text-2xl md:text-4xl font-mono font-black uppercase text-white">
          STUDIO INQUIRIES & PRESS
        </h2>
      </div>

      {submitted ? (
        <div className="p-6 bg-[#121217] border border-[#00e5ff]/40 text-center font-mono text-xs text-[#00e5ff] uppercase">
          MESSAGE RECEIVED BY NORTH VIBE COMMAND. WE WILL RESPOND WITHIN 24 HOURS.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="OPERATOR NAME"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-[#121217] border border-white/10 focus:border-[#00e5ff] p-3 font-mono text-xs text-white uppercase outline-none"
            />
            <input
              type="email"
              placeholder="DIRECT EMAIL"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-[#121217] border border-white/10 focus:border-[#00e5ff] p-3 font-mono text-xs text-white uppercase outline-none"
            />
          </div>
          <textarea
            placeholder="INQUIRY DISPATCH / DETAILS..."
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-[#121217] border border-white/10 focus:border-[#00e5ff] p-3 font-mono text-xs text-white uppercase outline-none"
          />
          <button
            type="submit"
            className="w-full bg-white hover:bg-[#00e5ff] text-black font-mono text-xs font-bold uppercase tracking-widest py-3.5 transition-colors"
          >
            DISPATCH MESSAGE
          </button>
        </form>
      )}
    </section>
  );
}
`);

// 20. Storefront
writeFile('src/components/landing/storefront.jsx', `import { useState } from 'react';
import { RackCanvas } from './rack-canvas.jsx';
import { InfoPanel } from './info-panel.jsx';
import { DropSection } from './drop-section.jsx';
import { ShopSection } from './shop-section.jsx';
import { LookbookSection } from './lookbook-section.jsx';
import { StorySection } from './story-section.jsx';
import { MarqueeBand } from './marquee-band.jsx';
import { NewsletterSection } from './newsletter-section.jsx';
import { ContactSection } from './contact-section.jsx';
import { ViewerOverlay } from './viewer-overlay.jsx';
import { GARMENTS } from '../../constants/garments.js';
import { shop } from '../../lib/shop.js';

export function Storefront() {
  const [activeRackIndex, setActiveRackIndex] = useState(0);
  const [inspectedGarment, setInspectedGarment] = useState(null);

  const currentGarment = GARMENTS[activeRackIndex];

  const handleAddToBag = (garment) => {
    shop.addItem(garment);
    alert(\`Added "\${garment.name}" to your dispatch bag.\`);
  };

  return (
    <div className="w-full">
      {/* Hero / Rack Visualizer Section */}
      <section id="rack" className="max-w-7xl mx-auto px-4 md:px-8 pt-8 pb-16">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-1">
              ARCHITECTURAL STREETWEAR // 2026
            </span>
            <h1 className="text-3xl md:text-6xl font-mono font-black uppercase text-white tracking-tight">
              NORTH VIBE
            </h1>
          </div>
          <p className="hidden md:block font-mono text-xs text-white/50 text-right max-w-xs">
            SELECT SILHOUETTE FROM VIRTUAL RACK TO INSPECT TEXTILE ARCHITECTURE
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2">
            <RackCanvas
              activeIndex={activeRackIndex}
              onSelectIndex={setActiveRackIndex}
            />
          </div>
          <div>
            <InfoPanel
              garment={currentGarment}
              onAddToBag={handleAddToBag}
              onOpenInspect={(g) => setInspectedGarment(g)}
            />
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <MarqueeBand />

      {/* Limited Drop Section */}
      <DropSection
        garments={GARMENTS}
        onAddToBag={handleAddToBag}
        onOpenInspect={(g) => setInspectedGarment(g)}
      />

      {/* Catalog / Shop Section */}
      <ShopSection
        garments={GARMENTS}
        onAddToBag={handleAddToBag}
        onOpenInspect={(g) => setInspectedGarment(g)}
      />

      {/* Editorial Lookbook */}
      <LookbookSection />

      {/* Brand Manifesto */}
      <StorySection />

      {/* Newsletter */}
      <NewsletterSection />

      {/* Contact */}
      <ContactSection />

      {/* Modal Inspector */}
      <ViewerOverlay
        isOpen={!!inspectedGarment}
        garment={inspectedGarment}
        onClose={() => setInspectedGarment(null)}
      />
    </div>
  );
}
`);

// API endpoints
writeFile('src/pages/api/checkout/index.js', `import { db } from '../../../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { items, customer } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  const order = db.createOrder(items, customer || {});
  return res.status(200).json({
    success: true,
    orderId: order.id,
    checkoutUrl: \`/checkout/confirm?orderId=\${order.id}\`,
  });
}
`);

writeFile('src/pages/api/checkout/confirm.js', `export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { orderId } = req.body;
  return res.status(200).json({
    success: true,
    orderId,
    message: 'Payment confirmed. Garment dispatched to logistics queue.',
  });
}
`);

writeFile('src/pages/api/stripe/webhook.js', `export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  console.log('[Stripe Webhook] Event received:', req.body);
  return res.status(200).json({ received: true });
}
`);

writeFile('src/pages/api/subscribe.js', `import { db } from '../../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  db.addSubscriber(email);
  return res.status(200).json({ success: true, message: 'Subscribed to North Vibe drops.' });
}
`);

writeFile('src/pages/api/contact.js', `import { db } from '../../lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const entry = db.addContactMessage({ name, email, message });
  return res.status(200).json({ success: true, entry });
}
`);

writeFile('src/pages/api/notify.js', `import { emailService } from '../../lib/modulify/email.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, garmentId } = req.body;
  await emailService.sendBackInStockAlert(email, garmentId);
  return res.status(200).json({ success: true, message: 'Alert registered.' });
}
`);

// Pages
writeFile('src/pages/_app.jsx', `import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
`);

writeFile('src/pages/_document.jsx', `import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800;900&family=Space+Grotesk:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="bg-[#0a0a0c] text-[#f4f4f7] antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
`);

writeFile('src/pages/index.jsx', `import { SEO } from '../components/generals/seo.jsx';
import { Layout } from '../components/generals/layout.jsx';
import { Storefront } from '../components/landing/storefront.jsx';

export default function Home() {
  return (
    <>
      <SEO />
      <Layout>
        <Storefront />
      </Layout>
    </>
  );
}
`);

writeFile('src/pages/404.jsx', `import Link from 'next/link';
import { Layout } from '../components/generals/layout.jsx';
import { SEO } from '../components/generals/seo.jsx';

export default function Custom404() {
  return (
    <>
      <SEO title="404 // SECTOR NOT FOUND" />
      <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#ff2a5f] block mb-2">
            ERROR 404 // NULL CO-ORDINATE
          </span>
          <h1 className="text-4xl md:text-7xl font-mono font-black uppercase text-white mb-6">
            SIGNAL LOST
          </h1>
          <p className="font-mono text-xs text-white/50 max-w-md mb-8">
            The requested technical capsule or archive sector does not exist or has been relocated.
          </p>
          <Link
            href="/"
            className="bg-[#00e5ff] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors"
          >
            RETURN TO BASE COMMAND
          </Link>
        </div>
      </Layout>
    </>
  );
}
`);

writeFile('src/pages/500.jsx', `import { Layout } from '../components/generals/layout.jsx';
import { SEO } from '../components/generals/seo.jsx';

export default function Custom500() {
  return (
    <>
      <SEO title="500 // SYSTEM MALFUNCTION" />
      <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#ff2a5f] block mb-2">
            ERROR 500 // INTERNAL OVERHEAT
          </span>
          <h1 className="text-4xl md:text-7xl font-mono font-black uppercase text-white mb-6">
            SYSTEM CORE FAILURE
          </h1>
          <p className="font-mono text-xs text-white/50 max-w-md mb-8">
            An unexpected glitch occurred in the dispatch pipeline. Engineering teams notified.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="border border-white/20 hover:border-[#00e5ff] text-white hover:text-[#00e5ff] font-mono text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors"
          >
            REBOOT SYSTEM
          </button>
        </div>
      </Layout>
    </>
  );
}
`);

console.log('Part 4 written successfully.');
