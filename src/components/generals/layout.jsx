import { useState } from 'react';
import { SiteHeader } from '../landing/site-header.jsx';
import { SiteFooter } from '../landing/site-footer.jsx';
import { Bag } from '../landing/bag.jsx';
import { MobileMenu } from '../landing/mobile-menu.jsx';

export function Layout({ children, onOpenViewer }) {
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f4f4f7] flex flex-col font-sans selection:bg-[#00e5ff] selection:text-black">
      <SiteHeader
        onOpenBag={() => setIsBagOpen(true)}
        onOpenMenu={() => setIsMobileMenuOpen(true)}
      />
      
      <main className="flex-1 w-full relative">
        {children}
      </main>

      <SiteFooter />

      {/* Slide-out Cart/Bag */}
      <Bag isOpen={isBagOpen} onClose={() => setIsBagOpen(false)} />

      {/* Mobile Navigation */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </div>
  );
}
