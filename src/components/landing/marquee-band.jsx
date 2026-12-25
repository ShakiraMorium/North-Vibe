export function MarqueeBand({ text = 'NORTH VIBE // LIMITED RUN // HIGH-DENSITY FABRIC // ARCHITECTURAL UTILITY // GLOBAL COURIER DISPATCH' }) {
  const repeated = Array(6).fill(text).join('  —  ');

  return (
    <div className="w-full bg-[#121217] border-y border-white/10 py-3 overflow-hidden select-none">
      <div className="animate-marquee whitespace-nowrap font-mono text-[11px] tracking-[0.25em] uppercase text-white/80">
        {repeated}
      </div>
    </div>
  );
}
