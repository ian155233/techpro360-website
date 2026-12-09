import React, { useState, useMemo, useRef } from 'react';
import { ATTRACTIONS, Attraction, JEEPNEY_TOUR_STOPS } from '../data/attractions';
import { Navbar } from '../components/Navbar';
import { CityMapSvg } from '../components/CityMapSvg';
import { AttractionModal } from '../components/AttractionModal';
import { AttractionCard } from '../components/AttractionCard';
import { JeepneyTourTracker } from '../components/JeepneyTourTracker';
import { CityQuickFacts } from '../components/CityQuickFacts';
import { Compass, MapPin, Navigation, Sparkles, Phone, Mail, Globe } from 'lucide-react';

export const MapExplorerPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);
  const [hoveredAttractionId, setHoveredAttractionId] = useState<string | null>(null);
  const [activeTourIndex, setActiveTourIndex] = useState<number>(0);
  const [isTourPlaying, setIsTourPlaying] = useState<boolean>(false);

  const jeepneySectionRef = useRef<HTMLDivElement>(null);
  const mapSectionRef = useRef<HTMLDivElement>(null);

  // Filter attractions
  const filteredAttractions = useMemo(() => {
    return ATTRACTIONS.filter((spot) => {
      const matchCategory = selectedCategory === 'all' || spot.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery = 
        !q ||
        spot.name.toLowerCase().includes(q) ||
        spot.barangay.toLowerCase().includes(q) ||
        spot.tagline.toLowerCase().includes(q) ||
        spot.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  // Handle Jeepney tour auto-advance
  React.useEffect(() => {
    let interval: any;
    if (isTourPlaying) {
      interval = setInterval(() => {
        setActiveTourIndex((prev) => {
          const next = (prev + 1) % JEEPNEY_TOUR_STOPS.length;
          // Synchronize selected attraction if stop links to one
          const targetStop = JEEPNEY_TOUR_STOPS[next];
          const matched = ATTRACTIONS.find(a => a.id === targetStop.attractionId);
          if (matched) {
            setSelectedAttraction(matched);
          }
          return next;
        });
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isTourPlaying]);

  const handleSelectJeepneyStop = (idx: number) => {
    setActiveTourIndex(idx);
    const targetStop = JEEPNEY_TOUR_STOPS[idx];
    const matched = ATTRACTIONS.find(a => a.id === targetStop.attractionId);
    if (matched) {
      setSelectedAttraction(matched);
    }
  };

  const scrollToJeepney = () => {
    jeepneySectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMap = () => {
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onScrollToJeepney={scrollToJeepney}
      />

      {/* Main Interactive Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-10">
        
        {/* Hero Section Banner */}
        <section className="relative rounded-3xl overflow-hidden glass-panel border border-slate-800 p-6 sm:p-10 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-4">
              <Compass size={13} />
              DISCOVER SAN JOSE CITY • NUEVA ECIJA
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Interactive Tourist Map & Guide
            </h1>

            <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
              Explore the rich tapestry of Nueva Ecija’s northern jewel — from the crystal waters of <strong>Tayabo Nature Reserve</strong> and panoramic peaks of <strong>Diamond Park</strong>, to the sacred halls of <strong>St. Joseph Cathedral</strong> and the exhilarating colors of the <strong>Tanduyong Onion Festival</strong>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={scrollToMap}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-glow-emerald flex items-center gap-2"
              >
                <Compass size={16} />
                <span>Explore Map Pins</span>
              </button>

              <button
                onClick={scrollToJeepney}
                className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all flex items-center gap-2"
              >
                <Navigation size={15} />
                <span>Highway Tour Mode</span>
              </button>

              <span className="text-xs font-mono text-slate-400 ml-2 hidden sm:inline">
                Click any marker on the map to inspect full details & photos.
              </span>
            </div>
          </div>
        </section>

        {/* Interactive Map & Spotlight Section */}
        <section ref={mapSectionRef} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono text-amber-400 font-semibold tracking-wider uppercase">
                GEOGRAPHIC VECTOR MAP
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Cartographic Explorer of San Jose City
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Showing {filteredAttractions.length} of {ATTRACTIONS.length} attractions
            </div>
          </div>

          {/* SVG Map Canvas */}
          <CityMapSvg
            attractions={filteredAttractions}
            selectedAttraction={selectedAttraction}
            onSelectAttraction={(spot) => setSelectedAttraction(spot)}
            hoveredAttractionId={hoveredAttractionId}
            onHoverAttraction={setHoveredAttractionId}
            activeJeepneyStopIndex={activeTourIndex}
            isTourActive={isTourPlaying}
          />
        </section>

        {/* Jeepney Highway Tour Simulator */}
        <section ref={jeepneySectionRef} className="pt-2">
          <JeepneyTourTracker
            currentStopIndex={activeTourIndex}
            onSelectStopIndex={handleSelectJeepneyStop}
            isPlaying={isTourPlaying}
            onTogglePlay={() => setIsTourPlaying(!isTourPlaying)}
          />
        </section>

        {/* Attractions Directory Cards Grid */}
        <section className="space-y-6 pt-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono text-emerald-400 font-bold tracking-wider uppercase">
                DESTINATION DOSSIER
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Featured Tourist Attractions
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md">
              High-resolution photography, cultural backgrounds, and travel tips for San Jose City's most iconic landmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAttractions.map((spot) => (
              <AttractionCard
                key={spot.id}
                attraction={spot}
                isSelected={selectedAttraction?.id === spot.id}
                onSelect={(a) => setSelectedAttraction(a)}
                onHover={setHoveredAttractionId}
              />
            ))}
          </div>

          {filteredAttractions.length === 0 && (
            <div className="py-16 text-center rounded-3xl glass-panel border border-slate-800">
              <Compass size={40} className="mx-auto text-slate-600 mb-3" />
              <h3 className="text-lg font-bold text-slate-300">No destinations found</h3>
              <p className="text-xs text-slate-500 mt-1">Try clearing your search query or selecting "All Sights".</p>
              <button
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* City Facts & Heritage Section */}
        <CityQuickFacts />

      </main>

      {/* Selected Attraction Detail Modal */}
      <AttractionModal
        attraction={selectedAttraction}
        onClose={() => setSelectedAttraction(null)}
        onTakeJeepneyTour={scrollToJeepney}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-10 mt-16 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/assets/attractions/san_jose_seal.png" alt="San Jose Seal" className="w-9 h-9 object-contain" />
            <div>
              <p className="text-sm font-bold text-white">City Tourism Office of San Jose</p>
              <p className="text-[11px] text-slate-500">Province of Nueva Ecija, Central Luzon, Philippines</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[11px] font-mono">
            <span className="flex items-center gap-1.5 hover:text-white">
              <Phone size={13} className="text-amber-400" />
              <span>(044) 940-0000</span>
            </span>
            <span className="flex items-center gap-1.5 hover:text-white">
              <Mail size={13} className="text-emerald-400" />
              <span>tourism@sanjosecity.gov.ph</span>
            </span>
            <span className="flex items-center gap-1.5 hover:text-white">
              <Globe size={13} className="text-cyan-400" />
              <span>Maharlika Highway, KM 155</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
