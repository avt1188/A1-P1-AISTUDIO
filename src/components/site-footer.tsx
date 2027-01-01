import { Link } from 'react-router-dom';
import { Icon } from './icons';
import { EMAIL, HOURS, INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV, PHONE_DISPLAY, PHONE_HREF, SECONDARY_NAV } from '../lib/content';

export function SiteFooter() {
  return (
    <footer className="bg-pit pb-mobile-bar text-offwhite">
      <div className="container-site grid grid-cols-2 gap-x-8 gap-y-12 pb-10 pt-16 lg:flex lg:gap-16 lg:pt-18">
        <div className="col-span-2 lg:flex-[4_1_0]">
          <Link to="/" className="inline-flex items-center gap-3">
            <img src="/images/a1-services-logo-96.png" alt="" width={58} height={44} className="h-11 w-auto" />
            <span className="font-display text-xl font-black tracking-[0.05em] text-white">A1 SERVICES</span>
          </Link>
          <p className="mt-4.5 max-w-[340px] text-sm leading-relaxed text-dim">
            Dump trailers, cleanouts, lot clearing and 24/7 storm response across Pinellas County and Tampa Bay. Licensed and insured.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-1 lg:flex-[2_1_0] lg:gap-2.5">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="py-1 text-sm text-fog lg:py-0">{n.label}</Link>
          ))}
          {SECONDARY_NAV.map((n) => (
            <Link key={n.to} to={n.to} className="py-1 text-sm text-dim lg:py-0">{n.label}</Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2.5 text-sm text-fog lg:flex-[3_1_0]">
          <a href={PHONE_HREF} className="font-mono text-[15px] font-bold text-white">{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`} className="break-all">{EMAIL}</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram @{INSTAGRAM_HANDLE}</a>
        </div>

        <div className="col-span-2 flex flex-col gap-2 lg:flex-[3_1_0]">
          {HOURS.map((h) => (
            <div key={h.day} className="flex justify-between gap-4 text-sm text-fog">
              <span>{h.day}</span>
              <span className="font-mono text-[13px] text-dim">{h.time}</span>
            </div>
          ))}
          <p className="mt-2.5 flex items-center gap-2 text-[13px] text-dim">
            <Icon name="schedule" size="ind" />
            <span><span className="text-white">24/7</span> storm and fallen-tree response.</span>
          </p>
        </div>
      </div>
      <div className="border-t border-hairline-dark">
        <div className="container-site py-5 text-xs text-faint">© {new Date().getFullYear()} A1 Services</div>
      </div>
    </footer>
  );
}
