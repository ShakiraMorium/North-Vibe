import { LOOKBOOK_SEASONS } from '../../constants/lookbook.js';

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
