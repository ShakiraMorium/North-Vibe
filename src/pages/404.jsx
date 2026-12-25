import Link from 'next/link';
import { Layout } from '../components/generals/layout.jsx';
import { SEO } from '../components/generals/seo.jsx';

export default function Custom404() {
  return (
    <>
      <SEO title="404 // SECTOR NOT FOUND" />
      <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#ff2a5f] block mb-2">
            ERROR 404 // NULL CO-ORDINATE
          </span>
          <h1 className="text-4xl md:text-7xl font-mono font-black uppercase text-white mb-6">
            SIGNAL LOST
          </h1>
          <p className="font-mono text-xs text-white/50 max-w-md mb-8">
            The requested technical capsule or archive sector does not exist or has been relocated.
          </p>
          <Link
            href="/"
            className="bg-[#00e5ff] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors"
          >
            RETURN TO BASE COMMAND
          </Link>
        </div>
      </Layout>
    </>
  );
}
