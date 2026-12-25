import { SITE_CONFIG } from '../../constants/site.js';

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
