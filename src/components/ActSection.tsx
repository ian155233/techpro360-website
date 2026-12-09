import React from 'react';
import { useScroll } from './ScrollContext';
export function ActSection() {
  const { scrollY, viewportHeight } = useScroll();
  const sectionStart = viewportHeight * 7;
  // Progress from when section enters bottom of screen
  const progress = Math.max(
    0,
    Math.min(1, (scrollY - (sectionStart - viewportHeight)) / viewportHeight)
  );
  const textY = (1 - progress) * 100;
  const subY = (1 - progress) * 150;
  return (
    <section className="relative w-full min-h-screen bg-tree-white text-tree-black overflow-hidden flex flex-col items-center justify-center py-20 px-6 sm:px-12">
      <div
        className="text-center will-change-transform max-w-5xl mx-auto"
        style={{
          transform: `translate3d(0, ${textY}px, 0)`,
          opacity: progress > 0.2 ? 1 : 0,
          transition: 'opacity 0.8s ease-out'
        }}>
        
        <div className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-amber-600 mb-3 font-semibold">
          Your Next Central Luzon Destination
        </div>
        <h2 className="text-[12vw] sm:text-[10vw] leading-none font-serif tracking-tighter">
          VISIT SAN JOSE.
        </h2>
      </div>

      <div
        className="mt-8 max-w-xl text-center will-change-transform"
        style={{
          transform: `translate3d(0, ${subY}px, 0)`,
          opacity: progress > 0.4 ? 1 : 0,
          transition: 'opacity 0.8s ease-out 0.2s'
        }}>
        
        <p className="font-sans text-tree-black/75 text-base sm:text-lg font-light leading-relaxed">
          Whether you climb the mountain steps of Diamond Park, cruise the serene waters of Tayabo, or dance along the vibrant onion festivals — San Jose City welcomes you with heartfelt Novo Ecijano warmth.
        </p>

        {/* Travel Quick Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-8 text-left text-xs font-mono">
          <div className="p-3.5 rounded-2xl bg-black/5 border border-black/10">
            <span className="text-black/45 block text-[10px] uppercase">Route</span>
            <span className="font-bold text-black/90">AH26 Maharlika</span>
            <span className="block text-[10px] text-black/55 mt-0.5">155 km from Manila</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-black/5 border border-black/10">
            <span className="text-black/45 block text-[10px] uppercase">Best Season</span>
            <span className="font-bold text-emerald-700">Dec – May</span>
            <span className="block text-[10px] text-black/55 mt-0.5">Dry & Festive</span>
          </div>

          <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-black/5 border border-black/10">
            <span className="text-black/45 block text-[10px] uppercase">Tourism Office</span>
            <span className="font-bold text-amber-700">City Hall Plaza</span>
            <span className="block text-[10px] text-black/55 mt-0.5">Bonifacio St.</span>
          </div>
        </div>

        <div className="mt-10">
          <div className="w-[1px] h-16 bg-tree-black/20 mx-auto mb-6"></div>
          <span className="font-serif italic text-xl text-tree-black/60 block">
            Mabuhay ang Lungsod ng San Jose · Nueva Ecija
          </span>
          <span className="text-[11px] font-mono text-tree-black/40 tracking-widest uppercase block mt-1">
            The Golden Grain City
          </span>
        </div>
      </div>
    </section>);

}