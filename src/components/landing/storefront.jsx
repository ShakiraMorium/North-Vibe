import { useState } from 'react';
import { RackCanvas } from './rack-canvas.jsx';
import { InfoPanel } from './info-panel.jsx';
import { DropSection } from './drop-section.jsx';
import { ShopSection } from './shop-section.jsx';
import { LookbookSection } from './lookbook-section.jsx';
import { StorySection } from './story-section.jsx';
import { MarqueeBand } from './marquee-band.jsx';
import { NewsletterSection } from './newsletter-section.jsx';
import { ContactSection } from './contact-section.jsx';
import { ViewerOverlay } from './viewer-overlay.jsx';
import { GARMENTS } from '../../constants/garments.js';
import { shop } from '../../lib/shop.js';

export function Storefront() {
  const [activeRackIndex, setActiveRackIndex] = useState(0);
  const [inspectedGarment, setInspectedGarment] = useState(null);

  const currentGarment = GARMENTS[activeRackIndex];

  const handleAddToBag = (garment) => {
    shop.addItem(garment);
    alert(`Added "${garment.name}" to your dispatch bag.`);
  };

  return (
    <div className="w-full">
      {/* Hero / Rack Visualizer Section */}
      <section id="rack" className="max-w-7xl mx-auto px-4 md:px-8 pt-8 pb-16">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#00e5ff] block mb-1">
              ARCHITECTURAL STREETWEAR // 2026
            </span>
            <h1 className="text-3xl md:text-6xl font-mono font-black uppercase text-white tracking-tight">
              NORTH VIBE
            </h1>
          </div>
          <p className="hidden md:block font-mono text-xs text-white/50 text-right max-w-xs">
            SELECT SILHOUETTE FROM VIRTUAL RACK TO INSPECT TEXTILE ARCHITECTURE
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="lg:col-span-2">
            <RackCanvas
              activeIndex={activeRackIndex}
              onSelectIndex={setActiveRackIndex}
            />
          </div>
          <div>
            <InfoPanel
              garment={currentGarment}
              onAddToBag={handleAddToBag}
              onOpenInspect={(g) => setInspectedGarment(g)}
            />
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <MarqueeBand />

      {/* Limited Drop Section */}
      <DropSection
        garments={GARMENTS}
        onAddToBag={handleAddToBag}
        onOpenInspect={(g) => setInspectedGarment(g)}
      />

      {/* Catalog / Shop Section */}
      <ShopSection
        garments={GARMENTS}
        onAddToBag={handleAddToBag}
        onOpenInspect={(g) => setInspectedGarment(g)}
      />

      {/* Editorial Lookbook */}
      <LookbookSection />

      {/* Brand Manifesto */}
      <StorySection />

      {/* Newsletter */}
      <NewsletterSection />

      {/* Contact */}
      <ContactSection />

      {/* Modal Inspector */}
      <ViewerOverlay
        isOpen={!!inspectedGarment}
        garment={inspectedGarment}
        onClose={() => setInspectedGarment(null)}
      />
    </div>
  );
}
