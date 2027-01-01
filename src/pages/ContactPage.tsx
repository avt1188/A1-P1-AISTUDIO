import { ContactForm } from '../components/contact-form';
import { Icon } from '../components/icons';
import { PageHero } from '../components/page-hero';
import { EMAIL, HOURS, PAGE_HEROES, PHONE_DISPLAY, PHONE_HREF } from '../lib/content';
import { useOpenStatus } from '../lib/hours';

export default function ContactPage() {
  const status = useOpenStatus();
  const dt = 'flex items-center gap-2 text-xs text-dim';
  return (
    <>
      <PageHero {...PAGE_HEROES.contact} />
      <section className="container-site grid grid-cols-1 gap-14 pb-24 pt-10 lg:grid-cols-[4fr_7fr] lg:gap-24 lg:pb-30 lg:pt-18">
        <div>
          <p className="m-0 flex items-center gap-2 text-xs text-dim">
            <Icon name="phone" size="ind" />
            Call or text
          </p>
          <a href={PHONE_HREF} className="mt-1.5 inline-block font-mono text-[clamp(1.75rem,8vw,2.25rem)] font-bold text-offwhite lg:text-[clamp(1.6rem,3vw,2.25rem)]">
            {PHONE_DISPLAY}
          </a>
          <p className="m-0 mt-1 text-sm text-muted">Jobsite photos by text are welcome.</p>
          <p className="m-0 mt-3.5 flex items-center gap-2 text-[13px] text-fog">
            <Icon name="clock" size="ind" />
            {status}
          </p>
          <dl className="m-0 mt-10">
            <div className="border-t border-hairline py-4">
              <dt className={dt}><Icon name="mail" size="ind" />Email</dt>
              <dd className="m-0 mt-1"><a href={`mailto:${EMAIL}`} className="text-[15px] text-silver">{EMAIL}</a></dd>
            </div>
            <div className="border-t border-hairline py-4">
              <dt className={dt}><Icon name="pin" size="ind" />Service area</dt>
              <dd className="m-0 mt-1 text-[15px] text-silver">Pinellas County &amp; the Greater Tampa Bay Metro</dd>
            </div>
            <div className="border-t border-hairline py-4">
              <dt className={dt}><Icon name="clock" size="ind" />Hours</dt>
              <dd className="m-0 mt-1.5 flex flex-col gap-1">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between gap-6 text-sm text-silver">
                    <span>{h.day}</span>
                    <span className="font-mono text-[13px] text-muted">{h.time}</span>
                  </div>
                ))}
              </dd>
            </div>
            <div className="flex gap-2 border-t border-hairline py-4 text-[13px] leading-normal text-dim">
              <span className="flex pt-[3px]"><Icon name="shield" size="ind" /></span>
              Licensed and fully insured for all hauling, trailer and skid steer work.
            </div>
          </dl>
        </div>
        <div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
