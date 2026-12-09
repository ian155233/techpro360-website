import React from 'react';
import { JEEPNEY_TOUR_STOPS } from '../data/attractions';
import { Play, Pause, ChevronLeft, ChevronRight, Navigation, MapPin } from 'lucide-react';

interface JeepneyTourTrackerProps {
  currentStopIndex: number;
  onSelectStopIndex: (index: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const JeepneyTourTracker: React.FC<JeepneyTourTrackerProps> = ({
  currentStopIndex,
  onSelectStopIndex,
  isPlaying,
  onTogglePlay
}) => {
  const currentStop = JEEPNEY_TOUR_STOPS[currentStopIndex];

  return (
    <div className="rounded-2xl glass-panel p-5 sm:p-6 border border-amber-500/30 bg-slate-900/90 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-glow-gold overflow-hidden">
            <img src="/assets/attractions/san_jose_seal.png" alt="Jeepney Seal" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-500 text-slate-950 uppercase">
                Interactive Road Tour
              </span>
              <span className="text-[11px] font-mono text-slate-400">Maharlika Highway (AH26)</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              San Jose City Jeepney Route Simulator
            </h3>
          </div>
        </div>

        {/* Play & Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectStopIndex(Math.max(0, currentStopIndex - 1))}
            disabled={currentStopIndex === 0}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition-colors"
            title="Previous Waypoint"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={onTogglePlay}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              isPlaying 
                ? 'bg-amber-500 text-slate-950 shadow-glow-gold' 
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPlaying ? 'Pause Journey' : 'Auto Cruise'}</span>
          </button>

          <button
            onClick={() => onSelectStopIndex(Math.min(JEEPNEY_TOUR_STOPS.length - 1, currentStopIndex + 1))}
            disabled={currentStopIndex === JEEPNEY_TOUR_STOPS.length - 1}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition-colors"
            title="Next Waypoint"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Progress Track & Waypoints */}
      <div className="relative my-6 px-4">
        {/* Highway Track Bar */}
        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 via-emerald-400 to-cyan-400 transition-all duration-500 ease-out"
            style={{ width: `${(currentStopIndex / (JEEPNEY_TOUR_STOPS.length - 1)) * 100}%` }}
          />
        </div>

        {/* Milestone Stops */}
        <div className="flex justify-between items-center -mt-3.5">
          {JEEPNEY_TOUR_STOPS.map((stop, idx) => {
            const isCompleted = idx <= currentStopIndex;
            const isCurrent = idx === currentStopIndex;

            return (
              <button
                key={stop.id}
                onClick={() => onSelectStopIndex(idx)}
                className="group flex flex-col items-center focus:outline-none"
              >
                <div 
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                    isCurrent 
                      ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/30 scale-125' 
                      : isCompleted 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {idx + 1}
                </div>
                <span className={`text-[10px] font-mono mt-2 font-medium hidden sm:block ${
                  isCurrent ? 'text-amber-400 font-bold' : 'text-slate-400 group-hover:text-slate-200'
                }`}>
                  {stop.km}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Stop Spotlight Box */}
      <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
            {currentStop.km}
          </span>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>{currentStop.name}</span>
              <span className="text-slate-500 text-xs">— {currentStop.title}</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">{currentStop.desc}</p>
          </div>
        </div>

        <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 ml-auto">
          <Navigation size={12} />
          <span>Vehicle centered on map</span>
        </div>
      </div>
    </div>
  );
};
