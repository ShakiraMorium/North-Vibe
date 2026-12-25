import { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-20 bg-[#0e0e14] border-y border-white/10">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-2">
          FREQUENCY SUBSCRIPTION
        </span>
        <h2 className="text-2xl md:text-4xl font-mono font-black uppercase text-white mb-4">
          RECEIVE PRIORITY ACCESS TO DROP 05
        </h2>
        <p className="font-mono text-xs text-white/60 mb-8 max-w-lg mx-auto">
          Private keys dispatched 1 hour ahead of public releases. Zero promotional noise.
        </p>

        {status === 'success' ? (
          <div className="p-4 bg-emerald-950/40 border border-emerald-800 text-emerald-300 font-mono text-xs uppercase">
            COMMUNICATION CHANNEL ESTABLISHED. YOU ARE ON THE DISPATCH ROSTER.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER EMAIL ADDRESS..."
              required
              className="flex-1 bg-black/60 border border-white/20 focus:border-[#00e5ff] px-4 py-3 font-mono text-xs text-white uppercase placeholder:text-white/30 outline-none"
            />
            <button
              type="submit"
              className="bg-[#00e5ff] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors"
            >
              ENROLL
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
