import { useState } from 'react';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch {
      alert('Transmission failed. Please check network.');
    }
  };

  return (
    <section id="contact" className="py-20 max-w-3xl mx-auto px-4 md:px-8">
      <div className="text-center mb-10">
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-2">
          TRANSMISSION
        </span>
        <h2 className="text-2xl md:text-4xl font-mono font-black uppercase text-white">
          STUDIO INQUIRIES & PRESS
        </h2>
      </div>

      {submitted ? (
        <div className="p-6 bg-[#121217] border border-[#00e5ff]/40 text-center font-mono text-xs text-[#00e5ff] uppercase">
          MESSAGE RECEIVED BY NORTH VIBE COMMAND. WE WILL RESPOND WITHIN 24 HOURS.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="OPERATOR NAME"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-[#121217] border border-white/10 focus:border-[#00e5ff] p-3 font-mono text-xs text-white uppercase outline-none"
            />
            <input
              type="email"
              placeholder="DIRECT EMAIL"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-[#121217] border border-white/10 focus:border-[#00e5ff] p-3 font-mono text-xs text-white uppercase outline-none"
            />
          </div>
          <textarea
            placeholder="INQUIRY DISPATCH / DETAILS..."
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-[#121217] border border-white/10 focus:border-[#00e5ff] p-3 font-mono text-xs text-white uppercase outline-none"
          />
          <button
            type="submit"
            className="w-full bg-white hover:bg-[#00e5ff] text-black font-mono text-xs font-bold uppercase tracking-widest py-3.5 transition-colors"
          >
            DISPATCH MESSAGE
          </button>
        </form>
      )}
    </section>
  );
}
