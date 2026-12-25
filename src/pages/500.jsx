import { Layout } from '../components/generals/layout.jsx';
import { SEO } from '../components/generals/seo.jsx';

export default function Custom500() {
  return (
    <>
      <SEO title="500 // SYSTEM MALFUNCTION" />
      <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#ff2a5f] block mb-2">
            ERROR 500 // INTERNAL OVERHEAT
          </span>
          <h1 className="text-4xl md:text-7xl font-mono font-black uppercase text-white mb-6">
            SYSTEM CORE FAILURE
          </h1>
          <p className="font-mono text-xs text-white/50 max-w-md mb-8">
            An unexpected glitch occurred in the dispatch pipeline. Engineering teams notified.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="border border-white/20 hover:border-[#00e5ff] text-white hover:text-[#00e5ff] font-mono text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors"
          >
            REBOOT SYSTEM
          </button>
        </div>
      </Layout>
    </>
  );
}
