import React from 'react';
import { Attraction } from '../data/attractions';
import { MapPin, ArrowRight, Mountain } from 'lucide-react';

interface AttractionCardProps {
  attraction: Attraction;
  isSelected: boolean;
  onSelect: (attraction: Attraction) => void;
  onHover: (id: string | null) => void;
}

export const AttractionCard: React.FC<AttractionCardProps> = ({
  attraction,
  isSelected,
  onSelect,
  onHover
}) => {
  return (
    <article
      onClick={() => onSelect(attraction)}
      onMouseEnter={() => onHover(attraction.id)}
      onMouseLeave={() => onHover(null)}
      className={`group relative flex flex-col rounded-2xl overflow-hidden glass-panel transition-all duration-300 cursor-pointer ${
        isSelected 
          ? 'ring-2 ring-amber-400 shadow-glow-gold scale-[1.02]' 
          : 'hover:border-slate-600 hover:-translate-y-1 hover:shadow-xl'
      }`}
    >
      {/* Thumbnail */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={attraction.image} 
          alt={attraction.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />

        {/* Category Badge */}
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border backdrop-blur-md ${attraction.badgeBg}`}>
          {attraction.categoryLabel}
        </span>

        {/* Distance Badge */}
        <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-950/80 text-slate-300 border border-slate-700/50 backdrop-blur-md flex items-center gap-1">
          <MapPin size={10} className="text-amber-400" />
          {attraction.distanceFromCenter}
        </span>
      </div>

      {/* Card Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] font-mono text-amber-400 font-medium mb-1">
            {attraction.barangay}
          </div>
          <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
            {attraction.name}
          </h3>
          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {attraction.description}
          </p>
        </div>

        {/* Highlights Pills */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
            <Mountain size={12} className="text-emerald-400" />
            <span>{attraction.elevation}</span>
          </div>

          <div className="flex items-center gap-1 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
            <span>Explore</span>
            <ArrowRight size={13} />
          </div>
        </div>
      </div>
    </article>
  );
};
