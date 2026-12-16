import React from 'react';
import { useScroll } from './ScrollContext';
export function HeroSection() {
  const { scrollY, viewportHeight } = useScroll();
  // Calculate parallax offsets based on scroll position
  // This section is at the top, so it starts at scrollY = 0
  const bgY = scrollY * 0.5; // Background moves slower
  const textY = scrollY * -0.2; // Text moves slightly up relative to scroll
  const subTextY = scrollY * 0.8; // Subtext moves faster down
  // Fade out as we scroll down
  const opacity = Math.max(0, 1 - scrollY / (viewportHeight * 0.8));
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 w-full h-[120%] -top-[10%] will-change-transform"
        style={{
          transform: `translate3d(0, ${bgY}px, 0)`,
          backgroundImage:
          'url("/assets/attractions/diamond_park.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%'
        }}>
        
        {/* Dark overlay for mood */}
        <div className="absolute inset-0 bg-gradient-to-b from-tree-black/60 via-tree-black/45 to-tree-black/80 mix-blend-multiply"></div>
      </div>

      {/* Top Location Kicker */}
      <div 
        className="absolute top-[72px] sm:top-[78px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md will-change-transform whitespace-nowrap"
        style={{
          opacity: Math.max(0, 1 - scrollY / (viewportHeight * 0.4))
        }}
      >
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
        <span className="text-[11px] font-mono tracking-[0.25em] text-tree-white/90 uppercase font-semibold">
          Nueva Ecija, Philippines · 15.79° N, 120.99° E
        </span>
      </div>

      {/* Massive Monumental City Title */}
      <div
        className="relative z-10 w-full -mt-12 sm:-mt-16 flex flex-col justify-center items-center pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${textY}px, 0)`,
          opacity
        }}>
        
        <h1 className="text-[19vw] lg:text-[21vw] leading-none font-serif text-tree-white tracking-tighter mix-blend-overlay opacity-90 text-center select-none mb-2 sm:mb-3">
          SAN JOSE
        </h1>
        <div className="text-xs sm:text-sm md:text-base font-mono uppercase tracking-[0.4em] text-amber-400/90 mt-2 sm:mt-3">
          The Golden Grain City
        </div>
      </div>

      {/* Scattered Narrative Subtitle */}
      <div
        className="absolute z-20 top-[68%] left-[8%] md:left-[10%] max-w-md will-change-transform"
        style={{
          transform: `translate3d(0, ${subTextY}px, 0)`,
          opacity: Math.max(0, opacity - 0.2)
        }}>
        
        <p className="font-sans text-tree-white/85 text-sm sm:text-base md:text-lg tracking-wider uppercase font-light leading-relaxed">
          Gateway to the Caraballo Range <br />
          <span className="text-tree-white/50 text-xs sm:text-sm font-normal lowercase tracking-normal">
            Where lush freshwater reservoirs, mountain lookouts, and onion granaries meet Central Luzon warmth.
          </span>
        </p>
      </div>

      {/* Elevation & Foundation Badge */}
      <div
        className="absolute z-20 top-[68%] right-[8%] md:right-[10%] max-w-xs text-right hidden sm:block will-change-transform"
        style={{
          transform: `translate3d(0, ${subTextY}px, 0)`,
          opacity: Math.max(0, opacity - 0.2)
        }}>
        <div className="text-xs font-mono text-emerald-400 tracking-widest uppercase">Elevation: 110m – 380m ASL</div>
        <div className="text-xs font-mono text-tree-white/60 tracking-wider mt-1">Onion Capital of the Philippines</div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 will-change-transform z-20"
        style={{
          opacity: Math.max(0, 1 - scrollY / 200)
        }}>
        
        <span className="text-[10px] uppercase tracking-[0.3em] text-tree-white/50 font-mono">
          Scroll To Explore
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-amber-400/70 to-transparent"></div>
      </div>
    </section>);

}