import React from 'react';
import { useScroll } from './ScrollContext';
export function NumbersSection() {
  const { scrollY, viewportHeight } = useScroll();
  // Section starts at 100vh (viewportHeight)
  const sectionStart = viewportHeight;
  // Calculate relative progress through this section (0 to 1)
  // We start animating slightly before it comes fully into view
  const progress = Math.max(
    0,
    Math.min(
      1,
      (scrollY - (sectionStart - viewportHeight * 0.5)) / (
      viewportHeight * 1.5)
    )
  );
  // Parallax calculations for different elements
  const y1 = (1 - progress) * 200;
  const y2 = (1 - progress) * 400;
  const y3 = (1 - progress) * -150;
  const opacity1 = progress > 0.2 ? Math.min(1, (progress - 0.2) * 3) : 0;
  const opacity2 = progress > 0.4 ? Math.min(1, (progress - 0.4) * 3) : 0;
  const opacity3 = progress > 0.6 ? Math.min(1, (progress - 0.6) * 3) : 0;
  return (
    <section className="relative w-full h-screen bg-tree-black overflow-hidden">
      {/* Background texture/gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-tree-black via-[#111] to-tree-black"></div>

      {/* Stat 1: 38 Barangays */}
      <div
        className="absolute top-[18%] left-[5%] will-change-transform"
        style={{
          transform: `translate3d(0, ${y1}px, 0)`,
          opacity: opacity1
        }}>
        
        <h2 className="text-[11vw] leading-none font-serif text-amber-400 mix-blend-screen">
          38 BARANGAYS
        </h2>
        <p className="mt-4 ml-4 text-tree-white/70 font-sans tracking-wider max-w-sm text-sm uppercase font-light">
          Covering 185.99 km² of fertile alluvial plains, Talavera river basins, and mountain lookouts at the Caraballo foothills.
        </p>
      </div>

      {/* Stat 2: 80% Bulb Onion Harvest */}
      <div
        className="absolute top-[50%] right-[8%] text-right will-change-transform"
        style={{
          transform: `translate3d(0, ${y2}px, 0)`,
          opacity: opacity2
        }}>
        
        <h2 className="text-[16vw] leading-none font-serif text-tree-white/95">
          80<span className="text-[9vw]">%</span>
        </h2>
        <p className="mt-2 text-amber-400 font-mono tracking-widest text-xs uppercase">
          Of Central Luzon's premier bulb onion output harvested in San Jose City
        </p>
        <span className="text-[11px] font-mono text-tree-white/40 block mt-1">
          Honored annually at the Grand Tanduyong Festival
        </span>
      </div>

      {/* Stat 3: 150,000+ Hospitable Novo Ecijanos */}
      <div
        className="absolute bottom-[10%] left-[18%] will-change-transform"
        style={{
          transform: `translate3d(0, ${y3}px, 0)`,
          opacity: opacity3
        }}>
        
        <h2 className="text-[7.5vw] leading-none font-serif text-emerald-400/90">
          150,000+
        </h2>
        <p className="mt-1 text-tree-white/75 font-sans tracking-wide text-xs sm:text-sm max-w-[320px] font-light">
          Warm-hearted citizens, skilled agrarian innovators, and gracious hosts welcoming travelers along Asian Highway 26.
        </p>
      </div>
    </section>);

}