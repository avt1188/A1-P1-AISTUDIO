/**
 * Interactive Service Area Map Component
 *
 * Implements a high-precision, technical grid-based dispatch radar map
 * for A1 Services' regional service territories:
 * - Technical Grid & Radar Aesthetics: Concentric mileage rings, coordinate reticles,
 *   subtle crosshair markers, and dark graphite landmass geometry matching the commercial fleet identity.
 * - Multi-Zone Interactive Filtering: Interactive selection of Zone 01 (Pinellas Core),
 *   Zone 02 (Hillsborough & Tampa), and Zone 03 (Pasco & Environs).
 * - Tactical Node Markers: Interactive city hubs showing immediate dispatch windows,
 *   primary rig staging, and localized service capabilities.
 * - Live Dispatch Telemetry HUD: Real-time calculation of response windows,
 *   stationed equipment (14,000-lb trailers, rubber track loaders), and instant booking affordance.
 *
 * Use Cases:
 * 1. Homeowners and contractors checking whether their jobsite address is eligible for immediate same-day dispatch.
 * 2. Visualizing the 15-mile, 30-mile, and 50-mile operating boundaries from St. Petersburg Dispatch HQ.
 * 3. Commercial builders verifying heavy equipment staging across Tampa Bay.
 */

import { useState, useId, useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  MapPin,
  Crosshair,
  Search,
  Phone,
  ArrowRight,
  ShieldCheck,
  Truck,
  Clock,
  Layers,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { Link } from '@/src/lib/router';
import { cn } from '@/src/lib/utils';
import { siteConfig } from '@/src/lib/site-config';
import {
  DISPATCH_ZONES,
  MAP_MARKERS,
  MAP_RADAR_CONFIG,
  TRANSIT_CORRIDORS,
  DispatchZone,
  MapMarker,
} from '@/src/lib/map-data';
import { buttonVariants } from '@/src/components/ui/button';

export function ServiceAreaMap() {
  console.info('[ServiceAreaMap] Rendering technical interactive service area map component');
  const searchInputId = useId();
  const shouldReduceMotion = useReducedMotion();

  // State Management
  const [selectedZoneId, setSelectedZoneId] = useState<string>('ZONE-01');
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(
    MAP_MARKERS.find((m) => m.isHq) || MAP_MARKERS[0],
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showRadarRings, setShowRadarRings] = useState<boolean>(true);
  const [showCityLabels, setShowCityLabels] = useState<boolean>(true);

  // Active Zone Resolution
  const activeZone: DispatchZone =
    DISPATCH_ZONES.find((z) => z.id === (hoveredZoneId || selectedZoneId)) ||
    DISPATCH_ZONES[0];

  // Search Filtering
  const filteredMarkers = MAP_MARKERS.filter((marker) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      marker.name.toLowerCase().includes(q) ||
      marker.county.toLowerCase().includes(q) ||
      (marker.zipCodes && marker.zipCodes.some((z) => z.includes(q)));

    const matchesZone =
      selectedZoneId === 'ALL' || marker.zoneId === selectedZoneId;

    return matchesSearch && matchesZone;
  });

  // Automatically sync marker and zone when a search query matches
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const match = MAP_MARKERS.find(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.county.toLowerCase().includes(q) ||
          m.zipCodes.some((z) => z.includes(q)),
      );
      if (match) {
        setSelectedMarker(match);
        setSelectedZoneId(match.zoneId);
      }
    }
  }, [searchQuery]);

  const handleSelectZone = (zoneId: string) => {
    console.info('[ServiceAreaMap] Zone selected:', { zoneId });
    setSelectedZoneId(zoneId);
    if (zoneId !== 'ALL') {
      const defaultMarker = MAP_MARKERS.find((m) => m.zoneId === zoneId);
      if (defaultMarker) setSelectedMarker(defaultMarker);
    }
  };

  const handleSelectMarker = (marker: MapMarker) => {
    console.info('[ServiceAreaMap] Marker selected:', { marker });
    setSelectedMarker(marker);
    setSelectedZoneId(marker.zoneId);
  };

  return (
    <section
      id="interactive-service-map"
      aria-label="Interactive Commercial Fleet Dispatch Map"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      {/* SECTION HEADER: Technical Dispatch Terminal Identity */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#242C37]">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-primary font-bold">
              GPS TELEMETRY &amp; OPERATIONAL BOUNDARIES
            </span>
          </div>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.015em] text-[#F4F4F2] leading-[0.94] [text-wrap:balance]">
            <span>INTERACTIVE DISPATCH MAP</span>
            <span className="block text-[#C5CAD4] mt-1">PINELLAS &amp; TAMPA BAY ZONES.</span>
          </h2>
          <p className="mt-3.5 max-w-2xl font-sans text-sm sm:text-base leading-relaxed text-[#9DA3AF]">
            Real-time coverage radar and response windows. Headquartered in St. Petersburg with dedicated haulers and rubber track loaders staged across three primary dispatch zones.
          </p>
        </div>

        {/* Live Terminal Status Tag */}
        <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
          <div className="inline-flex items-center gap-2 border border-[#262E3B] bg-[#0E1217] px-3 py-1.5 rounded-[2px]">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
              DISPATCH TERMINAL ONLINE
            </span>
          </div>
          <span className="font-mono text-[0.6875rem] text-[#707B8C] tracking-[0.14em] uppercase tabular-nums">
            ST. PETE HQ • 27.7676° N, 82.6403° W
          </span>
        </div>
      </div>

      {/* FILTER & CONTROL BAR */}
      <div className="mt-8 bg-[#0A0D11] border border-[#202732] p-3 sm:p-4 rounded-[2px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Zone Selector Buttons (8 cols) */}
          <div className="md:col-span-8 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectZone('ALL')}
              className={cn(
                'px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] transition-all rounded-[2px] cursor-pointer',
                selectedZoneId === 'ALL'
                  ? 'bg-white text-black shadow-[0_0_12px_rgba(255,255,255,0.4)]'
                  : 'text-[#A0A8B6] hover:text-white hover:bg-[#141820]',
              )}
            >
              ALL TERRITORIES
            </button>

            {DISPATCH_ZONES.map((zone) => {
              const isSelected = selectedZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelectZone(zone.id)}
                  className={cn(
                    'px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] transition-all rounded-[2px] flex items-center gap-2 cursor-pointer',
                    isSelected
                      ? 'text-white'
                      : 'text-[#A0A8B6] hover:text-white hover:bg-[#141820]',
                  )}
                  style={{
                    backgroundColor: isSelected ? zone.color : 'transparent',
                    boxShadow: isSelected ? `0 0 14px ${zone.color}66` : 'none',
                  }}
                >
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: zone.accentColor }}
                  />
                  <span>ZONE {zone.zoneNumber} • {zone.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Municipality / City Quick Search (4 cols) */}
          <div className="md:col-span-4 relative">
            <label htmlFor={searchInputId} className="sr-only">
              Search cities, neighborhoods, or zip codes
            </label>
            <div className="relative flex items-center">
              <Search className="absolute left-3 size-3.5 text-[#707B8C] pointer-events-none" />
              <input
                id={searchInputId}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city or zip (e.g. 33701, Tampa)..."
                className="w-full bg-[#10141A] border border-[#242C37] pl-9 pr-8 py-1.5 text-xs text-white placeholder-[#707B8C] font-mono focus:border-primary focus:outline-none rounded-[2px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 text-[#707B8C] hover:text-white text-xs font-mono"
                  aria-label="Clear search query"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Live Search Response Bar */}
        {searchQuery.trim() !== '' && (
          <div className="mt-3 pt-2.5 border-t border-[#1C232E] flex flex-wrap items-center justify-between text-xs font-mono">
            {filteredMarkers.length > 0 ? (
              <span className="text-emerald-400 flex items-center gap-2">
                <Zap className="size-3.5 text-emerald-400 animate-pulse" />
                <span>
                  FOUND: <strong>{filteredMarkers[0].name}</strong> — {filteredMarkers[0].county} County ({filteredMarkers[0].dispatchTime} ETA)
                </span>
              </span>
            ) : (
              <span className="text-[#FBBF24] flex items-center gap-2">
                <ShieldCheck className="size-3.5 text-[#FBBF24]" />
                <span>
                  CUSTOM DISPATCH ZONE — Call (727) 285-8884 for immediate long-haul mobilization quote.
                </span>
              </span>
            )}
            <span className="text-[#707B8C] text-[0.6875rem]">
              FILTERED {filteredMarkers.length} ACTIVE DISPATCH NODE{filteredMarkers.length === 1 ? '' : 'S'}
            </span>
          </div>
        )}
      </div>

      {/* MAIN TECHNICAL RADAR MAP & TELEMETRY TERMINAL */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        
        {/* ==================================================================== */}
        {/* LEFT COLUMN (7 COLS): TECHNICAL SVG GRID RADAR MAP                   */}
        {/* ==================================================================== */}
        <div className="lg:col-span-7 flex flex-col justify-between border border-[#202732] bg-[#07090C] rounded-[2px] overflow-hidden relative group">
          
          {/* Top Bar: Coordinate Reticles & Display Toggles */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A0D11] border-b border-[#1E2530] text-xs font-mono text-[#8A93A2]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-primary">
                <Crosshair className="size-3.5" />
                <span className="font-bold tracking-wider uppercase">RADAR GRID: WGS84</span>
              </span>
              <span className="hidden sm:inline-block text-[#3E4756]">•</span>
              <span className="hidden sm:inline-block tracking-widest uppercase">
                SCALE: 1:250,000
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowRadarRings(!showRadarRings)}
                className={cn(
                  'flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer',
                  showRadarRings ? 'text-white font-semibold' : 'text-[#606A78]',
                )}
                aria-pressed={showRadarRings}
              >
                <Layers className="size-3" />
                <span>RINGS</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCityLabels(!showCityLabels)}
                className={cn(
                  'flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer',
                  showCityLabels ? 'text-white font-semibold' : 'text-[#606A78]',
                )}
                aria-pressed={showCityLabels}
              >
                <MapPin className="size-3" />
                <span>LABELS</span>
              </button>
            </div>
          </div>

          {/* SVG Map Canvas Container */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] bg-[#050608] flex items-center justify-center p-2 sm:p-4 select-none overflow-hidden">
            
            <svg
              viewBox={MAP_RADAR_CONFIG.viewBox}
              className="w-full h-full"
              role="img"
              aria-label="Map showing A1 Services coverage zones in Pinellas and Tampa Bay"
            >
              <defs>
                {/* Technical Grid Pattern */}
                <pattern
                  id="tech-grid"
                  width={MAP_RADAR_CONFIG.gridStep}
                  height={MAP_RADAR_CONFIG.gridStep}
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d={`M ${MAP_RADAR_CONFIG.gridStep} 0 L 0 0 0 ${MAP_RADAR_CONFIG.gridStep}`}
                    fill="none"
                    stroke="#161B22"
                    strokeWidth="0.75"
                  />
                  <circle cx="0" cy="0" r="1" fill="#242C37" />
                </pattern>

                {/* Sub-grid 10px pattern */}
                <pattern
                  id="tech-subgrid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 10 0 L 0 0 0 10"
                    fill="none"
                    stroke="#0F131A"
                    strokeWidth="0.5"
                  />
                </pattern>

                {/* Glow Filters */}
                <filter id="red-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="hq-pulse" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* 1. Technical Background Grids */}
              <rect width="100%" height="100%" fill="#050709" />
              <rect width="100%" height="100%" fill="url(#tech-subgrid)" />
              <rect width="100%" height="100%" fill="url(#tech-grid)" opacity="0.8" />

              {/* 2. Water Bodies (Tampa Bay, Old Tampa Bay, Gulf of Mexico) */}
              <g id="water-bodies" opacity="0.6">
                {/* Gulf of Mexico (West side) */}
                <path
                  d="M 0 0 L 160 0 L 170 180 L 160 290 L 160 460 L 0 520 Z"
                  fill="#080C12"
                  stroke="#16202E"
                  strokeWidth="0.5"
                />
                {/* Tampa Bay Interior Body */}
                <path
                  d="M 270 230 C 290 280, 310 320, 290 380 C 270 410, 310 450, 370 420 C 400 390, 340 330, 330 270 C 320 220, 280 210, 270 230 Z"
                  fill="#090E17"
                  stroke="#1A2433"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <text x="310" y="340" fill="#2A384C" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="0.2em">
                  TAMPA BAY
                </text>
                <text x="220" y="470" fill="#1F2A38" fontSize="8" fontFamily="JetBrains Mono" letterSpacing="0.2em">
                  GULF OF MEXICO
                </text>
              </g>

              {/* 3. Radar Distance Rings from St. Pete HQ */}
              {showRadarRings && (
                <g id="radar-rings" stroke="#253040" strokeWidth="0.75" fill="none">
                  {MAP_RADAR_CONFIG.rings.map((ring) => (
                    <g key={ring.radius}>
                      <circle
                        cx={MAP_RADAR_CONFIG.hqLocation.x}
                        cy={MAP_RADAR_CONFIG.hqLocation.y}
                        r={ring.radius}
                        strokeDasharray="3 3"
                        opacity="0.6"
                      />
                      <text
                        x={MAP_RADAR_CONFIG.hqLocation.x + 8}
                        y={MAP_RADAR_CONFIG.hqLocation.y - ring.radius + 12}
                        fill="#5A6678"
                        fontSize="7.5"
                        fontFamily="JetBrains Mono"
                        letterSpacing="0.1em"
                      >
                        {ring.label}
                      </text>
                    </g>
                  ))}

                  {/* Concentric Crosshair Spokes */}
                  <line
                    x1={MAP_RADAR_CONFIG.hqLocation.x - 220}
                    y1={MAP_RADAR_CONFIG.hqLocation.y}
                    x2={MAP_RADAR_CONFIG.hqLocation.x + 220}
                    y2={MAP_RADAR_CONFIG.hqLocation.y}
                    stroke="#1E2734"
                    strokeWidth="0.75"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1={MAP_RADAR_CONFIG.hqLocation.x}
                    y1={MAP_RADAR_CONFIG.hqLocation.y - 230}
                    x2={MAP_RADAR_CONFIG.hqLocation.x}
                    y2={MAP_RADAR_CONFIG.hqLocation.y + 120}
                    stroke="#1E2734"
                    strokeWidth="0.75"
                    strokeDasharray="4 4"
                  />
                </g>
              )}

              {/* 4. Interactive Territory Polygons */}
              <g id="territory-polygons">
                {DISPATCH_ZONES.map((zone) => {
                  const isSelected = selectedZoneId === zone.id || selectedZoneId === 'ALL';
                  const isHovered = hoveredZoneId === zone.id;

                  return (
                    <g
                      key={zone.id}
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => handleSelectZone(zone.id)}
                      onMouseEnter={() => setHoveredZoneId(zone.id)}
                      onMouseLeave={() => setHoveredZoneId(null)}
                    >
                      {/* Territory Polygon Fill */}
                      <path
                        d={zone.path}
                        fill={zone.color}
                        fillOpacity={isSelected ? (isHovered ? 0.35 : 0.22) : 0.08}
                        stroke={isSelected ? zone.accentColor : '#2A3340'}
                        strokeWidth={isSelected ? (isHovered ? 2.5 : 1.75) : 0.75}
                        strokeDasharray={zone.id === 'ZONE-03' ? '4 2' : 'none'}
                        className="transition-all duration-200"
                      />

                      {/* Zone Center Label */}
                      <g transform={`translate(${zone.center.x}, ${zone.center.y})`}>
                        <rect
                          x="-45"
                          y="-10"
                          width="90"
                          height="20"
                          fill="#080B10"
                          stroke={isSelected ? zone.accentColor : '#242C37'}
                          strokeWidth="1"
                          rx="2"
                          opacity={isSelected ? 0.95 : 0.7}
                        />
                        <text
                          x="0"
                          y="4"
                          textAnchor="middle"
                          fill={isSelected ? '#FFFFFF' : '#8A93A2'}
                          fontSize="9"
                          fontFamily="Barlow Condensed"
                          fontWeight="700"
                          letterSpacing="0.1em"
                        >
                          ZONE {zone.zoneNumber} • {zone.shortName}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>

              {/* 4.5 Major Transit Arteries & Causeway Bridges */}
              <g id="transit-corridors">
                {TRANSIT_CORRIDORS.map((corridor) => (
                  <g key={corridor.id}>
                    <path
                      d={corridor.path}
                      fill="none"
                      stroke="#3B4657"
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                    />
                    <rect
                      x={corridor.labelPos.x - 14}
                      y={corridor.labelPos.y - 6}
                      width="28"
                      height="12"
                      fill="#06080B"
                      stroke="#222B38"
                      strokeWidth="0.75"
                      rx="1"
                    />
                    <text
                      x={corridor.labelPos.x}
                      y={corridor.labelPos.y + 3}
                      textAnchor="middle"
                      fill="#8E9AA8"
                      fontSize="6.5"
                      fontFamily="JetBrains Mono"
                      fontWeight="600"
                      letterSpacing="0.05em"
                    >
                      {corridor.code}
                    </text>
                  </g>
                ))}
              </g>

              {/* 5. Key City Tactical Markers */}
              <g id="tactical-markers">
                {filteredMarkers.map((marker) => {
                  const isSelected = selectedMarker?.id === marker.id;
                  const zone = DISPATCH_ZONES.find((z) => z.id === marker.zoneId);
                  const markerColor = marker.isHq
                    ? '#C81012'
                    : zone?.accentColor || '#8A93A2';

                  return (
                    <g
                      key={marker.id}
                      className="cursor-pointer group/marker"
                      onClick={() => handleSelectMarker(marker)}
                    >
                      {/* Pulse Ring for Dispatch HQ */}
                      {marker.isHq && !shouldReduceMotion && (
                        <circle
                          cx={marker.x}
                          cy={marker.y}
                          r="12"
                          fill="none"
                          stroke="#C81012"
                          strokeWidth="1.5"
                          className="animate-ping origin-center opacity-70"
                        />
                      )}

                      {/* Active Marker Ring */}
                      {isSelected && (
                        <circle
                          cx={marker.x}
                          cy={marker.y}
                          r={marker.isHq ? 10 : 8}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                          strokeDasharray="2 2"
                        />
                      )}

                      {/* Center Node Dot */}
                      <circle
                        cx={marker.x}
                        cy={marker.y}
                        r={marker.isHq ? 5 : 3.5}
                        fill={markerColor}
                        stroke="#07090C"
                        strokeWidth="1.5"
                        filter={marker.isHq ? 'url(#red-glow)' : 'none'}
                        className="transition-transform duration-200 group-hover/marker:scale-125"
                      />

                      {/* City Name Label */}
                      {showCityLabels && (
                        <g>
                          <rect
                            x={marker.x + 8}
                            y={marker.y - 7}
                            width={marker.name.length * 5.4 + 10}
                            height="14"
                            fill="#0A0D12"
                            stroke={isSelected ? '#FFFFFF' : '#1C232E'}
                            strokeWidth="0.75"
                            rx="1"
                            opacity={isSelected ? 0.95 : 0.8}
                          />
                          <text
                            x={marker.x + 12}
                            y={marker.y + 3.5}
                            fill={isSelected ? '#FFFFFF' : marker.isHq ? '#FF7A7D' : '#C5CAD4'}
                            fontSize="8"
                            fontFamily="JetBrains Mono"
                            fontWeight={marker.isHq || isSelected ? '700' : '500'}
                            letterSpacing="0.04em"
                          >
                            {marker.name}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* 6. Tactical Corner Grid Coordinate Marks */}
              <g fill="#404B5A" fontSize="7" fontFamily="JetBrains Mono">
                <text x="8" y="16">NW 28°15&apos;N / 82°50&apos;W</text>
                <text x="500" y="16">NE 28°15&apos;N / 82°20&apos;W</text>
                <text x="8" y="510">SW 27°40&apos;N / 82°50&apos;W</text>
                <text x="500" y="510">SE 27°40&apos;N / 82°20&apos;W</text>
              </g>
            </svg>

            {/* Tactical Crosshair Watermark in Corner */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 font-mono text-[0.65rem] text-primary bg-[#0A0D11]/90 px-2 py-0.5 border border-[#202732] pointer-events-none">
              <span className="size-1.5 bg-primary" />
              <span>RADAR LOCK • {activeZone.id}</span>
            </div>
          </div>

          {/* Quick-Tap Municipality Selector for Active Zone */}
          <div className="p-3 sm:p-4 bg-[#080B0F] border-t border-[#1E2530]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[0.6875rem] text-[#8A93A2] uppercase tracking-[0.16em] font-semibold">
                SECTOR NODES ({activeZone.shortName.toUpperCase()}):
              </span>
              <span className="font-mono text-[0.65rem] text-[#606A78] uppercase">
                CLICK TO FOCUS DISPATCH
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              {MAP_MARKERS.filter((m) => selectedZoneId === 'ALL' || m.zoneId === activeZone.id).map((m) => {
                const isCurrent = selectedMarker?.id === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMarker(m)}
                    className={cn(
                      'px-2.5 py-1 text-xs font-mono rounded-[2px] transition-colors cursor-pointer border text-left',
                      isCurrent
                        ? 'border-primary bg-primary/20 text-white font-bold'
                        : 'border-[#202732] bg-[#0E1217] text-[#9DA3AF] hover:text-white hover:border-[#384355]'
                    )}
                  >
                    {m.name.replace(' (Dispatch HQ)', '')}
                    {m.isHq && <span className="ml-1 text-primary text-[0.65rem] font-bold">★HQ</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Bar: Map Legend & Direct Tip */}
          <div className="p-3 sm:p-4 bg-[#0A0D11] border-t border-[#1E2530] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#8A93A2]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#C81012]" />
                <span className="text-[#C5CAD4]">Zone 01: Pinellas Core</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#2B6CB0]" />
                <span className="text-[#C5CAD4]">Zone 02: Tampa Metro</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#D69E2E]" />
                <span className="text-[#C5CAD4]">Zone 03: Pasco / North</span>
              </span>
            </div>

            <span className="text-[0.6875rem] text-[#606A78] uppercase">
              CLICK ANY CITY OR ZONE TO AUDIT DISPATCH WINDOW
            </span>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* RIGHT COLUMN (5 COLS): LIVE DISPATCH TELEMETRY TERMINAL              */}
        {/* ==================================================================== */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-[#262E3B] bg-[#0E1217] rounded-[2px] p-6 sm:p-7 relative overflow-hidden">
          
          {/* Top Indicator Strip */}
          <div
            className="absolute top-0 left-0 right-0 h-[3px]"
            style={{ backgroundColor: activeZone.color }}
          />

          <div>
            {/* Telemetry Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-[#202732]">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.20em] text-primary font-bold tabular-nums">
                  DISPATCH TELEMETRY • {activeZone.id}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-[-0.01em] text-white mt-1 leading-tight [text-wrap:balance]">
                  {activeZone.name}
                </h3>
              </div>

              <div className="text-right">
                <span className="font-mono text-[0.6875rem] text-[#707B8C] uppercase tracking-wider block">
                  ZONE CODE
                </span>
                <span className="font-mono text-lg font-bold text-white tabular-nums">
                  0{activeZone.zoneNumber}
                </span>
              </div>
            </div>

            {/* Selected Location / Target Hub Focus */}
            {selectedMarker && (
              <div className="mt-5 border border-[#242C38] bg-[#0A0D11] p-3.5 rounded-[2px]">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#8A93A2] uppercase tracking-wider">
                    TARGET JOBSITE NODE
                  </span>
                  <span className="text-primary font-bold uppercase tracking-wider">
                    {selectedMarker.isHq ? 'HQ DISPATCH BASE' : 'MUNICIPAL HUB'}
                  </span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <p className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-white">
                    {selectedMarker.name}
                  </p>
                  <p className="font-mono text-xs text-emerald-400 font-bold tabular-nums">
                    EST. {selectedMarker.dispatchTime}
                  </p>
                </div>
              </div>
            )}

            {/* Key Operational Spec Data Matrix */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="border border-[#1E2530] bg-[#0A0D11] p-3 rounded-[2px]">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#707B8C] leading-none flex items-center gap-1.5">
                  <Clock className="size-3 text-primary" />
                  <span>MOBILIZATION WINDOW</span>
                </p>
                <p className="font-mono text-xs sm:text-[13px] font-bold text-white mt-1.5 tabular-nums">
                  {activeZone.dispatchTime}
                </p>
              </div>

              <div className="border border-[#1E2530] bg-[#0A0D11] p-3 rounded-[2px]">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#707B8C] leading-none flex items-center gap-1.5">
                  <Truck className="size-3 text-primary" />
                  <span>COVERAGE RADIUS</span>
                </p>
                <p className="font-mono text-xs sm:text-[13px] font-bold text-white mt-1.5 tabular-nums">
                  {activeZone.radius}
                </p>
              </div>
            </div>

            {/* Staged Equipment Blueprint */}
            <div className="mt-5 border-t border-[#1E2530] pt-4">
              <p className="font-display text-xs uppercase tracking-[0.16em] text-white font-bold mb-2 leading-none">
                Stationed Equipment in This Sector
              </p>
              <p className="font-sans text-xs sm:text-sm text-[#C5CAD4] leading-relaxed">
                {activeZone.equipmentStaged}
              </p>
            </div>

            {/* Zone Capabilities Checklist */}
            <div className="mt-5 border-t border-[#1E2530] pt-4">
              <p className="font-display text-xs uppercase tracking-[0.16em] text-white font-bold mb-2.5 leading-none">
                Immediate Operating Capabilities
              </p>
              <ul className="space-y-2">
                {activeZone.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-xs text-[#9DA3AF] font-sans leading-relaxed">
                    <ChevronRight className="size-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-7 pt-5 border-t border-[#202732] flex flex-col sm:flex-row items-center gap-3">
            <Link
              id="map-quote-cta"
              href="/contact"
              className={cn(buttonVariants({ variant: 'default', size: 'sm' }), 'w-full sm:flex-1 gap-2')}
            >
              <span>REQUEST QUOTE IN {activeZone.shortName.toUpperCase()}</span>
              <ArrowRight className="size-3.5" />
            </Link>

            <a
              id="map-phone-cta"
              href={siteConfig.phoneHref}
              className={cn(buttonVariants({ variant: 'secondary', size: 'sm' }), 'w-full sm:w-auto')}
            >
              <Phone className="size-3.5 text-primary" />
              <span className="font-mono tabular-nums">{siteConfig.phone}</span>
            </a>
          </div>

          <div className="mt-3 flex items-center justify-between text-[0.7rem] text-[#707B8C] font-mono">
            <span className="flex items-center gap-1">
              <ShieldCheck className="size-3 text-primary" />
              <span>LICENSED &amp; FULLY INSURED</span>
            </span>
            <span>NO BROKER SURCHARGES</span>
          </div>

        </div>

      </div>
    </section>
  );
}
