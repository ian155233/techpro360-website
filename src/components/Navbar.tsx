import React, { useState, useEffect, useRef } from 'react';
import { useScroll } from './ScrollContext';
import { MapPin, Menu, X, ArrowUpRight, ChevronDown, Building2 } from 'lucide-react';

const VISIT_HOTELS = [
  '1875 Rice Hotel',
  'Abesan Inn',
  'Hotel Albien',
  'Diadem Court Inc.',
  'Hotel Francesko',
  'Amenn/ Hotel Maiya',
  'Kalapaw Hotel',
  'L Plano Hotel',
  'Maharlika Resort, Garden Grill, Restobar, and Hotel',
  'Farmhouse Hotel and Cafe',
  'Porto Novo Hotel',
  'Sunway Hotel',
  'Tokyo Suites',
  'Grand Touring Hotel',
  'Shanghai Leisure Suites',
  'Jollydays Hotel',
  'Marquez Residencia',
  'Staycation Hotel',
  'Hotel Summerlin',
  'Le Felize Victoria Casitas and Events Center',
  'Lake Isabel Resort and Events Center Incorporated',
];

export function Navbar() {
  const { scrollToSection, scrollY } = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);
  const [showAllHotels, setShowAllHotels] = useState(false);
  const [mobileVisitOpen, setMobileVisitOpen] = useState(false);
  const visitDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (visitDropdownRef.current && !visitDropdownRef.current.contains(e.target as Node)) {
        setVisitOpen(false);
        setShowAllHotels(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navTabs = [
    { label: 'Visit', index: 7, hasDropdown: true },
    { label: 'Shop', index: 5 },
    { label: 'City Map', index: 6 },
    { label: 'Events', index: 4 },
    { label: 'Awards', index: 1 },
  ];

  const handleNavClick = (index: number) => {
    scrollToSection(index);
    setMobileMenuOpen(false);
    setVisitOpen(false);
    setShowAllHotels(false);
  };

  const isScrolled = scrollY > 80;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#060911]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl' 
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        
        {/* City Brand & Seal */}
        <button 
          onClick={() => handleNavClick(0)}
          className="flex items-center gap-3 text-left group"
        >
          <img 
            src="/assets/attractions/san_jose_seal.png" 
            alt="Official Seal of San Jose City" 
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_12px_rgba(245,158,11,0.35)] group-hover:scale-105 transition-transform"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-emerald-400 bg-emerald-950/70 px-1.5 py-0.2 rounded border border-emerald-800/40">
                NUEVA ECIJA
              </span>
            </div>
            <div className="text-sm sm:text-base font-serif font-bold tracking-tight text-white flex items-center gap-1">
              <span>San Jose City</span>
              <span className="text-amber-400 italic font-light text-xs sm:text-sm">Tourism</span>
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md shadow-lg">
          {navTabs.map((tab) =>
            tab.hasDropdown ? (
              <div
                key={tab.label}
                ref={visitDropdownRef}
                className="relative"
                onMouseEnter={() => setVisitOpen(true)}
                onMouseLeave={() => {
                  setVisitOpen(false);
                  setShowAllHotels(false);
                }}
              >
                <button
                  type="button"
                  onClick={() => setVisitOpen((prev) => !prev)}
                  aria-expanded={visitOpen}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all tracking-wider uppercase font-medium cursor-pointer flex items-center gap-1 ${
                    visitOpen
                      ? 'text-white bg-white/15'
                      : 'text-tree-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{tab.label}</span>
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-200 ${visitOpen ? 'rotate-180 text-amber-400' : ''}`}
                  />
                </button>

                {/* Visit Hotels Dropdown Modal */}
                <div
                  className={`absolute left-0 top-full pt-3 w-[min(90vw,560px)] lg:w-[620px] z-50 origin-top transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    visitOpen
                      ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                      : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
                  }`}
                >
                  <div className="bg-[#0a0f1d]/95 border border-white/15 rounded-2xl backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.75)] overflow-hidden">
                      <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400">
                            <Building2 size={14} />
                          </div>
                          <div>
                            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400">
                              Where to Stay · San Jose City
                            </div>
                            <div className="text-xs font-serif font-semibold text-white">
                              Accredited Hotels &amp; Resorts
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-400/20 px-2.5 py-1 rounded-full">
                          {VISIT_HOTELS.length} Properties
                        </span>
                      </div>

                      <div className="p-3 space-y-2.5">
                        <div
                          onWheel={showAllHotels ? (e) => e.stopPropagation() : undefined}
                          onTouchMove={showAllHotels ? (e) => e.stopPropagation() : undefined}
                          className={`pr-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5 transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                            showAllHotels
                              ? 'max-h-[118px] overflow-y-auto overscroll-contain'
                              : 'overflow-hidden'
                          }`}
                        >
                          {(showAllHotels ? VISIT_HOTELS : VISIT_HOTELS.slice(0, 4)).map((hotel, idx) => (
                            <button
                              key={`${hotel}-${visitOpen}-${showAllHotels}`}
                              type="button"
                              onClick={() => handleNavClick(tab.index)}
                              style={{
                                animationDelay: `${(showAllHotels ? Math.min(idx, 15) * 35 : idx * 55)}ms`,
                              }}
                              className={`group flex items-start gap-2.5 px-3 py-2 rounded-xl text-left bg-white/[0.02] hover:bg-white/[0.08] border border-white/5 hover:border-amber-400/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer ${
                                visitOpen ? 'hotel-stagger-item' : ''
                              }`}
                            >
                              <span className="text-[10px] font-mono font-bold text-amber-400/80 group-hover:text-amber-400 bg-white/5 rounded-md px-1.5 py-0.5 shrink-0 mt-0.5 transition-colors">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="text-xs text-tree-white/85 group-hover:text-white leading-snug transition-colors">
                                {hotel}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="flex justify-center pt-0.5">
                          <button
                            type="button"
                            onClick={() => setShowAllHotels(!showAllHotels)}
                            className="px-3.5 py-1 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 hover:border-amber-400/50 text-[11px] font-mono font-semibold text-amber-400 hover:text-amber-200 transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
                          >
                            {showAllHotels ? 'See less' : 'See more'}
                          </button>
                        </div>
                      </div>

                      <div className="px-5 py-2.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between">
                        <span className="text-[11px] text-tree-white/50 font-mono transition-opacity duration-200">
                          {showAllHotels ? `Scroll to browse all ${VISIT_HOTELS.length} hotels` : `Showing 4 of ${VISIT_HOTELS.length} hotels`}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleNavClick(tab.index)}
                          className="text-[11px] font-mono uppercase tracking-wider text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-all duration-200 hover:translate-x-0.5 cursor-pointer"
                        >
                          <span>Go to Visit</span>
                          <ArrowUpRight size={12} />
                        </button>
                      </div>
                  </div>
                </div>
              </div>
            ) : (
              <button
                key={tab.label}
                type="button"
                onClick={() => handleNavClick(tab.index)}
                className="px-3.5 py-1.5 rounded-full text-xs font-mono text-tree-white/75 hover:text-white hover:bg-white/10 transition-all tracking-wider uppercase font-medium cursor-pointer"
              >
                {tab.label}
              </button>
            )
          )}
        </nav>

        {/* Action Button: Explore Map */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => handleNavClick(6)}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 shadow-lg shadow-amber-500/25 active:scale-95"
          >
            <MapPin size={13} />
            <span>Interactive Map</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/15 transition-colors"
          title="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0f1d]/98 border-b border-white/10 px-6 py-6 backdrop-blur-2xl shadow-2xl animate-fadeIn">
          <div className="space-y-2">
            {navTabs.map((tab) =>
              tab.hasDropdown ? (
                <div key={tab.label} className="rounded-xl border border-white/5 bg-white/[0.02]">
                  <button
                    type="button"
                    onClick={() => setMobileVisitOpen(!mobileVisitOpen)}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-mono text-tree-white/80 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{tab.label} · Hotels ({VISIT_HOTELS.length})</span>
                    <ChevronDown
                      size={15}
                      className={`text-amber-400 transition-transform ${mobileVisitOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {mobileVisitOpen && (
                    <div className="px-3 pb-3 space-y-2">
                      <div
                        onWheel={showAllHotels ? (e) => e.stopPropagation() : undefined}
                        onTouchMove={showAllHotels ? (e) => e.stopPropagation() : undefined}
                        className={`space-y-1 ${
                          showAllHotels
                            ? 'max-h-48 overflow-y-auto overscroll-contain'
                            : 'overflow-hidden'
                        }`}
                      >
                        {(showAllHotels ? VISIT_HOTELS : VISIT_HOTELS.slice(0, 4)).map((hotel, idx) => (
                          <button
                            key={`${hotel}-${mobileVisitOpen}-${showAllHotels}`}
                            type="button"
                            onClick={() => handleNavClick(tab.index)}
                            style={{
                              animationDelay: `${(showAllHotels ? Math.min(idx, 15) * 35 : idx * 55)}ms`,
                            }}
                            className="hotel-stagger-item w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-tree-white/75 hover:text-white hover:bg-white/5 flex items-start gap-2 cursor-pointer"
                          >
                            <span className="text-[10px] font-mono text-amber-400/80 shrink-0 mt-0.5">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{hotel}</span>
                          </button>
                        ))}
                      </div>
                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={() => setShowAllHotels(!showAllHotels)}
                          className="px-3.5 py-1 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-[11px] font-mono font-semibold text-amber-400 hover:text-amber-200 transition-all duration-200 active:scale-95 cursor-pointer"
                        >
                          {showAllHotels ? 'See less' : 'See more'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => handleNavClick(tab.index)}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-mono text-tree-white/80 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between border border-transparent hover:border-white/5 cursor-pointer"
                >
                  <span>{tab.label}</span>
                  <ArrowUpRight size={14} className="text-amber-400" />
                </button>
              )
            )}
            
            <button
              onClick={() => handleNavClick(6)}
              className="w-full mt-4 py-3 px-4 rounded-xl bg-amber-500 text-slate-950 font-mono text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
            >
              <MapPin size={15} />
              <span>Explore Interactive Map</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
