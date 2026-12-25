import { SITE_CONFIG } from '../../constants/site.js';

export function SiteFooter() {
  return (
    <footer className="w-full bg-[#070709] border-t border-white/5 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <h3 className="font-mono text-lg font-black tracking-widest uppercase text-white">
              {SITE_CONFIG.name}
            </h3>
            <p className="font-mono text-xs text-white/50 leading-relaxed max-w-xs">
              {SITE_CONFIG.description}
            </p>
            <p className="font-mono text-[10px] text-[#00e5ff]">
              LAT 64.1466° N / LON 21.9426° W
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">SYSTEM INDEX</h4>
            <ul className="space-y-2 font-mono text-xs">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/70 hover:text-[#00e5ff] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">COMMUNICATIONS</h4>
            <ul className="space-y-2 font-mono text-xs">
              {SITE_CONFIG.socials.map((soc) => (
                <li key={soc.platform}>
                  <a href={soc.url} target="_blank" rel="noreferrer" className="text-white/70 hover:text-[#00e5ff] transition-colors">
                    {soc.platform} [{soc.handle}]
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-white/40 uppercase tracking-widest mb-4">CLIENT SERVICE</h4>
            <p className="font-mono text-xs text-white/70 mb-2">
              Inquiries & Press:
            </p>
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="font-mono text-xs text-[#00e5ff] hover:underline">
              {SITE_CONFIG.supportEmail}
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="font-mono text-[10px] text-white/30 uppercase tracking-wider">
            © {new Date().getFullYear()} {SITE_CONFIG.name} CORP. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 font-mono text-[10px] text-white/30 uppercase">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF DISPATCH</a>
            <a href="#" className="hover:text-white transition-colors">AUTHENTICITY VERIFICATION</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
