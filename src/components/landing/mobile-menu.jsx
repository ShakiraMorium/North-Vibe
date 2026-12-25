import { SITE_CONFIG } from '../../constants/site.js';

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
