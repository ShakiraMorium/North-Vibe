import { useState, useEffect } from 'react';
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
