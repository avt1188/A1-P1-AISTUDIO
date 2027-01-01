import { Icon } from '../components/icons';
import { PageHero } from '../components/page-hero';
import { Photo, SpecList } from '../components/ui';
import { PAGE_HEROES, SERVICES } from '../lib/content';

export default function ServicesPage() {
  return (
    <>
      <PageHero {...PAGE_HEROES.services} />
      <div className="container-site flex flex-col gap-24 pb-24 pt-12 lg:gap-30 lg:pb-30 lg:pt-20">
        {SERVICES.map((s, i) => (
          <section key={s.slug} id={s.slug} className={'grid scroll-mt-24 grid-cols-1 items-start gap-8 lg:gap-16 ' + (i % 2 === 1 ? 'lg:grid-cols-[5fr_7fr]' : 'lg:grid-cols-[7fr_5fr]')}>
            <Photo
              src={s.image}
              alt={s.title}
              className={'aspect-[4/3] ' + (i % 2 === 1 ? 'lg:order-last' : '')}
            />
            <div>
              <div className="flex items-center gap-4">
                <span className="text-silver"><Icon name={s.icon} size="service" /></span>
                <p className="m-0 font-mono text-xs font-bold tracking-[0.16em] text-a1red">{s.number} — {s.tag}</p>
              </div>
              <h2 className="m-0 mt-3.5 font-display text-[clamp(2.25rem,10vw,3.5rem)] font-black uppercase leading-[0.92] tracking-[-0.015em] text-offwhite lg:text-[clamp(2.25rem,4.5vw,3.5rem)]">
                {s.title}
              </h2>
              <p className="m-0 mt-4.5 text-base leading-relaxed text-muted">{s.description}</p>
              <SpecList specs={s.specs} className="mt-7" />
              <ul className="m-0 mt-5 flex list-none flex-col gap-1.5 p-0">
                {s.features.map((f) => (
                  <li key={f} className="text-sm leading-normal text-fog">{f}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
