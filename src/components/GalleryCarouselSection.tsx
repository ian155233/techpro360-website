import React, { useState, useEffect, useRef } from 'react';
import { useScroll } from './ScrollContext';
import { 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Mountain, 
  Play, 
  Pause 
} from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  image: string;
  location: string;
  stat: string;
  description: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'tayabo',
    title: 'Tayabo Nature Reserve & Eco-Dam',
    subtitle: 'Pristine Mountain Waters & Mahogany Canopies',
    category: 'Eco-Tourism & Watershed',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    image: '/assets/attractions/tayabo_reserve.jpg',
    location: 'Brgy. Tayabo · 8.5 km NE',
    stat: '180m ASL',
    description: 'A serene freshwater reservoir nestled against the Caraballo mountain foothills. Features wooden viewing decks, boating on clear mountain waters, and lush mahogany forest trails.'
  },
  {
    id: 'diamond-park',
    title: 'Diamond Park Hilltop Lookouts',
    subtitle: '100+ Stone Steps to Central Luzon Vistas',
    category: 'Lookout & Adventure',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    image: '/assets/attractions/diamond_park.jpg',
    location: 'Maharlika Highway Northern Gateway',
    stat: '290m ASL',
    description: 'Perched on the northern highway gateway connecting Nueva Ecija to Cagayan Valley. Climb stone steps through pine-scented trees to reach 360° summit viewing pavilions.'
  },
  {
    id: 'tanduyong-festival',
    title: 'Grand Tanduyong Festival',
    subtitle: 'Celebrating the Onion Capital of the Philippines',
    category: 'Cultural Pageantry',
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    image: '/assets/attractions/tanduyong_festival.jpg',
    location: 'Citywide Street Dance Route',
    stat: 'Annual April Fiesta',
    description: 'An electrifying annual celebration of thanksgiving for abundant harvests. Thousands of dancers in multi-layered, onion-inspired costumes fill the streets with rhythmic brass band pageantry.'
  },
  {
    id: 'st-joseph',
    title: 'St. Joseph the Worker Cathedral',
    subtitle: 'Venerable Mother Church of the Diocese',
    category: 'Faith & Heritage',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    image: '/assets/attractions/st_joseph_cathedral.webp',
    location: 'Bonifacio St., Poblacion',
    stat: 'Diocese Seat 1984',
    description: 'The spiritual heart of San Jose City with elegant brickwork architecture, soaring arched vaults, and a sacred prayer garden dedicated to Saint Joseph the Worker.'
  },
  {
    id: 'mt-williams',
    title: 'Mt. Williams Eco-Summit',
    subtitle: 'Adventurous Grassland Ridgeline Trails',
    category: 'Trekking & Wilderness',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    image: '/assets/attractions/mt_williams.jpg',
    location: 'Brgy. Sto. Niño Ridge',
    stat: '380m Elevation',
    description: 'Rolling grassland ridges offering brisk morning day treks, sweeping sunset views across the plains, and clear dark-sky camping beneath Caraballo stars.'
  },
  {
    id: 'palay-monument',
    title: 'The Golden Grain & Palay Monument',
    subtitle: 'Commemorating the Guardians of the Rice Granary',
    category: 'Civic Monument',
    badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    image: '/assets/attractions/palay_monument.jpg',
    location: 'Public Civic Plaza',
    stat: 'Agrarian Tribute',
    description: 'A monument honoring the hardworking farmers whose generational labor produces the staple rice that feeds Central Luzon and Metro Manila.'
  },
  {
    id: 'pagibang-damara',
    title: 'Pag-ibang Damara Landmark',
    subtitle: 'Historic Post-Harvest Shelter Tradition',
    category: 'Agrarian Heritage',
    badge: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    image: '/assets/attractions/pagibang_damara.jpg',
    location: 'Heritage Civic Zone',
    stat: 'May Harvest Fest',
    description: 'Commemorating the traditional nipa and bamboo shelters erected by farmers after harvesting crops to gather, feast, and give thanks as a unified community.'
  },
  {
    id: 'city-hall',
    title: 'San Jose City Hall & Illuminated Plaza',
    subtitle: 'The Vibrant Civic & Evening Hub',
    category: 'Civic Heart',
    badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    image: '/assets/attractions/city_hall_plaza.jpg',
    location: 'Central Poblacion Axis',
    stat: 'Modern Civic Center',
    description: 'Surrounded by illuminated dancing fountains, walking gardens, and evening night bazaars, the city hall grounds form the beloved community living room of San Jose.'
  }
];

export function GalleryCarouselSection() {
  const { scrollY, viewportHeight } = useScroll();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Section index 5: starts at 5 * viewportHeight
  const sectionStart = viewportHeight * 5;
  const progress = Math.max(
    0,
    Math.min(1, (scrollY - (sectionStart - viewportHeight * 0.7)) / (viewportHeight * 1.3))
  );

  // Parallax calculations on scroll
  const titleY = (1 - Math.min(1, progress * 1.6)) * 60;
  const carouselParallaxX = (progress - 0.5) * -40; // subtle horizontal drift tied to scroll
  const opacity = Math.min(1, Math.max(0.1, progress * 1.5));

  // Autoplay functionality
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }, 4500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const currentItem = GALLERY_ITEMS[currentIndex];

  return (
    <section 
      id="san-jose-gallery"
      className="relative w-full min-h-screen bg-tree-black text-tree-white py-20 px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col justify-center overflow-hidden border-t border-white/5"
    >
      {/* Background atmospheric ambient gradients */}
      <div className="absolute top-1/3 left-10 w-[600px] h-[600px] bg-amber-950/15 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-10 w-[700px] h-[500px] bg-emerald-950/20 blur-[150px] pointer-events-none rounded-full" />

      {/* Header Container with Scroll Parallax */}
      <div 
        className="relative z-10 max-w-7xl mx-auto w-full mb-10 will-change-transform"
        style={{
          transform: `translate3d(0, ${titleY}px, 0)`,
          opacity
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-amber-400 font-semibold">
                Visual Chronicles · Nueva Ecija
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-tree-white tracking-tight leading-tight">
              A Panoramic Journey <span className="italic font-light text-tree-brown">Across San Jose</span>
            </h2>
            
            <p className="font-sans text-tree-white/70 max-w-2xl text-xs sm:text-sm md:text-base mt-2 font-light leading-relaxed">
              Experience the natural sanctuaries, hilltop panoramas, historic cathedrals, and dynamic onion harvest festivals that define the soul of the Golden Grain City.
            </p>
          </div>

          {/* Carousel Controls & Slide Counter */}
          <div className="flex items-center gap-4 self-start md:self-auto">
            <div className="text-xs font-mono text-tree-white/60">
              <span className="text-amber-400 font-bold text-sm">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span className="mx-1.5 text-white/30">/</span>
              <span>{String(GALLERY_ITEMS.length).padStart(2, '0')}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 hover:border-white/30 transition-all backdrop-blur-md active:scale-95"
                title="Previous Slide"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-3 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 hover:border-white/30 transition-all backdrop-blur-md active:scale-95"
                title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>

              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-white/5 hover:bg-white/15 text-white border border-white/10 hover:border-white/30 transition-all backdrop-blur-md active:scale-95"
                title="Next Slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Carousel Stage */}
      <div 
        className="relative z-10 max-w-7xl mx-auto w-full will-change-transform"
        style={{
          transform: `translate3d(${carouselParallaxX}px, 0, 0)`
        }}
      >
        {/* Featured Main Slide */}
        <div className="relative w-full h-[60vh] sm:h-[68vh] rounded-3xl overflow-hidden border border-white/15 shadow-2xl group bg-slate-950">
          {/* Background Image with Smooth Crossfade */}
          <img 
            key={currentItem.id}
            src={currentItem.image} 
            alt={currentItem.title}
            className="w-full h-full object-cover transition-all duration-1000 transform group-hover:scale-105"
          />

          {/* Cinematic Vignette Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-transparent hidden md:block" />

          {/* Top Badges */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
            <span className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase border backdrop-blur-md ${currentItem.badge}`}>
              {currentItem.category}
            </span>

            <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-mono text-slate-200">
              <Mountain size={13} className="text-emerald-400" />
              <span>{currentItem.stat}</span>
            </div>
          </div>

          {/* Bottom Captions & Narrative */}
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 z-20 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-2">
              <MapPin size={13} />
              <span>{currentItem.location}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-serif text-white font-medium leading-tight mb-2 drop-shadow-md">
              {currentItem.title}
            </h3>

            <p className="text-xs sm:text-sm font-sans text-amber-200/90 font-light italic mb-3">
              "{currentItem.subtitle}"
            </p>

            <p className="text-xs sm:text-sm font-sans text-tree-white/80 max-w-2xl font-light leading-relaxed line-clamp-2 sm:line-clamp-3">
              {currentItem.description}
            </p>
          </div>
        </div>

        {/* Slide Thumbnail Preview Rail */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 mt-5">
          {GALLERY_ITEMS.map((item, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`group relative h-20 sm:h-24 rounded-2xl overflow-hidden border transition-all duration-300 text-left ${
                  isActive 
                    ? 'ring-2 ring-amber-400 border-amber-400 scale-[1.04] shadow-[0_0_20px_rgba(245,158,11,0.35)]' 
                    : 'border-white/10 opacity-55 hover:opacity-100 hover:border-white/30'
                }`}
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-1.5 left-2 right-2 text-[10px] font-mono font-medium truncate text-white">
                  {idx + 1}. {item.title.split(' ')[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Progress Bar */}
        <div className="w-full bg-white/10 h-1 rounded-full mt-6 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full transition-all duration-500 rounded-full"
            style={{
              width: `${((currentIndex + 1) / GALLERY_ITEMS.length) * 100}%`
            }}
          />
        </div>
      </div>
    </section>
  );
}
