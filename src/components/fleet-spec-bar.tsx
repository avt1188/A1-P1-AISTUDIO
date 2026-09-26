/**
 * Fleet Specification & Trust Bar Component
 *
 * Implements the operational quantitative verification strip:
 * - Visual Hierarchy Role: Operational Information / Quieter Valley (first visual valley following the Hero peak).
 * - Primary Notice: The 4 high-contrast tabular figures (14,000 LBS, 5,000+, 10+ YRS, 100%) in JetBrains Mono.
 * - Secondary Notice: Industrial uppercase metric labels (MAX TRAILER GVWR, COMPLETED DISPATCHES, FLEET OPERATIONS, COMMERCIAL COVERAGE).
 * - Supporting Copy: Quiet technical engineering subline (Dual 7k Axles, Pinellas Metro, Locally Owned, Licensed & Insured).
 * - Anti-Slop & Reductions: Removed ornamental icons and "SPEC 01" micro-badges to eliminate component clutter and create a clean architectural datum line across the viewport.
 *
 * Use Cases:
 * 1. Immediate factual verification of hauling capacity for contractors comparing equipment capabilities.
 * 2. Instant operational legitimacy for homeowners evaluating commercial experience.
 */

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export const metrics: MetricItem[] = [
  {
    id: 'payload',
    value: '14,000 LBS',
    label: 'MAX TRAILER GVWR',
    sublabel: 'Dual 7k Axles • Hydraulic Scissor Dump',
  },
  {
    id: 'dispatches',
    value: '5,000+',
    label: 'COMPLETED DISPATCHES',
    sublabel: 'Pinellas County & Tampa Bay Metro',
  },
  {
    id: 'experience',
    value: '10+ YRS',
    label: 'FLEET OPERATIONS',
    sublabel: 'Locally Owned & Family Operated',
  },
  {
    id: 'insurance',
    value: '100%',
    label: 'COMMERCIAL COVERAGE',
    sublabel: 'Fully Licensed, Bonded & Insured',
  },
];

/**
 * FleetSpecBar renders the industrial quantitative verification strip.
 *
 * @returns {JSX.Element} The rendered metrics strip.
 */
export function FleetSpecBar() {
  console.info('[FleetSpecBar] Rendering operational metrics strip', { count: metrics.length });

  return (
    <section
      id="fleet-spec-strip"
      aria-label="Fleet Performance & Verified Metrics"
      className="border-y border-[#262D38] bg-[#0E1217]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#202732]">
          {metrics.map((item) => (
            <div
              key={item.id}
              className="py-6 px-4 sm:px-6 lg:px-7 flex flex-col justify-center"
            >
              <p className="font-mono-spec text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-white tracking-[-0.02em] leading-none tabular-nums">
                {item.value}
              </p>
              <p className="font-display text-xs font-bold uppercase tracking-[0.20em] text-[#E0E4EC] mt-2.5 leading-none">
                {item.label}
              </p>
              <p className="font-sans text-[0.75rem] text-[#8A93A2] mt-1.5 leading-normal">
                {item.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
