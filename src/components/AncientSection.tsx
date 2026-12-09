import React from 'react';
import { useScroll } from './ScrollContext';
export function AncientSection() {
  const { scrollY, viewportHeight } = useScroll();
  const sectionStart = viewportHeight * 2;
  // Calculate relative progress through this section (0 to 1)
  const progress = Math.max(
    0,
    Math.min(
      1,
      (scrollY - (sectionStart - viewportHeight)) / (viewportHeight * 2)
    )
  );
  // Image parallax
  const imgY = (progress - 0.5) * 200;
  // Text parallax
  const textY = (progress - 0.5) * -300;
  const fragment1Y = (progress - 0.5) * 150;
  const fragment2Y = (progress - 0.5) * -100;
  return (
    <section className="relative w-full h-screen bg-[#0d0d0d] overflow-hidden flex items-center">
      {/* Massive Rotated Text */}
      <div
        className="absolute left-[-10vw] top-1/2 -translate-y-1/2 -rotate-90 origin-center z-0 will-change-transform opacity-20"
        style={{
          transform: `translate3d(0, ${textY}px, 0) rotate(-90deg)`
        }}>
        
        <h2 className="text-[17vw] leading-none font-serif text-tree-white whitespace-nowrap">
          KABARITAN
        </h2>
      </div>

      {/* Central Image Container */}
      <div className="relative w-full max-w-3xl mx-auto h-[70vh] z-10 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
        <div
          className="absolute inset-0 w-full h-[130%] -top-[15%] will-change-transform"
          style={{
            transform: `translate3d(0, ${imgY}px, 0)`,
            backgroundImage:
            'url("/assets/attractions/st_joseph_cathedral.webp")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} />
        
        {/* Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(13,13,13,1)] bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
        <div className="absolute bottom-6 left-6 text-xs font-mono text-amber-400/90 tracking-widest uppercase">
          Diocese Mother Church · St. Joseph Cathedral
        </div>
      </div>

      {/* Scattered Fragments */}
      <div
        className="absolute top-[20%] right-[10%] sm:right-[15%] z-20 max-w-[240px] will-change-transform"
        style={{
          transform: `translate3d(0, ${fragment1Y}px, 0)`,
          opacity: progress > 0.3 ? 1 : 0,
          transition: 'opacity 0.8s ease-out'
        }}>
        
        <p className="font-serif text-2xl text-amber-400 italic mb-2">
          Barrio Kabaritan (1894)
        </p>
        <p className="font-sans text-xs text-tree-white/70 tracking-widest uppercase leading-relaxed font-light">
          Named after the resilient wild "barit" marsh grass, settled by Ilocano pioneers who cultivated fertile rice fields under the guidance of Saint Joseph.
        </p>
      </div>

      <div
        className="absolute bottom-[14%] left-[10%] sm:left-[18%] z-20 max-w-[260px] will-change-transform"
        style={{
          transform: `translate3d(0, ${fragment2Y}px, 0)`,
          opacity: progress > 0.5 ? 1 : 0,
          transition: 'opacity 0.8s ease-out'
        }}>
        
        <div className="w-8 h-[1px] bg-amber-400/60 mb-3"></div>
        <p className="font-serif text-lg text-white mb-1">
          Chartered City (1969)
        </p>
        <p className="font-sans text-xs text-tree-white/75 font-light leading-relaxed">
          Elevated to cityhood on August 4, 1969 via Republic Act No. 6051. Today it serves as the vital trading gateway, educational center, and agrarian anchor of Northern Nueva Ecija.
        </p>
      </div>
    </section>);

}