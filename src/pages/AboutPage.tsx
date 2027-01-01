import { PageHero } from '../components/page-hero';
import { Photo } from '../components/ui';
import { METRICS, PAGE_HEROES, VALUES } from '../lib/content';

export default function AboutPage() {
  return (
    <>
      <PageHero {...PAGE_HEROES.about} />
      <section className="container-site grid grid-cols-1 items-start gap-10 py-12 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:py-20">
        <Photo src="/images/about-crew.png" alt="The A1 Services crew and equipment" className="aspect-[4/3]" />
        <div>
          <h2 className="m-0 font-display text-[clamp(2.25rem,10vw,3.5rem)] font-black uppercase leading-[0.92] tracking-[-0.015em] text-offwhite lg:text-[clamp(2.25rem,4.5vw,3.5rem)]">
            Built on hard work &amp; dependable equipment.
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-base leading-[1.65] text-muted">
            <p className="m-0">A1 Services started with a heavy-duty commercial truck, a hydraulic dump trailer, and an unbreakable promise: show up on time, quote honestly, and haul away the mess completely.</p>
            <p className="m-0">Today we deploy dedicated Chevrolet 1500 commercial rigs, 14,000-lb GVWR hydraulic dump trailers, and rubber track loaders for residential cleanouts, contractor demo hauling, and emergency hurricane response throughout Pinellas County and Tampa Bay.</p>
            <p className="m-0">When you call A1 Services, you deal directly with experienced operators who take pride in leaving every jobsite swept, clean, and in pristine condition.</p>
          </div>
        </div>
      </section>
      <section className="border-y border-steel">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.value} className="py-6 pr-4 lg:py-7 lg:pr-6">
              <p className="m-0 font-mono text-[clamp(1.4rem,6vw,2rem)] font-bold leading-none tracking-[-0.02em] text-white lg:text-[2rem]">{m.value}</p>
              <p className="m-0 mt-2.5 text-[13px] text-dim">{m.label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-site grid grid-cols-1 gap-8 pb-24 pt-20 lg:grid-cols-[4fr_7fr] lg:gap-20 lg:pb-30 lg:pt-24">
        <h2 className="m-0 font-display text-[clamp(2rem,9vw,3rem)] font-black uppercase leading-[0.92] tracking-[-0.015em] text-offwhite lg:text-[clamp(2rem,4vw,3rem)]">
          Standards we stand behind
        </h2>
        <div>
          {VALUES.map((v) => (
            <div key={v.title} className="flex flex-col gap-2 border-t border-hairline py-5.5 sm:flex-row sm:gap-8">
              <h3 className="m-0 font-display text-xl font-bold uppercase text-white sm:flex-[1_1_0]">{v.title}</h3>
              <p className="m-0 text-sm leading-relaxed text-muted sm:flex-[2_1_0]">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
