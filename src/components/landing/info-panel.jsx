import { Availability } from './availability.jsx';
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
