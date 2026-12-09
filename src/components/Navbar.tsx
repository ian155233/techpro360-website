import React, { useState } from 'react';
import { useScroll } from './ScrollContext';
import { MapPin, Menu, X, ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const { scrollToSection, scrollY } = useScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Heritage', index: 2 },
    { label: 'Tayabo', index: 3 },
    { label: 'Festivals', index: 4 },
    { label: 'Gallery', index: 5 },
    { label: 'City Map', index: 6 },
    { label: 'Visit', index: 7 },
  ];

  const handleNavClick = (index: number) => {
    scrollToSection(index);
    setMobileMenuOpen(false);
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
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.index)}
              className="px-3.5 py-1.5 rounded-full text-xs font-mono text-tree-white/75 hover:text-white hover:bg-white/10 transition-all tracking-wider uppercase font-medium"
            >
              {link.label}
            </button>
          ))}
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
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.index)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-mono text-tree-white/80 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-between border border-transparent hover:border-white/5"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={14} className="text-amber-400" />
              </button>
            ))}
            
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
