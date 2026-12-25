import { useState } from 'react';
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
              className={`px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors border ${
                activeCategory === cat
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-transparent text-white/60 border-white/15 hover:border-white'
              }`}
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
