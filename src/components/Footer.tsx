import React from 'react';
import { useScroll } from './ScrollContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUp, 
  Compass, 
  ShieldCheck, 
  Bus 
} from 'lucide-react';

export function Footer() {
  const { scrollToSection } = useScroll();

  return (
    <footer className="relative w-full bg-[#05070c] text-tree-white border-t border-white/10 pt-20 pb-12 px-6 sm:px-12 lg:px-20 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[300px] bg-amber-950/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-emerald-950/15 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Top Header Row: Seal, Identity, and Back to Top */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-14 border-b border-white/10">
          <div className="flex items-center gap-4">
            <img 
              src="/assets/attractions/san_jose_seal.png" 
              alt="Official Seal of San Jose City"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_0_20px_rgba(245,158,11,0.3)] shrink-0"
            />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/40">
                  Republic of the Philippines · Region III
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-medium tracking-tight">
                City Government of San Jose
              </h3>
              <p className="text-xs sm:text-sm font-sans text-amber-400/90 font-light italic">
                The Golden Grain City & Gateway to Northern Luzon · Nueva Ecija
              </p>
            </div>
          </div>

          {/* Interactive Back to Top Button */}
          <button
            onClick={() => scrollToSection(0)}
            className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/15 text-tree-white/90 hover:text-white border border-white/10 hover:border-amber-400/50 transition-all duration-300 font-mono text-xs tracking-wider uppercase backdrop-blur-md self-start md:self-auto group shadow-lg"
          >
            <span>Back to Summit</span>
            <ArrowUp size={15} className="group-hover:-translate-y-1 text-amber-400 transition-transform" />
          </button>
        </div>

        {/* 4-Column Navigation & Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-white/10 text-xs font-sans">
          
          {/* Col 1: About the City */}
          <div>
            <h4 className="font-mono text-amber-400 text-xs uppercase tracking-widest font-semibold mb-4 flex items-center gap-2">
              <Compass size={14} />
              <span>About San Jose</span>
            </h4>
            <p className="text-tree-white/70 leading-relaxed font-light mb-4">
              Established in 1894 as Barrio Kabaritan and chartered as a city under Republic Act 6051. Situated at the junction of Central Luzon and Cagayan Valley, San Jose City is the agrarian and economic anchor of Northern Nueva Ecija.
            </p>
            <div className="font-mono text-[11px] text-emerald-400/90 space-y-1">
              <div>• Land Area: 185.99 km²</div>
              <div>• Elevation: 110m – 380m ASL</div>
              <div>• Dialect: Tagalog, Ilocano, English</div>
            </div>
          </div>

          {/* Col 2: Navigation Chapters */}
          <div>
            <h4 className="font-mono text-amber-400 text-xs uppercase tracking-widest font-semibold mb-4">
              Portal Chapters
            </h4>
            <ul className="space-y-2 font-mono text-tree-white/70">
              <li>
                <button onClick={() => scrollToSection(0)} className="hover:text-amber-300 transition-colors">
                  01. The City Identity (Hero)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection(1)} className="hover:text-amber-300 transition-colors">
                  02. Statistical Scale & Facts
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection(2)} className="hover:text-amber-300 transition-colors">
                  03. Barrio Kabaritan Heritage
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection(3)} className="hover:text-amber-300 transition-colors">
                  04. Tayabo Nature Sanctuary
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection(4)} className="hover:text-amber-300 transition-colors">
                  05. Tanduyong Harvest Festivals
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection(5)} className="hover:text-amber-300 transition-colors">
                  06. Visual Chronicles Carousel
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection(6)} className="hover:text-amber-300 transition-colors">
                  07. Interactive Cartography Map
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Getting Here & Transport */}
          <div>
            <h4 className="font-mono text-amber-400 text-xs uppercase tracking-widest font-semibold mb-4 flex items-center gap-2">
              <Bus size={14} />
              <span>Transit & Getting Here</span>
            </h4>
            <div className="text-tree-white/70 space-y-3 font-light leading-relaxed">
              <p>
                <strong className="text-white block font-medium">Highway Access:</strong>
                Traversed by Asian Highway 26 (Maharlika Highway), 155 km north of Metro Manila via NLEX, SCTEX, and CLLEX.
              </p>
              <p>
                <strong className="text-white block font-medium">Bus Lines:</strong>
                Direct daily trips via Baliwag Transit, Golden Bee, Five Star, and Genesis Transport terminating at San Jose City Integrated Bus Terminal (SJCIBT).
              </p>
            </div>
          </div>

          {/* Col 4: Official Tourism & Emergency Hotlines */}
          <div>
            <h4 className="font-mono text-amber-400 text-xs uppercase tracking-widest font-semibold mb-4 flex items-center gap-2">
              <ShieldCheck size={14} />
              <span>Official Contacts</span>
            </h4>
            <div className="space-y-3 text-tree-white/80 font-mono text-[11px]">
              <div className="flex items-start gap-2.5">
                <MapPin size={13} className="text-amber-400 shrink-0 mt-0.5" />
                <span>San Jose City Hall, Bonifacio Street, Public Plaza, Nueva Ecija</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={13} className="text-emerald-400 shrink-0" />
                <span>Tourism Desk: (044) 511-1800</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={13} className="text-rose-400 shrink-0" />
                <span>Emergency 911 / CDRRMO: (044) 958-2233</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={13} className="text-cyan-400 shrink-0" />
                <span>tourism@sanjosecity.gov.ph</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Live Status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-tree-white/50">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Official Portal of the City Tourism Office of San Jose, Nueva Ecija</span>
          </div>

          <div className="text-center sm:text-right">
            <span>© 2026 City Government of San Jose. Mabuhay ang Lungsod ng San Jose!</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
