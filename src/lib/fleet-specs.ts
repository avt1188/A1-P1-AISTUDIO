/**
 * Fleet & Equipment Specifications Module
 *
 * This file centralizes verified technical data and commercial engineering specifications
 * for the A1 Services operational fleet in Pinellas County, Florida.
 *
 * Vehicles & Machinery:
 * - Lead Rig: White Chevrolet Silverado 1500 with high-torque commercial powertrain and black rims.
 * - Primary Hauler: 7×14 ft Heavy-Duty Hydraulic Dump Trailer in army green finish, dual 7,000-lb axles (14,000-lb GVWR),
 *   commercial scissor hoist system, and driveway-safe tire footprint.
 * - Site Machinery: Compact rubber track loader / skid steer with grapple and grading bucket.
 * - Waste Equipment: 15-yard and 20-yard heavy-duty roll-off containers with ground-protection timber pads.
 */

export interface FleetSpecItem {
  id: string;
  name: string;
  classification: string;
  highlight: string;
  specs: {
    label: string;
    value: string;
  }[];
  capabilities: string[];
  image: string;
}

/**
 * Returns the primary commercial fleet inventory with verified engineering specifications.
 *
 * @returns {FleetSpecItem[]} List of operational fleet units and specifications.
 */
export function getFleetSpecifications(): FleetSpecItem[] {
  console.info('[fleet-specs] getFleetSpecifications invoked');
  return [
    {
      id: 'chevy-silverado-hauler',
      name: 'Chevrolet Silverado 1500 Commercial Tow Rig',
      classification: 'Primary Fleet Power Unit',
      highlight: 'White Commercial Cab • Black Performance Rims • Heavy-Duty Tow Package',
      specs: [
        { label: 'Exterior Color', value: 'Fleet White' },
        { label: 'Wheel Configuration', value: 'Custom Black Heavy-Duty Rims' },
        { label: 'Towing Capacity', value: '13,300 lbs Max Rated Towing' },
        { label: 'Payload Rating', value: '2,280 lbs Bed Payload' },
        { label: 'Hitch System', value: 'Class IV / Class V Weight-Distributing Hitch' },
        { label: 'Brake Control', value: 'Integrated Commercial Electric Trailer Brake' },
      ],
      capabilities: [
        'Direct dispatch across Pinellas County & Tampa Bay',
        'Driveway maneuvering and tight residential positioning',
        '24/7 all-weather emergency hurricane response',
      ],
      image: '/images/a1-fleet-hero.jpg',
    },
    {
      id: 'army-green-dump-trailer',
      name: '7×14 ft Hydraulic Dump Trailer (14,000 lb GVWR)',
      classification: 'Heavy Demolition & Junk Transport',
      highlight: 'Army Green Industrial Finish • Dual 7K Axles • Electric Scissor Hoist',
      specs: [
        { label: 'Bed Dimensions', value: '7 ft Wide × 14 ft Long × 2 ft Steel Sides' },
        { label: 'GVWR Rating', value: '14,000 lbs (Dual 7,000 lb Dexter Axles)' },
        { label: 'Payload Capacity', value: '10,000+ lbs Net Debris Payload' },
        { label: 'Hoist Mechanism', value: 'Commercial Power-Up / Power-Down Scissor Lift' },
        { label: 'Gate Configuration', value: 'Combo 2-Way Spreader & Barn Doors with Ramps' },
        { label: 'Driveway Protection', value: 'Tarp roll kit & protective timber blocking included' },
      ],
      capabilities: [
        'Roofing shingles, concrete chunks, pavers, and tile demo',
        'Full residential estate cleanouts and bulky appliance removal',
        'Dirt, gravel, mulch, and landscape aggregate delivery',
      ],
      image: '/images/a1-cinematic-hero.jpg',
    },
    {
      id: 'skid-steer-track-loader',
      name: 'Compact Track Loader / Bobcat Skid Steer',
      classification: 'Earthmoving & Land Clearing Unit',
      highlight: 'Rubber Low-Ground-Pressure Tracks • Hydraulic Grapple • Precision Grading',
      specs: [
        { label: 'Operating Weight', value: '8,200 lbs Machine Weight' },
        { label: 'Tipping Load', value: '5,500 lbs Rated Tip Load' },
        { label: 'Track System', value: 'Non-marking turf & asphalt friendly rubber tracks' },
        { label: 'Attachments', value: 'Hydraulic root grapple, 74-in tooth bucket, smooth grading blade' },
        { label: 'Cycle Speed', value: 'High-flow auxiliary hydraulics for rapid clearing' },
      ],
      capabilities: [
        'Overgrown lot clearing, brush eradication, and tree stump extraction',
        'Final pad grading, swale drainage contouring, and sod prep',
        'Heavy concrete slab break-up and post-hurricane debris loading',
      ],
      image: '/images/service-skid-steer.png',
    },
  ];
}
