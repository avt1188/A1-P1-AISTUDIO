import { Icon } from '../components/icons';
import { PageHero } from '../components/page-hero';
import { Photo } from '../components/ui';
import { EQUIPMENT, PAGE_HEROES, STANDARDS } from '../lib/content';

export default function EquipmentPage() {
  return (
    <>
      <PageHero {...PAGE_HEROES.equipment} />
      <div className="container-site flex flex-col gap-24 pb-24 pt-12 lg:gap-30 lg:pb-30 lg:pt-20">
        {EQUIPMENT.map((e) => (
          <article key={e.unitCode}>
            <Photo src={e.image} alt={e.name} className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] lg:min-h-[260px]" />
            <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-[5fr_7fr] lg:gap-18">
              <div>
                <div className="flex items-center gap-4">
                  <span className="text-silver"><Icon name={e.icon} size="service" /></span>
                  <p className="m-0 font-mono text-xs font-bold tracking-[0.16em] text-a1red">{e.unitCode} — {e.category}</p>
                </div>
                <h2 className="m-0 mt-3.5 font-display text-[clamp(2rem,9vw,3rem)] font-black uppercase leading-[0.95] tracking-[-0.01em] text-balance text-offwhite lg:text-[clamp(2rem,4vw,3rem)]">
                  {e.name}
                </h2>
                <p className="m-0 mt-4.5 text-[15px] leading-[1.65] text-muted">{e.description}</p>
              </div>
              <div>
                <dl className="m-0 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                  {e.specs.map((sp) => (
                    <div key={sp.label} className="border-t border-hairline py-3.5">
                      <dt className="text-xs text-dim">{sp.label}</dt>
                      <dd className="m-0 mt-1 text-sm text-offwhite">{sp.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="m-0 mb-2.5 mt-7 font-mono text-[11px] tracking-[0.16em] text-faint">TYPICAL JOBS</p>
                <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                  {e.applications.map((a) => (
                    <li key={a} className="text-sm leading-normal text-fog">{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="pb-24 pt-2 lg:pb-36 lg:pt-6">
        <div className="container-site grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {STANDARDS.map((st) => (
            <div key={st.title}>
              <div className="mb-4.5 text-silver"><Icon name={st.icon} size="service" /></div>
              <h3 className="m-0 font-display text-[22px] font-extrabold uppercase text-white">{st.title}</h3>
              <p className="m-0 mt-2.5 text-sm leading-relaxed text-muted">{st.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
