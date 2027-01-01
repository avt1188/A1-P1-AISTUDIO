import { Icon } from '../components/icons';
import { PageHero } from '../components/page-hero';
import { PAGE_HEROES, PHONE_DISPLAY, PHONE_HREF, REGIONS } from '../lib/content';

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero {...PAGE_HEROES.areas} />
      <section className="container-site grid grid-cols-1 gap-14 py-12 md:grid-cols-2 lg:grid-cols-3 lg:py-20">
        {REGIONS.map((rg) => (
          <div key={rg.zone} className="lg:pr-10">
            <p className="m-0 flex items-center gap-2 font-mono text-xs font-bold tracking-[0.16em] text-a1red">
              <Icon name="radius" size="ind" />
              {rg.zone}
            </p>
            <h2 className="m-0 mt-3 font-display text-[2rem] font-black uppercase leading-[0.98] tracking-[-0.01em] text-offwhite">{rg.name}</h2>
            <p className="m-0 mt-2 text-sm text-dim">{rg.subtitle}</p>
            <ul className="m-0 mt-7 flex list-none flex-wrap gap-x-4 gap-y-1.5 border-t border-hairline p-0 pt-4.5">
              {rg.cities.map((c) => (
                <li key={c} className="text-[15px] text-silver">{c}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="border-t border-steel">
        <div className="container-site flex flex-col gap-8 py-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:py-18">
          <div className="max-w-[640px]">
            <h3 className="m-0 font-display text-[clamp(1.9rem,8vw,2.75rem)] font-black uppercase leading-[0.95] text-offwhite lg:text-[clamp(1.9rem,3.5vw,2.75rem)]">Outside the map?</h3>
            <p className="m-0 mt-3.5 text-base leading-relaxed text-muted">
              We regularly take commercial contracts, demo hauls and disaster cleanup beyond our primary radius. Call for real-time availability.
            </p>
          </div>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-3.5 self-start whitespace-nowrap border-b-2 border-a1red pb-1.5 font-mono text-[clamp(1.4rem,6.5vw,2rem)] font-bold text-offwhite lg:self-auto lg:text-[clamp(1.4rem,2.6vw,2rem)]"
          >
            <span className="text-a1red"><Icon name="phone" size="service" /></span>
            {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
