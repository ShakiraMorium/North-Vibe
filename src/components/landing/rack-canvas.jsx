import { useRef, useEffect } from 'react';
import { RackScene } from '../../lib/rack/scene.js';
import { StudioRunner } from '../../lib/studio/runner.js';
import { GARMENTS } from '../../constants/garments.js';

export function RackCanvas({ activeIndex, onSelectIndex }) {
  const canvasRef = useRef(null);
  const runnerRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new RackScene(canvas);
    sceneRef.current = scene;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const runner = new StudioRunner(scene, () => {
      const rect = canvas.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });

    runnerRef.current = runner;
    runner.start();

    return () => {
      runner.stop();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.setActiveIndex(activeIndex);
    }
  }, [activeIndex]);

  return (
    <div className="relative w-full h-[320px] md:h-[400px] bg-gradient-to-b from-[#0a0a0c] via-[#101017] to-[#0a0a0c] border border-white/5 rounded-lg overflow-hidden group">
      {/* Top HUD */}
      <div className="absolute top-4 left-4 z-10 font-mono text-[10px] tracking-widest text-[#00e5ff] uppercase flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-ping" />
        VIRTUAL RACK CANV-01 // ACTIVE CAPSULE
      </div>

      <div className="absolute top-4 right-4 z-10 font-mono text-[10px] text-white/50 uppercase">
        ITEM {activeIndex + 1} OF {GARMENTS.length}
      </div>

      {/* Canvas */}
      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing block" />

      {/* Bottom rack slider navigation */}
      <div className="absolute bottom-4 inset-x-4 flex justify-between items-center z-10 pointer-events-none">
        <button
          onClick={() => onSelectIndex(Math.max(0, activeIndex - 1))}
          className="pointer-events-auto bg-black/60 backdrop-blur border border-white/20 hover:border-[#00e5ff] text-white px-3 py-1 font-mono text-xs uppercase"
        >
          ← PREV
        </button>

        <div className="flex gap-1.5 pointer-events-auto">
          {GARMENTS.map((_, i) => (
            <button
              key={i}
              onClick={() => onSelectIndex(i)}
              className={`h-1.5 transition-all ${i === activeIndex ? 'w-6 bg-[#00e5ff]' : 'w-2 bg-white/20'}`}
              aria-label={`Select item ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => onSelectIndex(Math.min(GARMENTS.length - 1, activeIndex + 1))}
          className="pointer-events-auto bg-black/60 backdrop-blur border border-white/20 hover:border-[#00e5ff] text-white px-3 py-1 font-mono text-xs uppercase"
        >
          NEXT →
        </button>
      </div>
    </div>
  );
}
