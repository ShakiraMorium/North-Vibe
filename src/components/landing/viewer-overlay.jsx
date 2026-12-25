import { useScrollLock } from '../../hooks/use-scroll-lock.js';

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
