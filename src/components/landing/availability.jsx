export function Availability({ stock = 0 }) {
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
