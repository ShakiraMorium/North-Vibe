import { useScrollLock } from '../../hooks/use-scroll-lock.js';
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
