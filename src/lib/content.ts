/**
 * Site content — transcribed from the approved Claude Design (v4) with the
 * service photos already in this repository. Only claims present in the verified
 * project data are used (see the trust audit in chats/chat1.md).
 */
import type { IconName } from '../components/icons';

const IMG = '/images/';

export const PHONE_DISPLAY = '727-666-4133';
export const PHONE_HREF = 'tel:+17276664133';
export const EMAIL = 'info@a1services.com';
export const INSTAGRAM_HANDLE = 'a1servicesfl';
export const INSTAGRAM_URL = 'https://instagram.com/a1servicesfl';

export interface Spec {
  label: string;
  value: string;
}

export interface Service {
  slug: string;
  number: string;
  tag: string;
  title: string;
  icon: IconName;
  /** Each service has its own image so one can change without affecting the others. */
  image: string;
  short: string;
  description: string;
  features: string[];
  specs: Spec[];
}

export const SERVICES: Service[] = [
  {
    slug: 'hauling-rental',
    number: '01',
    tag: 'HEAVY FLEET',
    title: 'Hauling & Rental',
    icon: 'trailer',
    image: IMG + 'service-hauling-rental.jpg',
    short: 'Roll-off dumpster rentals and heavy hauling trailers delivered on your project schedule.',
    description:
      'Flexible roll-off dumpster sizes and heavy-duty trailers for renovations, construction debris, roofing, and contractor hauling. Driveway-safe placement with fast dispatch across Pinellas County.',
    features: [
      'Roll-off dumpsters in multiple sizes',
      'Driveway-safe protective placement',
      'Flexible daily, weekly & contractor terms',
      'Prompt delivery & guaranteed haul-away',
    ],
    specs: [
      { label: 'Trailer Capacity', value: '14,000 lbs GVWR / 10,000+ lbs Payload' },
      { label: 'Box Dimensions', value: '7 ft × 14 ft × 24 in Heavy Steel' },
      { label: 'Surface Protection', value: 'Driveway Timber Runner Boards Included' },
      { label: 'Dispatch Timeline', value: 'Same-Day & Scheduled Delivery' },
    ],
  },
  {
    slug: 'debris-junk-removal',
    number: '02',
    tag: 'FULL CREW',
    title: 'Debris & Junk Removal',
    icon: 'debris',
    image: IMG + 'service-debris-junk.jpg',
    short: 'Full-service cleanouts for residential and commercial spaces. We load, haul, and safely dispose.',
    description:
      'From single-item pickups to full property cleanouts, we load, haul, and dispose of it all. No item too big, no mess too small — we do the heavy lifting so your space is cleared fast.',
    features: [
      'Furniture, appliances & mattresses',
      'Garage, attic & basement cleanouts',
      'Estate & foreclosure cleanouts',
      'Same-day & next-day service',
    ],
    specs: [
      { label: 'Crew Size', value: '2 to 4 Professional Loaders' },
      { label: 'Equipment Included', value: 'Commercial Dollies, Ramps, Straps & Hand Trucks' },
      { label: 'Disposal Route', value: 'Pinellas Transfer Stations & Donation Priority' },
      { label: 'Labor Policy', value: 'All Lifting, Staging & Sweeping Included' },
    ],
  },
  {
    slug: 'tree-lot-clearing',
    number: '03',
    tag: 'TRACK LOADER',
    title: 'Tree & Lot Clearing',
    icon: 'tree',
    image: IMG + 'service-tree-lot.jpg',
    short: 'Skid steer earthmoving, vegetation removal, site preparation, and lot grading with heavy equipment.',
    description:
      'Our compact track loader and heavy equipment handle lot clearing, brush removal, site prep, and light excavation. The right machinery to grade and clean up any residential or contractor site.',
    features: [
      'Lot, brush & land clearing',
      'Grading, leveling & drainage prep',
      'Heavy root & soil removal',
      'Site preparation for contractors',
    ],
    specs: [
      { label: 'Primary Machine', value: 'Compact Rubber Track Loader / Skid Steer' },
      { label: 'Ground Footprint', value: 'Low PSI Turf-Friendly Rubber Tracks' },
      { label: 'Tool Attachments', value: 'Hydraulic Root Grapple & Grading Bucket' },
      { label: 'Operator Skill', value: 'Certified Heavy Equipment Operator' },
    ],
  },
  {
    slug: 'storm-cleanup',
    number: '04',
    tag: 'EMERGENCY 24/7',
    title: 'Storm Cleanup',
    icon: 'storm',
    image: IMG + 'service-storm-cleanup.jpg',
    short: 'Emergency hurricane recovery, fallen limbs, flood debris haul-away, and rapid disaster response.',
    description:
      'Rapid-response storm debris removal across Pinellas County and Tampa Bay. We clear fallen limbs, water-damaged materials, and structural debris quickly and safely following severe weather.',
    features: [
      'Emergency post-storm dispatch',
      'Fallen branches & tree limb removal',
      'Flood & structural debris haul-away',
      'Commercial & residential properties',
    ],
    specs: [
      { label: 'Availability', value: '24/7 Rapid Disaster Dispatch' },
      { label: 'Coverage Area', value: 'Pinellas County & Coastal Barrier Islands' },
      { label: 'Hauling Rigs', value: 'Heavy Dump Trailers & Grapple Loaders' },
      { label: 'Insurance Status', value: 'Fully Insured for Emergency Operations' },
    ],
  },
];

export const PROCESS = [
  { n: '01', title: 'Call, text or send the form', body: 'You reach the operator directly at 727-666-4133. Jobsite photos by text help us quote accurately.' },
  { n: '02', title: 'Written quote first', body: 'A clear written price before we mobilize. No hidden tipping, fuel or mileage charges.' },
  { n: '03', title: 'Scheduled arrival', body: 'We confirm an arrival window. Timber runner boards go under every trailer jack and wheel.' },
  { n: '04', title: 'Haul-away & sweep-up', body: 'Loads go to licensed Pinellas County transfer stations, usable items are donated where possible, and the site is swept.' },
];

export const METRICS = [
  { value: '14,000 lb', label: 'GVWR dump trailer on dual 7k axles' },
  { value: '7×14 ft', label: 'Steel dump bed with 24 in sides' },
  { value: '3 counties', label: 'Pinellas, Hillsborough & Pasco' },
  { value: 'Same-day', label: 'Dispatch available in Pinellas County' },
];

export const FLEET = [
  {
    tag: 'UNIT 01 • PRIMARY HAULER',
    name: '7×14 ft Army Green Hydraulic Dump Trailer',
    specs: [
      { label: 'Payload Capacity', value: '10,000+ lbs Net Payload' },
      { label: 'Deck Dimensions', value: '7 ft × 14 ft × 24 in Sides' },
      { label: 'Dump Mechanism', value: '45° Hydraulic Scissor Lift' },
      { label: 'Gate System', value: 'Double Barn Door & Spreader' },
    ],
  },
  {
    tag: 'UNIT 02 • DISPATCH POWER RIG',
    name: 'White Chevrolet Silverado 1500 Commercial',
    specs: [
      { label: 'Tow Rating', value: '13,300 lbs Max Rated Tow' },
      { label: 'Cab Configuration', value: 'Crew Cab Fleet Package' },
      { label: 'Traction System', value: '4WD Heavy Mechanical Locking' },
      { label: 'Emergency Kit', value: 'Strobe Lighting & Commercial Straps' },
    ],
  },
];

export interface Review {
  quote: string;
  name: string;
  location: string;
  project: string;
}

export const REVIEWS: Review[] = [
  {
    quote:
      'Called at 8:00 AM and by 1:30 PM they had a 14-yard dump trailer positioned perfectly on our paver driveway with wood boards underneath. Hauled away an entire kitchen demolition without a single scratch on our property.',
    name: 'Sarah M.',
    location: 'St. Petersburg, FL',
    project: 'Kitchen Demolition & Shingle Removal',
  },
  {
    quote:
      'As a general contractor in Pinellas, I depend on fast swaps. A1 drops their army green dump trailer on schedule and hauls it the moment we finish loading. Hands down the most reliable hauling partner in Tampa Bay.',
    name: 'Dave R.',
    location: 'Clearwater, FL',
    project: 'Commercial Remodel Debris',
  },
  {
    quote:
      'Their crew cleared out overgrown Brazilian peppers, brush, and concrete footers from our commercial property using their track loader in less than a day. Straightforward pricing, professional operator, zero nonsense.',
    name: 'Melissa T.',
    location: 'Dunedin, FL',
    project: 'Lot Clearing & Skid Steer Grading',
  },
];

export const RECENT_WORK = [
  { src: IMG + 'service-skid-steer-crop.png', alt: 'Track loader grading and loading fill' },
  { src: IMG + 'service-tree-lot.jpg', alt: 'Lot clearing with a root grapple' },
  { src: IMG + 'a1-cinematic-hero.jpg', alt: 'Dump trailer unloading aggregate' },
];

export const EQUIPMENT: {
  unitCode: string;
  name: string;
  category: string;
  icon: IconName;
  image: string;
  description: string;
  specs: Spec[];
  applications: string[];
}[] = [
  {
    unitCode: 'UNIT 01',
    name: '7×14 ft Army Green Hydraulic Dump Trailer',
    category: 'Heavy Demolition & Bulk Hauling',
    icon: 'trailer',
    image: IMG + 'a1-cinematic-hero.jpg',
    description:
      'Our primary heavy hauler featuring a heavy-duty hydraulic scissor hoist, dual 7,000-lb Dexter axles, and a 14,000-lb GVWR rating. Equipped with heavy 10-gauge steel flooring, double barn doors with spreader gate, and integrated ramps for loading equipment or dense demolition waste.',
    specs: [
      { label: 'GVWR Rating', value: '14,000 lbs (Dual 7,000 lb Axles)' },
      { label: 'Payload Capacity', value: '10,000+ lbs Net Hauling Payload' },
      { label: 'Deck Dimensions', value: '7 ft Width × 14 ft Length × 24 in Sides' },
      { label: 'Hydraulic Hoist', value: 'Electric Power-Up / Power-Down Scissor' },
      { label: 'Safety Protection', value: 'Driveway Timber Pads Included' },
      { label: 'Tarp System', value: 'Integrated Commercial Mesh Roll-Tarp' },
    ],
    applications: [
      'Concrete slabs, brick pavers, tile, and asphalt removal',
      'Roofing tear-offs, plywood decking, and construction demolition',
      'Full residential estate, garage, and foreclosure cleanouts',
      'Bulk dirt, crushed stone, topsoil, and landscape fill',
    ],
  },
  {
    unitCode: 'UNIT 02',
    name: 'White Chevrolet Silverado 1500 Fleet Hauler',
    category: 'Primary Commercial Power Unit',
    icon: 'truck',
    image: IMG + 'a1-fleet-hero.jpg',
    description:
      'High-performance commercial Chevrolet Silverado 1500 featuring a high-torque V8 powertrain, custom black heavy-duty rims, commercial Class V towing hitch, and integrated electric trailer brake controller. Designed for rapid emergency dispatch across Pinellas County and tight residential maneuverability.',
    specs: [
      { label: 'Exterior Paint', value: 'Fleet Commercial White' },
      { label: 'Wheel Package', value: 'Custom Black High-Load Rims' },
      { label: 'Towing Rating', value: '13,300 lbs Max Rated Towing' },
      { label: 'Drivetrain', value: '4WD Heavy Mechanical Locking' },
      { label: 'Hitch Hardware', value: 'Class V Weight-Distributing Hitch' },
      { label: 'Safety Equipment', value: 'DOT Strobe Lighting & Commercial Tie-Downs' },
    ],
    applications: [
      'Rapid residential and contractor dispatch across Pinellas County',
      '24/7 post-hurricane emergency recovery and structural debris clearing',
      'Tight urban and residential driveway trailer spotting',
      'Equipment transport and multi-site haul-away logistics',
    ],
  },
  {
    unitCode: 'UNIT 03',
    name: 'Compact Rubber Track Loader / Skid Steer',
    category: 'Earthmoving & Land Clearing',
    icon: 'loader',
    image: IMG + 'service-skid-steer-crop.png',
    description:
      'High-torque compact track loader engineered for heavy lot clearing, rough grading, and debris handling. Non-marking rubber tracks distribute machine weight to protect finished turf and driveway edges while delivering commercial breakout force.',
    specs: [
      { label: 'Machine Weight', value: '8,200 lbs Operating Weight' },
      { label: 'Tipping Load', value: '5,500 lbs Rated Tip Capacity' },
      { label: 'Ground Pressure', value: 'Low PSI Rubber Track Footprint' },
      { label: 'Hydraulic Flow', value: 'High-Flow Auxiliary Circuit' },
      { label: 'Primary Attachments', value: 'Root Grapple & Tooth Grading Bucket' },
      { label: 'Operator Status', value: 'Certified Heavy Equipment Specialist' },
    ],
    applications: [
      'Overgrown lot clearing, brush eradication, and tree stump extraction',
      'Site grading, swale drainage contouring, and sub-base prep',
      'Concrete footing breakup and heavy debris trailer loading',
      'Contractor site preparation and landscaping backfill',
    ],
  },
  {
    unitCode: 'UNIT 04',
    name: 'Roll-Off Delivery Rigs & Containers',
    category: 'Containerized Waste Management',
    icon: 'rolloff',
    image: IMG + 'hero-dumpster-delivery.png',
    description:
      'Commercial hook-lift and cable delivery trucks designed for millimeter-precise roll-off dumpster drop-offs. Every container delivery includes driveway protection timber runners beneath the rollers to eliminate surface friction.',
    specs: [
      { label: 'Container Sizes', value: '15 & 20-Yard Heavy-Duty Steel Boxes' },
      { label: 'Deployment Method', value: 'Precision Hydraulic Hook-Lift' },
      { label: 'Surface Protection', value: 'Pre-Laid 2×10 Timber Runner Boards' },
      { label: 'Delivery Schedule', value: 'Same-Day & Next-Day Availability' },
      { label: 'Rental Terms', value: 'Daily, Weekend & Contractor Weekly' },
      { label: 'Disposal Route', value: 'Licensed Pinellas County Transfer Centers' },
    ],
    applications: [
      'Home renovation, kitchen & bathroom remodeling debris',
      'Commercial retail tenant clearouts and office refits',
      'Roofing tear-off projects and drywall disposal',
      'Multi-day residential decluttering and yard overhaul',
    ],
  },
];

export const STANDARDS: { title: string; icon: IconName; body: string }[] = [
  { title: 'Commercial Insurance', icon: 'shield', body: 'Every vehicle, trailer, and operator carries full commercial liability and equipment insurance. Certificates provided to commercial contractors on request.' },
  { title: 'Same-Day Mobilization', icon: 'schedule', body: 'Our fleet is centrally staged in Pinellas County for rapid dispatch across St. Petersburg, Clearwater, Largo, Dunedin, and surrounding barrier islands.' },
  { title: 'Driveway Protection', icon: 'timber', body: 'Heavy 2×10 wood planks are deployed under every trailer wheel and jack stand on residential pavers, stamped concrete, and asphalt.' },
];

export const VALUES = [
  { title: 'Upfront Honest Pricing', body: 'Guaranteed transparent quotes with zero hidden disposal or mileage fees. You know the exact price before our rigs mobilize.' },
  { title: 'Local Pinellas Ownership', body: 'We are your neighbors in St. Pete, Clearwater, and Largo. We treat your property, driveway, and neighborhood with genuine care.' },
  { title: 'Eco-Responsible Disposal', body: 'We sort materials for recycling and donate usable goods to local charities to divert clean items away from Florida landfills.' },
  { title: 'Driveway Protection Guaranteed', body: 'We deploy heavy timber boards beneath our dump trailers to ensure your pavers, concrete, and asphalt remain undamaged.' },
];

export const REGIONS = [
  {
    zone: 'ZONE 01',
    name: 'Pinellas County (Primary Zone)',
    subtitle: 'Immediate & Same-Day Dispatch Available',
    cities: ['St. Petersburg', 'Clearwater', 'Largo', 'Palm Harbor', 'Pinellas Park', 'Dunedin', 'Tarpon Springs', 'Safety Harbor', 'Seminole', 'Gulfport', 'Oldsmar', 'Madeira Beach'],
  },
  {
    zone: 'ZONE 02',
    name: 'Hillsborough & Tampa Metro',
    subtitle: 'Daily Scheduled Runs & Contractor Fleet',
    cities: ['Tampa', 'South Tampa', 'Ybor City', 'Westchase', 'Carrollwood', "Town 'n' Country", 'Brandon', 'Riverview', 'Temple Terrace', 'Plant City'],
  },
  {
    zone: 'ZONE 03',
    name: 'Pasco & Coastal Environs',
    subtitle: 'Flexible Regional Coverage & Acreage Work',
    cities: ['New Port Richey', 'Trinity', 'Holiday', "Land O' Lakes", 'Wesley Chapel', 'Hudson', 'Odessa', 'Zephyrhills'],
  },
];

export const GALLERY = [
  { src: IMG + 'hero-dumpster-delivery.png', alt: 'Roll-off dumpster delivery on a residential driveway' },
  { src: IMG + 'service-junk-removal.png', alt: 'Crew loading junk into a hauling truck' },
  { src: IMG + 'service-dumpster-rental.png', alt: 'Black roll-off dumpster filled with debris' },
  { src: IMG + 'service-skid-steer-crop.png', alt: 'Orange skid steer clearing a job site' },
  { src: IMG + 'about-crew.png', alt: 'A1 Services hauling crew in front of their truck' },
  { src: IMG + 'service-junk-removal.png', alt: 'Furniture and appliances removed from a home' },
];

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readingTime: string;
  body: string[];
}

export const POSTS: Post[] = [
  {
    slug: 'how-to-choose-the-right-dumpster-size',
    title: 'How to Choose the Right Dumpster Size for Your Project',
    excerpt: 'Not sure which roll-off dumpster you need? Here’s a simple guide to matching dumpster size to your cleanup or renovation project.',
    date: '2026-07-28',
    category: 'Dumpster Rental',
    image: IMG + 'service-dumpster-rental.png',
    readingTime: '4 min read',
    body: [
      'Choosing the right dumpster size saves money and hassle. Too small and you’re paying for a second haul; too large and you’re paying for space you don’t use.',
      'For small cleanouts and single-room renovations, a smaller roll-off is usually plenty. For full-home projects, roofing, or construction debris, you’ll want to size up.',
      'When in doubt, give us a call and describe your project. We’ll recommend the right size so you only pay for what you need.',
    ],
  },
  {
    slug: 'junk-removal-vs-dumpster-rental',
    title: 'Junk Removal vs. Dumpster Rental: Which Do You Need?',
    excerpt: 'Both get the junk gone, but one might be a better fit for your timeline and budget. Here’s how to decide.',
    date: '2026-07-10',
    category: 'Tips',
    image: IMG + 'service-junk-removal.png',
    readingTime: '5 min read',
    body: [
      'Junk removal is the hands-off option: our crew shows up, loads everything, and hauls it away the same day. It’s ideal when you want the work done for you.',
      'A dumpster rental is better when you’re working at your own pace over several days and want to fill it as you go.',
      'Still unsure? We’re happy to walk you through both options and help you pick the most cost-effective route.',
    ],
  },
  {
    slug: 'spring-cleanup-checklist',
    title: 'The Ultimate Spring Property Cleanup Checklist',
    excerpt: 'Get your home or business ready for the season with this room-by-room and yard cleanup checklist.',
    date: '2026-06-15',
    category: 'Guides',
    image: IMG + 'about-crew.png',
    readingTime: '6 min read',
    body: [
      'Spring is the perfect time to clear out the clutter that piled up over the winter. Start with the spaces you avoid: the garage, attic, and basement.',
      'Work outside next — haul off yard waste, old fencing, and storm debris so your property is ready for the warmer months.',
      'When the pile gets bigger than your bins, that’s where we come in. One call and we’ll haul it all away.',
    ],
  },
];

export const HOURS = [
  { day: 'Mon – Fri', time: '7:00 AM – 6:00 PM' },
  { day: 'Saturday', time: '8:00 AM – 4:00 PM' },
  { day: 'Sunday', time: 'By appointment' },
];

export const NAV = [
  { label: 'HOME', to: '/' },
  { label: 'SERVICES', to: '/services' },
  { label: 'EQUIPMENT', to: '/equipment' },
  { label: 'ABOUT US', to: '/about' },
  { label: 'SERVICE AREAS', to: '/service-areas' },
  { label: 'CONTACT', to: '/contact' },
];

export const SECONDARY_NAV = [
  { label: 'GALLERY', to: '/gallery' },
  { label: 'BLOG', to: '/blog' },
];

export const PAGE_HEROES = {
  services: { title: 'Fleet Services & Capabilities', desc: 'Heavy-duty dump trailer delivery, complete property cleanouts, skid steer land grading, and emergency hurricane response across Pinellas County.' },
  equipment: { title: 'Commercial Fleet & Specifications', desc: 'A1 Services deploys commercial-grade Chevrolet trucks, 14,000-lb hydraulic dump trailers, and rubber track loaders engineered for heavy jobsites across Pinellas County.' },
  about: { title: 'About A1 Services', desc: 'A locally owned commercial hauling fleet built on real machinery, upfront rates, and doing the job right every single time.' },
  areas: { title: 'Service Areas & Coverage', desc: 'Headquartered in Pinellas County with dedicated commercial rigs serving St. Petersburg, Clearwater, Tampa, and surrounding coastal communities.' },
  gallery: { title: 'Project Gallery', desc: 'A look at recent jobs — cleanouts, dumpster drop-offs, hauling, and equipment work. Tap any photo to view it larger.' },
  contact: { title: 'Request a Free Quote', desc: 'Detail your project specifications for instant operator response. Same-day commercial hauling and dump trailer drops available across Pinellas County.' },
  blog: { title: 'Field Guides & Project Tips', desc: 'Practical guidance on roll-off dumpster sizing, hazardous debris regulations, contractor logistics, and property cleanout preparation.' },
} as const;

export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Commercial Contractor Account',
  'Emergency Storm / Hurricane Cleanup',
  'Other Heavy Hauling Service',
];

export const formatDate = (d: string) =>
  new Date(d + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
