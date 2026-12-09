import React, { useState } from 'react';
import { Attraction } from '../data/attractions';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Layers 
} from 'lucide-react';

interface CityMapSvgProps {
  attractions: Attraction[];
  selectedAttraction: Attraction | null;
  onSelectAttraction: (attraction: Attraction) => void;
  hoveredAttractionId: string | null;
  onHoverAttraction: (id: string | null) => void;
  activeJeepneyStopIndex: number | null;
  isTourActive: boolean;
}

export type MapTheme = 'terrain' | 'night' | 'vintage';

export const CityMapSvg: React.FC<CityMapSvgProps> = ({
  attractions,
  selectedAttraction,
  onSelectAttraction,
  hoveredAttractionId,
  onHoverAttraction,
  activeJeepneyStopIndex,
  isTourActive
}) => {
  const [mapTheme, setMapTheme] = useState<MapTheme>('terrain');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, w: 1000, h: 750 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleZoomIn = () => {
    setZoomLevel(prev => {
      const next = Math.min(prev + 0.35, 2.8);
      const newW = 1000 / next;
      const newH = 750 / next;
      const newX = Math.max(0, Math.min(1000 - newW, viewBox.x + (viewBox.w - newW) / 2));
      const newY = Math.max(0, Math.min(750 - newH, viewBox.y + (viewBox.h - newH) / 2));
      setViewBox({ x: newX, y: newY, w: newW, h: newH });
      return next;
    });
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => {
      const next = Math.max(prev - 0.35, 1);
      const newW = 1000 / next;
      const newH = 750 / next;
      const newX = Math.max(0, Math.min(1000 - newW, viewBox.x - (newW - viewBox.w) / 2));
      const newY = Math.max(0, Math.min(750 - newH, viewBox.y - (newH - viewBox.h) / 2));
      setViewBox({ x: newX, y: newY, w: newW, h: newH });
      return next;
    });
  };

  const handleReset = () => {
    setZoomLevel(1);
    setViewBox({ x: 0, y: 0, w: 1000, h: 750 });
  };

  const focusOnCoordinates = (x: number, y: number) => {
    const targetZoom = 1.8;
    const w = 1000 / targetZoom;
    const h = 750 / targetZoom;
    const targetX = Math.max(0, Math.min(1000 - w, x - w / 2));
    const targetY = Math.max(0, Math.min(750 - h, y - h / 2));
    setZoomLevel(targetZoom);
    setViewBox({ x: targetX, y: targetY, w, h });
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoomLevel <= 1) return;
    const dx = (e.clientX - dragStart.x) * (viewBox.w / 1000);
    const dy = (e.clientY - dragStart.y) * (viewBox.h / 750);
    setViewBox(prev => ({
      ...prev,
      x: Math.max(0, Math.min(1000 - prev.w, prev.x - dx)),
      y: Math.max(0, Math.min(750 - prev.h, prev.y - dy))
    }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const onMouseUp = () => setIsDragging(false);

  // Theme-specific styles
  const themeStyles = {
    terrain: {
      bg: 'url(#terrain-bg)',
      contourStroke: '#059669',
      contourFill: 'rgba(5, 150, 105, 0.08)',
      plainFill: '#064e3b',
      highway: '#F59E0B',
      secondaryRoad: '#94a3b8',
      water: '#0284c7',
      waterGlow: 'rgba(2, 132, 199, 0.3)',
      textMain: '#f8fafc',
      textMuted: '#94a3b8',
      border: '#10b981'
    },
    night: {
      bg: 'url(#night-bg)',
      contourStroke: '#3b82f6',
      contourFill: 'rgba(59, 130, 246, 0.04)',
      plainFill: '#030712',
      highway: '#fbbf24',
      secondaryRoad: '#475569',
      water: '#06b6d4',
      waterGlow: 'rgba(6, 182, 212, 0.4)',
      textMain: '#ffffff',
      textMuted: '#64748b',
      border: '#3b82f6'
    },
    vintage: {
      bg: 'url(#vintage-bg)',
      contourStroke: '#b45309',
      contourFill: 'rgba(180, 83, 9, 0.07)',
      plainFill: '#1c1917',
      highway: '#ea580c',
      secondaryRoad: '#78716c',
      water: '#0284c7',
      waterGlow: 'rgba(2, 132, 199, 0.2)',
      textMain: '#fef3c7',
      textMuted: '#a8a29e',
      border: '#d97706'
    }
  }[mapTheme];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
      {/* Top Map Controls Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Map Theme Toggle */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-xl glass-panel pointer-events-auto shadow-lg">
          <Layers size={14} className="text-amber-400 ml-1.5" />
          <button 
            onClick={() => setMapTheme('terrain')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${mapTheme === 'terrain' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            Topographic
          </button>
          <button 
            onClick={() => setMapTheme('night')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${mapTheme === 'night' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            Midnight
          </button>
          <button 
            onClick={() => setMapTheme('vintage')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${mapTheme === 'vintage' ? 'bg-amber-700 text-amber-100 shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            Parchment
          </button>
        </div>

        {/* Zoom & Reset Controls */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-xl glass-panel pointer-events-auto shadow-lg">
          <button 
            onClick={handleZoomIn}
            title="Zoom In"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ZoomIn size={16} />
          </button>
          <button 
            onClick={handleZoomOut}
            title="Zoom Out"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ZoomOut size={16} />
          </button>
          <button 
            onClick={handleReset}
            title="Reset Map View"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <RotateCcw size={16} />
          </button>
          <div className="h-4 w-[1px] bg-slate-700 mx-1"></div>
          <div className="flex items-center gap-1 px-2 text-[11px] font-mono text-amber-400">
            <span>{Math.round(zoomLevel * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Compass Rose & Geographic Badge */}
      <div className="absolute top-20 right-4 z-10 pointer-events-none flex flex-col items-end gap-2">
        <div className="p-3 rounded-2xl glass-panel flex flex-col items-center justify-center shadow-xl">
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Compass Dial */}
            <div className="absolute inset-0 rounded-full border border-amber-500/30 flex items-center justify-center">
              <span className="absolute -top-1 text-[9px] font-bold font-mono text-amber-400">N</span>
              <span className="absolute -bottom-1 text-[8px] font-bold font-mono text-slate-500">S</span>
              <span className="absolute -left-1 text-[8px] font-bold font-mono text-slate-500">W</span>
              <span className="absolute -right-1 text-[8px] font-bold font-mono text-slate-500">E</span>
            </div>
            {/* Needle */}
            <div className="w-1.5 h-8 relative flex flex-col items-center">
              <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[16px] border-b-red-500"></div>
              <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[16px] border-t-slate-400"></div>
            </div>
          </div>
          <span className="text-[9px] font-mono font-medium text-slate-400 mt-1">15.79° N, 120.99° E</span>
        </div>

        {/* Legend pill */}
        <div className="px-3 py-1.5 rounded-lg glass-panel flex items-center gap-2 text-[10px] text-slate-300 font-mono">
          <span className="w-2.5 h-1 bg-amber-400 rounded-full"></span>
          <span>Maharlika Highway (AH26)</span>
        </div>
      </div>

      {/* Scale bar in bottom-left */}
      <div className="absolute bottom-4 left-4 z-10 pointer-events-none p-2 rounded-xl glass-panel flex items-center gap-3 text-[10px] font-mono text-slate-300 shadow-lg">
        <div className="flex flex-col gap-0.5">
          <div className="w-24 h-1.5 border-b-2 border-l-2 border-r-2 border-amber-400 flex justify-between px-0.5">
            <span className="h-1 w-0.5 bg-amber-400"></span>
            <span className="h-1 w-0.5 bg-amber-400"></span>
          </div>
          <div className="flex justify-between text-[8px] text-slate-400">
            <span>0 km</span>
            <span>2.5 km</span>
            <span>5 km</span>
          </div>
        </div>
        <span className="text-slate-400 border-l border-slate-700 pl-2">Scale 1:50,000</span>
      </div>

      {/* SVG Canvas */}
      <svg
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
        className="w-full h-auto cursor-grab active:cursor-grabbing select-none transition-all duration-300"
        style={{ minHeight: '520px', maxHeight: '82vh' }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <defs>
          {/* Background Gradients */}
          <radialGradient id="terrain-bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#062b1e" />
            <stop offset="60%" stopColor="#041f16" />
            <stop offset="100%" stopColor="#020e0a" />
          </radialGradient>

          <radialGradient id="night-bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#0c1322" />
            <stop offset="65%" stopColor="#040711" />
            <stop offset="100%" stopColor="#010307" />
          </radialGradient>

          <radialGradient id="vintage-bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#241e17" />
            <stop offset="60%" stopColor="#1a1510" />
            <stop offset="100%" stopColor="#0f0c09" />
          </radialGradient>

          {/* Glow Filters */}
          <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glow-water" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="pin-shadow" x="-30%" y="-20%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.65" />
          </filter>

          {/* Agricultural Field Pattern */}
          <pattern id="paddy-pattern" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
            <rect width="30" height="30" fill="none" />
            <path d="M 0,15 L 30,15 M 15,0 L 15,30" stroke="rgba(16, 185, 129, 0.05)" strokeWidth="0.8" />
            <circle cx="15" cy="15" r="1.5" fill="rgba(245, 158, 11, 0.08)" />
          </pattern>

          {/* Lake Water Gradient */}
          <linearGradient id="lake-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.95" />
          </linearGradient>

          {/* City Boundary Glow */}
          <linearGradient id="city-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* 1. MAP BACKGROUND */}
        <rect width="1000" height="750" fill={themeStyles.bg} />

        {/* 2. AGRICULTURAL PADDY MOSAIC OVERLAY (Central & Western Plains) */}
        <path
          d="M 60,300 L 450,220 L 520,430 L 450,710 L 100,710 Z"
          fill="url(#paddy-pattern)"
        />

        {/* 3. CARABALLO MOUNTAIN TOPOGRAPHY (Northern & Eastern Highlands) */}
        <g id="caraballo-mountain-range">
          {/* Base Highland Massif (150m-200m contour) */}
          <path
            d="M 520,0 C 560,90 620,140 700,160 C 780,180 880,140 1000,100 L 1000,500 C 920,530 840,480 760,420 C 700,380 640,320 600,220 C 560,140 540,60 520,0 Z"
            fill={themeStyles.contourFill}
            stroke={themeStyles.contourStroke}
            strokeWidth="1.2"
            strokeDasharray="4 2"
          />

          {/* Intermediate Foothills (250m-300m contour) */}
          <path
            d="M 620,0 C 660,80 720,110 790,130 C 860,150 940,110 1000,90 L 1000,380 C 940,400 880,360 810,310 C 750,260 700,180 660,110 C 640,60 630,20 620,0 Z"
            fill="rgba(16, 185, 129, 0.05)"
            stroke={themeStyles.contourStroke}
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* High Peaks Elevation (350m-450m+ contour) */}
          <path
            d="M 720,0 C 770,60 840,90 910,100 C 960,110 990,90 1000,80 L 1000,260 C 960,280 910,240 850,200 C 790,160 760,100 740,40 Z"
            fill="rgba(16, 185, 129, 0.09)"
            stroke={themeStyles.contourStroke}
            strokeWidth="1.5"
          />

          {/* Mt. Williams Peak Ridge Marker */}
          <g transform="translate(840, 190)">
            <polygon points="0,-18 14,10 -14,10" fill="none" stroke="#06b6d4" strokeWidth="1.5" />
            <polygon points="0,-18 7,-4 -7,-4" fill="#06b6d4" opacity="0.6" />
            <text x="18" y="0" fill="#67e8f9" fontSize="11" fontFamily="'JetBrains Mono', monospace" fontWeight="bold">
              Mt. Williams ▲ 380m
            </text>
          </g>

          {/* Caraballo Gateway Mountain Peak */}
          <g transform="translate(720, 70)">
            <polygon points="0,-16 12,8 -12,8" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <polygon points="0,-16 6,-4 -6,-4" fill="#f59e0b" opacity="0.6" />
            <text x="16" y="0" fill="#fde68a" fontSize="10" fontFamily="'JetBrains Mono', monospace" fontWeight="bold">
              Caraballo Pass ▲ 420m
            </text>
          </g>

          {/* Range Title Label */}
          <text 
            x="810" 
            y="55" 
            fill={themeStyles.textMuted} 
            fontSize="12" 
            letterSpacing="0.25em" 
            fontFamily="'Outfit', sans-serif" 
            fontWeight="700"
            className="uppercase opacity-60"
          >
            CARABALLO MOUNTAIN RANGE
          </text>
        </g>

        {/* 4. WATERWAYS & TAYABO RESERVOIR LAKE */}
        <g id="water-features">
          {/* Tayabo Dam Reservoir Lake */}
          <path
            d="M 710,250 C 725,235 750,240 765,255 C 780,270 775,295 760,305 C 740,320 715,310 705,290 C 695,270 700,255 710,250 Z"
            fill="url(#lake-gradient)"
            stroke="#38bdf8"
            strokeWidth="1.8"
            filter="url(#glow-water)"
          />
          {/* Reservoir Ripple Rings */}
          <ellipse cx="735" cy="275" rx="14" ry="7" fill="none" stroke="#bae6fd" strokeWidth="0.8" opacity="0.6" />
          <ellipse cx="735" cy="275" rx="26" ry="12" fill="none" stroke="#bae6fd" strokeWidth="0.5" opacity="0.4" className="radar-halo" />
          <text x="778" y="278" fill="#7dd3fc" fontSize="10" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
            Tayabo Dam Reservoir
          </text>

          {/* Talavera River Stream (Western Lowlands) */}
          <path
            d="M 680,120 Q 610,180 570,260 T 490,370 T 360,490 T 210,610 T 60,710"
            fill="none"
            stroke={themeStyles.water}
            strokeWidth="3.5"
            strokeLinecap="round"
            className="water-flow"
          />
          <text x="240" y="580" fill={themeStyles.water} fontSize="9" fontFamily="'JetBrains Mono', monospace" opacity="0.75" transform="rotate(-36, 240, 580)">
            ≈ Talavera River Tributary ≈
          </text>

          {/* Mountain Creek connecting to Tayabo Dam */}
          <path
            d="M 860,170 Q 800,210 760,255"
            fill="none"
            stroke={themeStyles.water}
            strokeWidth="2"
            strokeDasharray="4 3"
            opacity="0.8"
          />
        </g>

        {/* 5. SECONDARY HIGHWAY NETWORK */}
        <g id="secondary-roads">
          {/* San Jose - Lupao Road (Northwest connector) */}
          <path
            d="M 470,510 Q 320,440 180,390 T 40,350"
            fill="none"
            stroke={themeStyles.secondaryRoad}
            strokeWidth="3.5"
            strokeDasharray="6 4"
            opacity="0.6"
          />
          <text x="140" y="380" fill={themeStyles.textMuted} fontSize="9" fontFamily="'JetBrains Mono', monospace" opacity="0.7">
            To Lupao ➔
          </text>

          {/* San Jose - Rizal / Pantabangan Road (East connector) */}
          <path
            d="M 490,460 Q 620,420 740,390 T 960,370"
            fill="none"
            stroke={themeStyles.secondaryRoad}
            strokeWidth="3.5"
            strokeDasharray="6 4"
            opacity="0.6"
          />
          <text x="830" y="380" fill={themeStyles.textMuted} fontSize="9" fontFamily="'JetBrains Mono', monospace" opacity="0.7">
            To Pantabangan / Rizal ➔
          </text>

          {/* Municipal Outer Ring Connectors */}
          <path
            d="M 360,680 Q 260,610 240,510 T 320,380"
            fill="none"
            stroke={themeStyles.secondaryRoad}
            strokeWidth="2"
            strokeDasharray="3 3"
            opacity="0.4"
          />
        </g>

        {/* 6. MAHARLIKA HIGHWAY (PAN-PHILIPPINE HIGHWAY AH26) - Arterial Golden Corridor */}
        <g id="maharlika-highway-ah26">
          {/* Outer Highway Glow */}
          <path
            d="M 290,750 Q 360,680 430,580 T 470,510 T 490,460 T 560,330 T 640,210 T 670,110 T 700,0"
            fill="none"
            stroke={themeStyles.highway}
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.25"
          />

          {/* Highway Main Solid Body */}
          <path
            d="M 290,750 Q 360,680 430,580 T 470,510 T 490,460 T 560,330 T 640,210 T 670,110 T 700,0"
            fill="none"
            stroke={themeStyles.highway}
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Highway Centerline Pulse Dash */}
          <path
            d="M 290,750 Q 360,680 430,580 T 470,510 T 490,460 T 560,330 T 640,210 T 670,110 T 700,0"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="highway-pulse"
          />

          {/* Asian Highway 26 Shield Marker in South */}
          <g transform="translate(325, 695)">
            <rect x="-18" y="-9" width="36" height="18" rx="4" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="0" y="3" fill="#fbbf24" fontSize="8" fontWeight="bold" fontFamily="'JetBrains Mono', monospace" textAnchor="middle">
              AH 26
            </text>
          </g>

          {/* Asian Highway 26 Shield Marker in North */}
          <g transform="translate(645, 180)">
            <rect x="-18" y="-9" width="36" height="18" rx="4" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="0" y="3" fill="#fbbf24" fontSize="8" fontWeight="bold" fontFamily="'JetBrains Mono', monospace" textAnchor="middle">
              AH 26
            </text>
          </g>

          {/* Highway Direction Labels */}
          <text x="210" y="735" fill="#f59e0b" fontSize="10" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
            ▲ From Muñoz / Manila
          </text>
          <text x="705" y="25" fill="#f59e0b" fontSize="10" fontFamily="'JetBrains Mono', monospace" fontWeight="600">
            ▲ To Carranglan / Cagayan Valley
          </text>
        </g>

        {/* 7. KEY BARANGAY & ZONE LABELS */}
        <g id="barangay-labels" opacity="0.65">
          <text x="440" y="495" fill={themeStyles.textMain} fontSize="14" fontWeight="800" fontFamily="'Outfit', sans-serif">
            POBLACION
          </text>
          <text x="720" y="325" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Tayabo
          </text>
          <text x="350" y="710" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Abar 2nd
          </text>
          <text x="410" y="605" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Abar 1st
          </text>
          <text x="560" y="350" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Kita-Kita
          </text>
          <text x="350" y="465" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Sto. Niño
          </text>
          <text x="495" y="390" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Malasin
          </text>
          <text x="210" y="510" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Camanacsacan
          </text>
          <text x="180" y="630" fill={themeStyles.textMuted} fontSize="11" fontFamily="'JetBrains Mono', monospace">
            Brgy. Palestina
          </text>
        </g>

        {/* 8. JEEPNEY TOUR SIMULATED VEHICLE (When tour is active) */}
        {isTourActive && activeJeepneyStopIndex !== null && (
          <g 
            transform={`translate(${
              [
                { x: 320, y: 720 },
                { x: 430, y: 580 },
                { x: 470, y: 510 },
                { x: 730, y: 270 },
                { x: 670, y: 110 }
              ][activeJeepneyStopIndex].x
            }, ${
              [
                { x: 320, y: 720 },
                { x: 430, y: 580 },
                { x: 470, y: 510 },
                { x: 730, y: 270 },
                { x: 670, y: 110 }
              ][activeJeepneyStopIndex].y
            })`}
            className="transition-transform duration-700 ease-out z-40"
          >
            {/* Pulsing ring around Jeepney */}
            <circle r="36" fill="rgba(245, 158, 11, 0.2)" className="radar-halo" />
            <circle r="20" fill="#f59e0b" opacity="0.3" />
            {/* Jeepney Icon Pin */}
            <g transform="translate(-24, -24)">
              <rect width="48" height="48" rx="24" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" filter="url(#pin-shadow)" />
              <image href="/assets/attractions/san_jose_seal.png" x="8" y="8" width="32" height="32" />
            </g>
            <text x="0" y="34" fill="#fbbf24" fontSize="10" fontWeight="bold" fontFamily="'JetBrains Mono', monospace" textAnchor="middle">
              JEEPNEY ON TOUR
            </text>
          </g>
        )}

        {/* 9. ATTRACTION INTERACTIVE PINS */}
        {attractions.map((spot, idx) => {
          const isSelected = selectedAttraction?.id === spot.id;
          const isHovered = hoveredAttractionId === spot.id;
          const { x, y } = spot.mapCoords;

          return (
            <g
              key={spot.id}
              transform={`translate(${x}, ${y})`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectAttraction(spot);
                focusOnCoordinates(x, y);
              }}
              onMouseEnter={() => onHoverAttraction(spot.id)}
              onMouseLeave={() => onHoverAttraction(null)}
              className="cursor-pointer transition-transform duration-200"
              style={{
                transform: isSelected || isHovered ? `translate(${x}px, ${y}px) scale(1.15)` : `translate(${x}px, ${y}px)`,
                transformOrigin: 'center'
              }}
            >
              {/* Radar pulse halo */}
              <circle
                r={isSelected ? "28" : isHovered ? "22" : "16"}
                fill={spot.color}
                opacity={isSelected ? "0.45" : "0.2"}
                className={isSelected ? "radar-halo" : ""}
              />

              {/* Pin Base & Stem Shadow */}
              <ellipse cx="0" cy="14" rx="10" ry="4" fill="rgba(0, 0, 0, 0.5)" filter="url(#pin-shadow)" />

              {/* Pin Teardrop Shape */}
              <path
                d="M 0,14 C -12,0 -16,-12 -16,-20 C -16,-30 -8,-36 0,-36 C 8,-36 16,-30 16,-20 C 16,-12 12,0 0,14 Z"
                fill={spot.color}
                stroke={isSelected ? "#ffffff" : "rgba(255, 255, 255, 0.85)"}
                strokeWidth={isSelected ? "2.5" : "1.5"}
                filter="url(#pin-shadow)"
              />

              {/* Pin Center Circle */}
              <circle cx="0" cy="-20" r="11" fill="#0f172a" />

              {/* Pin Category Icon / Number */}
              <text
                x="0"
                y="-16"
                fill="#ffffff"
                fontSize="10"
                fontWeight="900"
                fontFamily="'JetBrains Mono', monospace"
                textAnchor="middle"
              >
                {idx + 1}
              </text>

              {/* Pin Label (always visible or prominent on hover/selected) */}
              <g transform="translate(0, 24)" className={`transition-opacity duration-200 ${isSelected || isHovered ? 'opacity-100 z-50' : 'opacity-85'}`}>
                <rect
                  x="-70"
                  y="-8"
                  width="140"
                  height="20"
                  rx="6"
                  fill="#090d16"
                  stroke={isSelected ? spot.color : "rgba(255, 255, 255, 0.15)"}
                  strokeWidth="1.2"
                  filter="url(#pin-shadow)"
                />
                <text
                  x="0"
                  y="6"
                  fill="#f8fafc"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="'Outfit', sans-serif"
                  textAnchor="middle"
                >
                  {spot.name.length > 20 ? spot.name.slice(0, 19) + '…' : spot.name}
                </text>
              </g>

              {/* Hover Miniature Preview Card */}
              {isHovered && !isSelected && (
                <g transform="translate(24, -90)" className="pointer-events-none z-50">
                  <rect
                    x="0"
                    y="0"
                    width="170"
                    height="95"
                    rx="10"
                    fill="#0f172a"
                    stroke={spot.color}
                    strokeWidth="1.5"
                    filter="url(#pin-shadow)"
                  />
                  {/* Clip path for thumbnail image */}
                  <clipPath id={`clip-${spot.id}`}>
                    <rect x="6" y="6" width="158" height="52" rx="6" />
                  </clipPath>
                  <image
                    href={spot.image}
                    x="6"
                    y="6"
                    width="158"
                    height="52"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath={`url(#clip-${spot.id})`}
                  />
                  <text x="10" y="73" fill="#ffffff" fontSize="9.5" fontWeight="bold" fontFamily="'Outfit', sans-serif">
                    {spot.name.length > 22 ? spot.name.slice(0, 21) + '…' : spot.name}
                  </text>
                  <text x="10" y="86" fill={spot.color} fontSize="8" fontFamily="'JetBrains Mono', monospace">
                    {spot.barangay}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
