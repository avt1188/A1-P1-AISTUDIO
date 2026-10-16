/**
 * Interactive Service Area Map Configuration and Territory Data
 *
 * This configuration module provides all spatial, logistical, and technical
 * metadata for A1 Services' interactive service area map:
 * - Geometric coordinates and SVG vector boundaries for the Tampa Bay / Pinellas peninsula.
 * - Dispatch zones (Zone 01: Pinellas County, Zone 02: Hillsborough County, Zone 03: Pasco & Environs).
 * - High-precision telemetry coordinates, estimated mobilization times, and stationed equipment.
 * - Key municipal tactical markers with localized dispatch response metrics.
 *
 * Use Cases:
 * 1. Rendering the interactive SVG radar/grid map on the ServiceAreasPage.
 * 2. Instant lookup of response times and equipment staging for residential and commercial customers.
 * 3. Automated non-destructive verification in test scripts.
 */

export interface MapMarker {
  id: string;
  name: string;
  zoneId: string;
  x: number;
  y: number;
  isHq?: boolean;
  dispatchTime: string;
  county: string;
  zipCodes: string[];
}

export interface TransitCorridor {
  id: string;
  name: string;
  code: string;
  path: string;
  labelPos: { x: number; y: number };
}

export interface DispatchZone {
  id: string;
  zoneNumber: string;
  name: string;
  shortName: string;
  subtitle: string;
  coordinates: string;
  radius: string;
  dispatchTime: string;
  equipmentStaged: string;
  status: 'ACTIVE_IMMEDIATE' | 'DAILY_SCHEDULED' | 'REGIONAL_ON_DEMAND';
  statusLabel: string;
  color: string;
  accentColor: string;
  center: { x: number; y: number };
  path: string; // SVG path for territory region
  cities: string[];
  capabilities: string[];
}

export interface MapRadarConfig {
  gridStep: number;
  viewBox: string;
  hqLocation: { x: number; y: number; label: string; coords: string };
  rings: { radius: number; label: string }[];
}

export const MAP_RADAR_CONFIG: MapRadarConfig = {
  gridStep: 40,
  viewBox: '0 0 640 520',
  hqLocation: {
    x: 240,
    y: 390,
    label: 'A1 DISPATCH HQ • ST. PETERSBURG',
    coords: '27.7676° N, 82.6403° W',
  },
  rings: [
    { radius: 70, label: '15 MI CORE RADIUS' },
    { radius: 140, label: '30 MI METRO RADIUS' },
    { radius: 210, label: '50 MI REGIONAL LIMIT' },
  ],
};

export const TRANSIT_CORRIDORS: TransitCorridor[] = [
  {
    id: 'i275-howard-frankland',
    name: 'Howard Frankland Bridge',
    code: 'I-275',
    path: 'M 255 330 C 295 320, 345 305, 385 295',
    labelPos: { x: 315, y: 310 },
  },
  {
    id: 'sr60-courtney-campbell',
    name: 'Courtney Campbell Causeway',
    code: 'SR-60',
    path: 'M 245 255 C 285 250, 325 245, 365 245',
    labelPos: { x: 300, y: 242 },
  },
  {
    id: 'gandy-bridge',
    name: 'Gandy Bridge',
    code: 'US-92',
    path: 'M 265 370 C 305 365, 345 355, 375 350',
    labelPos: { x: 320, y: 360 },
  },
  {
    id: 'skyway-bridge',
    name: 'Sunshine Skyway',
    code: 'I-275 S',
    path: 'M 240 440 C 245 470, 255 490, 260 515',
    labelPos: { x: 260, y: 475 },
  },
];

export const DISPATCH_ZONES: DispatchZone[] = [
  {
    id: 'ZONE-01',
    zoneNumber: '01',
    name: 'Pinellas County (Primary Operating Hub)',
    shortName: 'Pinellas Core',
    subtitle: 'Immediate & Same-Day Mobilization Guaranteed',
    coordinates: '27.8764° N, 82.7779° W',
    radius: '0 - 20 Miles from St. Pete HQ',
    dispatchTime: '15 - 45 Minutes',
    equipmentStaged: 'Silverado 1500 Rig + 14,000-lb Hydraulic Dump Trailer + Rubber Track Loader',
    status: 'ACTIVE_IMMEDIATE',
    statusLabel: 'PRIORITY IMMEDIATE DISPATCH',
    color: '#C81012',
    accentColor: '#E5181B',
    center: { x: 230, y: 310 },
    // SVG contour for Pinellas Peninsula
    path: 'M 195 160 L 255 160 L 275 220 L 285 270 L 305 320 L 285 410 L 245 440 L 210 430 L 180 370 L 175 280 L 185 210 Z',
    cities: [
      'St. Petersburg',
      'Clearwater',
      'Largo',
      'Dunedin',
      'Pinellas Park',
      'Palm Harbor',
      'Tarpon Springs',
      'Safety Harbor',
      'Seminole',
      'Gulfport',
      'Madeira Beach',
      'Oldsmar',
    ],
    capabilities: [
      'Rapid hydraulic dump trailer delivery & same-day swaps',
      '2×10 Timber driveway surface protection pre-laid',
      'Commercial skid steer lot clearing & grading crews',
      'Immediate post-storm emergency tree & structural clearing',
    ],
  },
  {
    id: 'ZONE-02',
    zoneNumber: '02',
    name: 'Hillsborough County & Tampa Metro',
    shortName: 'Tampa Metro',
    subtitle: 'Daily Scheduled Dispatch & Commercial Contractor Fleet',
    coordinates: '27.9506° N, 82.4572° W',
    radius: '15 - 40 Miles from St. Pete HQ',
    dispatchTime: '45 - 90 Minutes',
    equipmentStaged: 'Commercial Hauling Rigs + Roll-Off Containers + Heavy Demo Teams',
    status: 'DAILY_SCHEDULED',
    statusLabel: 'DAILY SCHEDULED RUNS',
    color: '#2B6CB0',
    accentColor: '#3182CE',
    center: { x: 440, y: 280 },
    // SVG contour for Hillsborough/Tampa area
    path: 'M 295 190 L 410 170 L 560 180 L 590 280 L 580 380 L 480 430 L 370 380 L 335 340 L 315 260 Z',
    cities: [
      'Tampa',
      'South Tampa',
      'Ybor City',
      'Westchase',
      'Carrollwood',
      'Town \'n\' Country',
      'Brandon',
      'Riverview',
      'Temple Terrace',
      'Plant City',
    ],
    capabilities: [
      'Commercial construction dumpster placement & swaps',
      'Concrete, masonry, and demolition bulk hauling',
      'Commercial facility and warehouse cleanouts',
      'Scheduled general contractor multi-site logistics',
    ],
  },
  {
    id: 'ZONE-03',
    zoneNumber: '03',
    name: 'Pasco & Northern Coastal Environs',
    shortName: 'Pasco & North',
    subtitle: 'Regional Acreage Work & Disaster Recovery Operations',
    coordinates: '28.2442° N, 82.7193° W',
    radius: '30 - 60 Miles from St. Pete HQ',
    dispatchTime: 'Scheduled & Same-Day by Request',
    equipmentStaged: 'Compact Track Loader + Acreage Brush Cutters + Heavy Trailers',
    status: 'REGIONAL_ON_DEMAND',
    statusLabel: 'REGIONAL & SPECIAL OPERATIONS',
    color: '#D69E2E',
    accentColor: '#ECC94B',
    center: { x: 300, y: 110 },
    // SVG contour for Pasco/North boundary
    path: 'M 180 60 L 520 60 L 540 160 L 400 165 L 260 155 L 180 150 Z',
    cities: [
      'New Port Richey',
      'Trinity',
      'Holiday',
      'Land O\' Lakes',
      'Wesley Chapel',
      'Hudson',
      'Odessa',
      'Zephyrhills',
    ],
    capabilities: [
      'Large acreage clearing, forestry, and root extraction',
      'Multi-container residential and commercial renovation',
      'Hurricane recovery and fallen timber clearing',
      'Subgrade swale and foundation prep work',
    ],
  },
];

export const MAP_MARKERS: MapMarker[] = [
  // Pinellas Markers
  {
    id: 'stpete',
    name: 'St. Petersburg (Dispatch HQ)',
    zoneId: 'ZONE-01',
    x: 240,
    y: 390,
    isHq: true,
    dispatchTime: '15-30 min',
    county: 'Pinellas',
    zipCodes: ['33701', '33702', '33703', '33704', '33705', '33707', '33710', '33711', '33712', '33713', '33714', '33715'],
  },
  {
    id: 'clearwater',
    name: 'Clearwater',
    zoneId: 'ZONE-01',
    x: 215,
    y: 260,
    dispatchTime: '20-35 min',
    county: 'Pinellas',
    zipCodes: ['33755', '33756', '33759', '33761', '33763', '33764', '33765'],
  },
  {
    id: 'largo',
    name: 'Largo',
    zoneId: 'ZONE-01',
    x: 220,
    y: 300,
    dispatchTime: '20-35 min',
    county: 'Pinellas',
    zipCodes: ['33770', '33771', '33773', '33774', '33778'],
  },
  {
    id: 'dunedin',
    name: 'Dunedin',
    zoneId: 'ZONE-01',
    x: 205,
    y: 230,
    dispatchTime: '25-40 min',
    county: 'Pinellas',
    zipCodes: ['34698'],
  },
  {
    id: 'pinellaspark',
    name: 'Pinellas Park',
    zoneId: 'ZONE-01',
    x: 245,
    y: 345,
    dispatchTime: '15-30 min',
    county: 'Pinellas',
    zipCodes: ['33781', '33782'],
  },
  {
    id: 'palmharbor',
    name: 'Palm Harbor',
    zoneId: 'ZONE-01',
    x: 210,
    y: 195,
    dispatchTime: '25-40 min',
    county: 'Pinellas',
    zipCodes: ['34683', '34684', '34685'],
  },
  {
    id: 'tarpon',
    name: 'Tarpon Springs',
    zoneId: 'ZONE-01',
    x: 205,
    y: 165,
    dispatchTime: '30-45 min',
    county: 'Pinellas',
    zipCodes: ['34688', '34689'],
  },
  {
    id: 'safetyharbor',
    name: 'Safety Harbor',
    zoneId: 'ZONE-01',
    x: 265,
    y: 250,
    dispatchTime: '25-40 min',
    county: 'Pinellas',
    zipCodes: ['34695'],
  },
  {
    id: 'gulfport',
    name: 'Gulfport',
    zoneId: 'ZONE-01',
    x: 220,
    y: 410,
    dispatchTime: '15-30 min',
    county: 'Pinellas',
    zipCodes: ['33707', '33711'],
  },
  {
    id: 'seminole',
    name: 'Seminole',
    zoneId: 'ZONE-01',
    x: 205,
    y: 340,
    dispatchTime: '20-35 min',
    county: 'Pinellas',
    zipCodes: ['33772', '33776', '33777'],
  },

  // Hillsborough Markers
  {
    id: 'tampa',
    name: 'Downtown Tampa',
    zoneId: 'ZONE-02',
    x: 420,
    y: 290,
    dispatchTime: '45-60 min',
    county: 'Hillsborough',
    zipCodes: ['33602', '33606', '33607'],
  },
  {
    id: 'southtampa',
    name: 'South Tampa',
    zoneId: 'ZONE-02',
    x: 380,
    y: 335,
    dispatchTime: '35-50 min',
    county: 'Hillsborough',
    zipCodes: ['33609', '33611', '33616', '33629'],
  },
  {
    id: 'westchase',
    name: 'Westchase',
    zoneId: 'ZONE-02',
    x: 320,
    y: 225,
    dispatchTime: '35-50 min',
    county: 'Hillsborough',
    zipCodes: ['33626'],
  },
  {
    id: 'carrollwood',
    name: 'Carrollwood',
    zoneId: 'ZONE-02',
    x: 390,
    y: 215,
    dispatchTime: '40-60 min',
    county: 'Hillsborough',
    zipCodes: ['33618', '33624', '33625'],
  },
  {
    id: 'brandon',
    name: 'Brandon',
    zoneId: 'ZONE-02',
    x: 510,
    y: 320,
    dispatchTime: '55-75 min',
    county: 'Hillsborough',
    zipCodes: ['33510', '33511'],
  },
  {
    id: 'ybor',
    name: 'Ybor City',
    zoneId: 'ZONE-02',
    x: 450,
    y: 275,
    dispatchTime: '45-60 min',
    county: 'Hillsborough',
    zipCodes: ['33605'],
  },

  // Pasco Markers
  {
    id: 'npr',
    name: 'New Port Richey',
    zoneId: 'ZONE-03',
    x: 205,
    y: 120,
    dispatchTime: '45-70 min',
    county: 'Pasco',
    zipCodes: ['34652', '34653', '34654'],
  },
  {
    id: 'trinity',
    name: 'Trinity',
    zoneId: 'ZONE-03',
    x: 265,
    y: 135,
    dispatchTime: '45-70 min',
    county: 'Pasco',
    zipCodes: ['34655'],
  },
  {
    id: 'wesleychapel',
    name: 'Wesley Chapel',
    zoneId: 'ZONE-03',
    x: 440,
    y: 125,
    dispatchTime: '60-80 min',
    county: 'Pasco',
    zipCodes: ['33543', '33544', '33545'],
  },
  {
    id: 'landolakes',
    name: 'Land O\' Lakes',
    zoneId: 'ZONE-03',
    x: 370,
    y: 120,
    dispatchTime: '50-75 min',
    county: 'Pasco',
    zipCodes: ['34637', '34638', '34639'],
  },
];

/**
 * Retrieves a specific dispatch zone by its identifier.
 *
 * @param {string} id - The zone ID to lookup (e.g. 'ZONE-01').
 * @returns {DispatchZone | undefined} The matching zone or undefined.
 */
export function getZoneById(id: string): DispatchZone | undefined {
  console.info('[getZoneById] Looking up dispatch zone:', { id });
  return DISPATCH_ZONES.find((z) => z.id === id);
}

/**
 * Searches map markers or cities matching a query string (city name, county, or zip code).
 *
 * @param {string} query - City, neighborhood, zip code, or zone search term.
 * @returns {MapMarker[]} Filtered list of markers.
 */
export function searchLocations(query: string): MapMarker[] {
  console.info('[searchLocations] Searching locations with query:', { query });
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return MAP_MARKERS;

  return MAP_MARKERS.filter(
    (m) =>
      m.name.toLowerCase().includes(trimmed) ||
      m.county.toLowerCase().includes(trimmed) ||
      m.zoneId.toLowerCase().includes(trimmed) ||
      m.zipCodes.some((z) => z.includes(trimmed)),
  );
}
