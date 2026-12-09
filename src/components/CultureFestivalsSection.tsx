import React, { useState } from 'react';
import { useScroll } from './ScrollContext';
import { Calendar, ChevronRight, Award } from 'lucide-react';

interface FestivalCard {
  id: string;
  name: string;
  kicker: string;
  season: string;
  tagline: string;
  image: string;
  badge: string;
  badgeColor: string;
  description: string;
  highlights: string[];
}

const FESTIVAL_DATA: FestivalCard[] = [
  {
    id: 'tanduyong',
    name: 'Tanduyong Festival',
    kicker: 'Annual City Fiesta · Onion Harvest Pageantry',
    season: 'Every 4th Monday of April',
    tagline: 'The rhythm and vibrant soul of the Onion Capital of the Philippines.',
    image: '/assets/attractions/tanduyong_festival.jpg',
    badge: 'Premier Cultural Festival',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    description: 'Named after the prized native bulb onion ("tanduyong"), this internationally recognized harvest celebration fills the avenues with thousands of energetic street dancers wearing multi-layered costumes shaped like onions and golden rice stalks.',
    highlights: [
      'Street Dancing & Float Pageantry Competition',
      'Giant Onion & Agricultural Product Showcase',
      'Brass Band Battles & Evening Street Parties',
      'Patronal Feast of Saint Joseph the Worker'
    ]
  },
  {
    id: 'damara',
    name: 'Pag-ibang Damara Festival',
    kicker: 'Communal Thanksgiving · Ancestral Tradition',
    season: 'Annually during May Post-Harvest',
    tagline: 'Honoring the historic bamboo shelters of generational farmers.',
    image: '/assets/attractions/pagibang_damara.jpg',
    badge: 'Agrarian Heritage Tradition',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    description: 'In historical times, farmers built temporary thatch shelters called "Damara" across the fields to rest during harvest. Once the palay was safely threshed, families and neighbors gathered inside the damara to share feasts, songs, and thanksgiving.',
    highlights: [
      'Authentic Bamboo & Thatch Damara Village',
      'Traditional Palay Threshing & Folk Games',
      'Bayanihan Community Sharing Banquet',
      'Oral History & Heritage Storytelling'
    ]
  },
  {
    id: 'gastronomy',
    name: 'Flavors of the Golden Grain',
    kicker: 'Culinary Heritage · Local Produce & Delicacies',
    season: 'Available Year-Round',
    tagline: 'From fragrant shallot jams to creamy carabao dairy delights.',
    image: '/assets/attractions/palay_monument.jpg',
    badge: 'Gastronomy & Farm Crafts',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    description: 'San Jose City delights visitors with unique agricultural gastronomy. Taste locally made Tanduyong sweet shallot jams, crisp golden onion rings, rich Carabao milk pastillas, and steaming native Novo Ecijano rice specialties.',
    highlights: [
      'Carabao Milk Pastillas & Fresh Kesong Puti',
      'Sweet Pickled Tanduyong Shallots & Crisps',
      'Premium Dinorado & Sinandomeng Rice Varietals',
      'Central Public Market Morning Food Walks'
    ]
  }
];

export function CultureFestivalsSection() {
  const { scrollY, viewportHeight } = useScroll();
  const [activeTab, setActiveTab] = useState<number>(0);

  // Section index 4: starts at 4 * viewportHeight
  const sectionStart = viewportHeight * 4;
  const progress = Math.max(
    0,
    Math.min(1, (scrollY - (sectionStart - viewportHeight * 0.7)) / (viewportHeight * 1.3))
  );

  // Parallax subtle vertical offsets
  const headerY = (1 - Math.min(1, progress * 1.6)) * 50;
  const opacity = Math.min(1, Math.max(0.1, progress * 1.5));

  const activeFestival = FESTIVAL_DATA[activeTab];

  return (
    <section 
      id="san-jose-culture"
      className="relative w-full min-h-screen bg-[#070b12] text-tree-white py-20 px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col justify-center overflow-hidden border-t border-white/5"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-[700px] h-[700px] bg-rose-950/15 blur-[170px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 left-1/4 w-[600px] h-[500px] bg-amber-950/20 blur-[150px] pointer-events-none rounded-full" />

      {/* Header Container with Parallax Fade */}
      <div 
        className="relative z-10 max-w-7xl mx-auto w-full mb-12 will-change-transform"
        style={{
          transform: `translate3d(0, ${headerY}px, 0)`,
          opacity
        }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400 animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-[0.25em] text-rose-400 font-semibold">
                Living Culture & Agrarian Celebrations
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-tree-white tracking-tight leading-tight">
              Festivals of Harvest <span className="italic font-light text-amber-400">&</span> Gratitude
            </h2>
            
            <p className="font-sans text-tree-white/70 max-w-2xl text-xs sm:text-sm md:text-base mt-2 font-light leading-relaxed">
              Explore the cultural heart of San Jose City — from the internationally renowned street dances of the Tanduyong Festival to the ancestral agrarian tradition of the Pag-ibang Damara.
            </p>
          </div>

          {/* Tab Switcher Pills */}
          <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md self-start md:self-auto">
            {FESTIVAL_DATA.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 ${
                  activeTab === idx 
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/30' 
                    : 'text-tree-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Culture Spotlight Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Large Visual Photography Showcase (7 Cols) */}
        <div className="lg:col-span-7 relative h-[440px] sm:h-[500px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl group bg-slate-950">
          <img 
            key={activeFestival.id}
            src={activeFestival.image} 
            alt={activeFestival.name}
            className="w-full h-full object-cover transition-all duration-700 transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
          
          {/* Top Badges */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
            <span className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase border backdrop-blur-md ${activeFestival.badgeColor}`}>
              {activeFestival.badge}
            </span>
            <div className="flex items-center gap-1.5 bg-black/60 px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono text-amber-300 backdrop-blur-md">
              <Calendar size={13} />
              <span>{activeFestival.season}</span>
            </div>
          </div>

          {/* Bottom Card Summary */}
          <div className="absolute bottom-6 left-6 right-6 z-20">
            <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium mb-1 drop-shadow-md">
              {activeFestival.name}
            </h3>
            <p className="text-xs sm:text-sm font-sans text-amber-200/90 font-light italic">
              "{activeFestival.tagline}"
            </p>
          </div>
        </div>

        {/* Narrative & Highlights Details (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-[#0e1422]/90 rounded-3xl border border-white/10 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-mono text-amber-400">
              <Award size={15} />
              <span className="uppercase tracking-widest">{activeFestival.kicker}</span>
            </div>

            <h4 className="text-xl sm:text-2xl font-serif text-white font-medium leading-snug">
              {activeFestival.name}
            </h4>

            <p className="text-xs sm:text-sm font-sans text-tree-white/75 mt-3 leading-relaxed font-light">
              {activeFestival.description}
            </p>
          </div>

          {/* Highlights List */}
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-tree-white/40 block mb-3">
              Cultural Hallmarks & Traditions
            </span>
            <div className="space-y-2.5">
              {activeFestival.highlights.map((h, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/5 border border-white/5 text-xs font-sans text-tree-white/85"
                >
                  <ChevronRight size={14} className="text-amber-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tab Quick Navigation */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-tree-white/50">
            <span>Explore Next Celebration</span>
            <button
              onClick={() => setActiveTab((prev) => (prev + 1) % FESTIVAL_DATA.length)}
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 transition-colors"
            >
              <span>Next Feature</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
