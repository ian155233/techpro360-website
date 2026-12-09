import React, { useState, useMemo } from 'react';
import { ATTRACTIONS, Attraction } from '../data/attractions';
import { CityMapSvg } from './CityMapSvg';
import { AttractionModal } from './AttractionModal';
import { useScroll } from './ScrollContext';
import { 
  MapPin, 
  Mountain, 
  Compass, 
  Navigation, 
  ArrowUpRight 
} from 'lucide-react';

export function CityMapSection() {
  const { scrollY, viewportHeight } = useScroll();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(ATTRACTIONS[0]);
  const [hoveredAttractionId, setHoveredAttractionId] = useState<string | null>(null);
  const [modalAttraction, setModalAttraction] = useState<Attraction | null>(null);

  // Section index 6: starts at 6 * viewportHeight
  const sectionStart = viewportHeight * 6;
  const progress = Math.max(
    0,
    Math.min(1, (scrollY - (sectionStart - viewportHeight * 0.7)) / (viewportHeight * 1.2))
  );

  // Parallax subtle shifts
  const headerY = (1 - Math.min(1, progress * 1.5)) * 60;
  const opacity = Math.min(1, Math.max(0.05, progress * 1.4));

  // Filtered attractions
  const filteredAttractions = useMemo(() => {
    if (selectedCategory === 'all') return ATTRACTIONS;
    return ATTRACTIONS.filter(spot => spot.category === selectedCategory);
  }, [selectedCategory]);

  const categories = [
    { id: 'all', label: 'All Destinations', count: ATTRACTIONS.length },
    { id: 'nature', label: 'Eco & Nature', count: ATTRACTIONS.filter(a => a.category === 'nature').length },
    { id: 'adventure', label: 'Lookout & Trek', count: ATTRACTIONS.filter(a => a.category === 'adventure').length },
    { id: 'heritage', label: 'Heritage & Faith', count: ATTRACTIONS.filter(a => a.category === 'heritage').length },
    { id: 'festival', label: 'Festival & Civic', count: ATTRACTIONS.filter(a => a.category === 'festival' || a.category === 'commerce').length },
  ];

  const handleSelectSpot = (spot: Attraction) => {
    setSelectedAttraction(spot);
  };

  return (
    <section 
      id="san-jose-city-map"
      className="relative w-full min-h-screen bg-tree-black text-tree-white py-16 px-4 sm:px-6 md:px-12 lg:px-16 flex flex-col justify-center overflow-hidden border-t border-white/5"
    >
      {/* Background radial atmosphere */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-emerald-950/20 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-950/15 blur-[120px] pointer-events-none rounded-full" />

      {/* Header Container with Parallax Fade */}
      <div 
        className="relative z-10 max-w-7xl mx-auto w-full mb-8 will-change-transform"
        style={{
          transform: `translate3d(0, ${headerY}px, 0)`,
          opacity
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-emerald-400 font-semibold">
                San Jose City, Nueva Ecija · Cartography
              </span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-tree-white tracking-tight leading-tight">
              Tourist Spots <span className="italic font-light text-tree-brown">&</span> Nature Sanctuaries
            </h2>
            
            <p className="font-sans text-tree-white/70 max-w-2xl text-sm sm:text-base mt-2 font-light leading-relaxed">
              From the pristine water reservoirs and mahogany canopies of Tayabo to the 100 stone steps of Diamond Park, explore all premier destinations across the Golden Grain Gateway.
            </p>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 self-start md:self-auto">
            <Compass size={18} className="text-amber-400" />
            <div className="text-xs font-mono">
              <span className="text-white font-bold">{ATTRACTIONS.length}</span> Landmarks 
              <span className="mx-2 text-white/30">|</span>
              <span className="text-emerald-400 font-bold">15.79° N</span>, 120.99° E
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider whitespace-nowrap transition-all duration-300 flex items-center gap-2 border ${
                  isActive 
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.35)]' 
                    : 'bg-white/5 text-tree-white/70 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-tree-white/60'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map & Detail Panel Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* SVG Interactive Map Card (7 Cols) */}
        <div className="lg:col-span-8 bg-[#090e17]/90 rounded-3xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md">
          {/* Map Top Bar */}
          <div className="px-5 py-3.5 bg-slate-950/80 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Navigation size={14} className="text-amber-400" />
              <span className="text-xs font-mono tracking-wider uppercase text-tree-white/80">
                Vector Geographic Map · San Jose City
              </span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400/90 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Interactive: Click Pins to Inspect</span>
            </div>
          </div>

          {/* Map SVG Canvas */}
          <div className="p-2 sm:p-4 relative">
            <CityMapSvg
              attractions={filteredAttractions}
              selectedAttraction={selectedAttraction}
              onSelectAttraction={handleSelectSpot}
              hoveredAttractionId={hoveredAttractionId}
              onHoverAttraction={setHoveredAttractionId}
              activeJeepneyStopIndex={null}
              isTourActive={false}
            />
          </div>

          {/* Map Footer Helper */}
          <div className="px-5 py-3 bg-slate-950/60 border-t border-white/5 flex flex-wrap items-center justify-between text-[11px] font-mono text-tree-white/50 gap-2">
            <div>Pan with drag · Use map buttons to zoom & switch themes</div>
            <div className="text-amber-400">Asian Highway 26 (Maharlika) Axis</div>
          </div>
        </div>

        {/* Selected Spot Spotlight Card (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {selectedAttraction ? (
            <div className="bg-[#0f172a]/80 rounded-3xl border border-white/15 p-5 backdrop-blur-md shadow-2xl flex flex-col justify-between">
              {/* Image Preview with Badges */}
              <div className="relative h-52 sm:h-56 w-full rounded-2xl overflow-hidden mb-4 group">
                <img 
                  src={selectedAttraction.image} 
                  alt={selectedAttraction.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Category Badge */}
                <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border backdrop-blur-md ${selectedAttraction.badgeBg}`}>
                  {selectedAttraction.categoryLabel}
                </span>

                {/* Barangay Tag */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-1 rounded-md bg-black/70 text-slate-200 border border-white/10 flex items-center gap-1 backdrop-blur-md">
                    <MapPin size={11} className="text-amber-400" />
                    {selectedAttraction.barangay}
                  </span>
                  <span className="px-2 py-1 rounded-md bg-black/70 text-emerald-300 border border-white/10 flex items-center gap-1 backdrop-blur-md">
                    <Mountain size={11} />
                    {selectedAttraction.elevation}
                  </span>
                </div>
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="text-xl sm:text-2xl font-serif text-white font-medium leading-snug">
                  {selectedAttraction.name}
                </h3>
                <p className="text-xs font-sans text-amber-300/90 font-light mt-1 italic">
                  "{selectedAttraction.tagline}"
                </p>

                <p className="text-xs font-sans text-tree-white/70 mt-3 line-clamp-3 leading-relaxed">
                  {selectedAttraction.description}
                </p>
              </div>

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 gap-2 my-4 pt-3 border-t border-white/10 text-[11px] font-mono">
                <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                  <span className="text-tree-white/40 block mb-0.5">Distance</span>
                  <span className="text-slate-200 font-semibold">{selectedAttraction.distanceFromCenter}</span>
                </div>
                <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                  <span className="text-tree-white/40 block mb-0.5">Admission</span>
                  <span className="text-emerald-400 font-semibold">{selectedAttraction.admission}</span>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="mb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-tree-white/40 block mb-1.5">
                  Top Highlights
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedAttraction.highlights.slice(0, 3).map((h, i) => (
                    <span 
                      key={i}
                      className="px-2 py-1 rounded-md bg-white/5 text-[11px] font-sans text-tree-white/80 border border-white/5"
                    >
                      • {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button: Open Modal */}
              <button
                onClick={() => setModalAttraction(selectedAttraction)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 group"
              >
                <span>View Full Travel Dossier</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="bg-white/5 rounded-3xl border border-white/10 p-8 text-center text-tree-white/50 flex flex-col items-center justify-center h-full min-h-[300px]">
              <MapPin size={32} className="mb-3 text-amber-400/50" />
              <p className="text-sm font-sans">Select a tourist spot from the map or list to preview details.</p>
            </div>
          )}

          {/* Quick List of Remaining Spots */}
          <div className="bg-slate-950/60 rounded-2xl border border-white/10 p-3 max-h-52 overflow-y-auto scrollbar-thin">
            <span className="text-[10px] font-mono uppercase tracking-wider text-tree-white/50 px-2 block mb-2">
              Browse Spots in Category ({filteredAttractions.length})
            </span>
            <div className="space-y-1">
              {filteredAttractions.map((spot) => {
                const isCurrent = selectedAttraction?.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    onClick={() => handleSelectSpot(spot)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-sans flex items-center justify-between transition-colors ${
                      isCurrent 
                        ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30' 
                        : 'text-tree-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{spot.name}</span>
                    <span className="text-[10px] font-mono text-tree-white/40 shrink-0 ml-2">
                      {spot.barangay.replace('Barangay ', 'Brgy. ')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Full Modal Dossier */}
      {modalAttraction && (
        <AttractionModal
          attraction={modalAttraction}
          onClose={() => setModalAttraction(null)}
        />
      )}
    </section>
  );
}
