import { sectionTitle } from '../ui';
import { PROCESS } from '../../lib/content';

export function ProcessSection() {
  return (
    <section className="section-y bg-graphite">
      <div className="container-site">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:gap-16">
          <h2 className={sectionTitle + ' text-[clamp(2.5rem,11vw,4rem)] lg:flex-[4_1_0] lg:text-[clamp(2.5rem,5vw,4rem)]'}>How a job runs</h2>
          <p className="m-0 text-base leading-relaxed text-muted lg:flex-[5_1_0]">
            No call center, no surprises. From first call to swept driveway, this is what happens.
          </p>
        </div>
        <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((st) => (
            <li key={st.n} className="border-t border-rule pt-5">
              <span className="font-mono text-[13px] font-bold text-a1red">{st.n}</span>
              <h3 className="m-0 mt-4 font-display text-[22px] font-extrabold uppercase leading-[1.05] text-white lg:mt-5">{st.title}</h3>
              <p className="m-0 mt-2.5 text-sm leading-relaxed text-muted">{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
