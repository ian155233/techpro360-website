import React from 'react';
import { useScroll } from './ScrollContext';
export function CanopySection() {
  const { scrollY, viewportHeight } = useScroll();
  const sectionStart = viewportHeight * 3;
  // Progress from when section enters bottom of screen to when it leaves top
  const progress = Math.max(
    0,
    Math.min(
      1,
      (scrollY - (sectionStart - viewportHeight)) / (viewportHeight * 2)
    )
  );
  // Parallax values
  const bgY = (progress - 0.5) * 300;
  const textY = (progress - 0.5) * -150;
  const descY = (progress - 0.5) * 100;
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Full bleed background */}
      <div
        className="absolute inset-0 w-full h-[130%] -top-[15%] will-change-transform"
        style={{
          transform: `translate3d(0, ${bgY}px, 0)`,
          backgroundImage:
          'url("/assets/attractions/tayabo_reserve.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        
        {/* Emerald dark overlay */}
        <div className="absolute inset-0 bg-[#06140c]/65 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-tree-black via-transparent to-tree-black/80"></div>
      </div>

      {/* Massive Monumental Sanctuary Title */}
      <div
        className="absolute z-10 w-full flex flex-col justify-center items-center pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${textY}px, 0)`
        }}>
        
        <h2 className="text-[20vw] leading-none font-serif text-tree-white/90 tracking-tighter mix-blend-overlay">
          TAYABO
        </h2>
        <span className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-emerald-400 -mt-2">
          Sanctuary & Eco-Dam · 180m Elevation
        </span>
      </div>

      {/* Atmospheric Description Card */}
      <div
        className="absolute z-20 bottom-[18%] right-[8%] sm:right-[10%] max-w-lg will-change-transform bg-tree-black/40 backdrop-blur-md p-6 sm:p-7 rounded-2xl border border-white/10 shadow-2xl"
        style={{
          transform: `translate3d(0, ${descY}px, 0)`,
          opacity: progress > 0.4 ? 1 : 0,
          transition: 'opacity 1s ease-out'
        }}>
        <div className="flex items-center gap-2 mb-2 text-xs font-mono text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Caraballo Watershed Sanctuary</span>
        </div>
        <p className="font-sans text-tree-white/90 text-xs sm:text-sm leading-relaxed font-light">
          Tucked into the northeastern foothills, the Tayabo Nature Reserve protects over 100 hectares of freshwater reservoir, wooden eco-viewing decks, and dense mahogany canopies. A tranquil haven where mountain air and forest canopies cool the valley.
        </p>
      </div>
    </section>);

}