import React from 'react';
import { Attraction } from '../data/attractions';
import { 
  X, 
  MapPin, 
  Clock, 
  Ticket, 
  Compass, 
  Mountain, 
  CheckCircle2, 
  Navigation, 
  Sparkles,
  Info
} from 'lucide-react';

interface AttractionModalProps {
  attraction: Attraction | null;
  onClose: () => void;
  onTakeJeepneyTour?: () => void;
}

export const AttractionModal: React.FC<AttractionModalProps> = ({
  attraction,
  onClose,
  onTakeJeepneyTour
}) => {
  if (!attraction) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel border border-slate-700/60 bg-slate-900/95 shadow-2xl text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-950/70 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/50 backdrop-blur-md transition-all shadow-lg"
          title="Close Dialog"
        >
          <X size={18} />
        </button>

        {/* Hero Photo Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img 
            src={attraction.image} 
            alt={attraction.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          {/* Badges Overlay */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wide uppercase border backdrop-blur-md ${attraction.badgeBg}`}>
              {attraction.categoryLabel}
            </span>
            {attraction.kmMarker && (
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md">
                {attraction.kmMarker}
              </span>
            )}
          </div>

          {/* Title Header Overlay */}
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300 mb-1">
              <MapPin size={13} className="text-amber-400" />
              <span>{attraction.barangay}, San Jose City</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
              {attraction.name}
            </h2>
            <p className="text-xs sm:text-sm font-mono text-amber-400 font-medium mt-1">
              {attraction.tagline}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-1">
                <Mountain size={13} className="text-emerald-400" />
                <span>ELEVATION</span>
              </div>
              <p className="text-sm font-bold text-slate-100">{attraction.elevation}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-1">
                <Compass size={13} className="text-blue-400" />
                <span>DISTANCE</span>
              </div>
              <p className="text-sm font-bold text-slate-100">{attraction.distanceFromCenter}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-1">
                <Clock size={13} className="text-amber-400" />
                <span>BEST VISITING</span>
              </div>
              <p className="text-xs font-bold text-slate-100 line-clamp-2">{attraction.bestTime}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-1">
                <Ticket size={13} className="text-pink-400" />
                <span>ADMISSION</span>
              </div>
              <p className="text-sm font-bold text-slate-100">{attraction.admission}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-mono font-bold tracking-wider text-amber-400 uppercase mb-2 flex items-center gap-2">
              <Info size={14} />
              ABOUT THIS DESTINATION
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              {attraction.description}
            </p>
          </div>

          {/* Historical Significance */}
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase mb-1.5 flex items-center gap-2">
              <Sparkles size={13} />
              CULTURAL & HISTORICAL HERITAGE
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed text-amber-200/90">
              {attraction.historicalNote}
            </p>
          </div>

          {/* Highlights checklist */}
          <div>
            <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase mb-3">
              SIGNATURE HIGHLIGHTS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {attraction.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/60 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* How to get there */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase mb-1">
              <Navigation size={13} />
              HOW TO REACH VIA MAHARLIKA HIGHWAY
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-2">
              {attraction.howToGetThere}
            </p>
            <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
              <span>💡 Traveler's Tip:</span>
              <span className="text-slate-300">{attraction.travelTip}</span>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Back to Map
            </button>
            {onTakeJeepneyTour && (
              <button
                onClick={() => {
                  onClose();
                  onTakeJeepneyTour();
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-glow-gold flex items-center gap-2"
              >
                <span>Take Jeepney Tour</span>
                <Navigation size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
