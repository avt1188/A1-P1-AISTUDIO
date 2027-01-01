import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Icon } from './icons';
import { NAV, PHONE_DISPLAY, PHONE_HREF, SECONDARY_NAV } from '../lib/content';

/** Treat /blog/:slug as the Blog section. */
const isActivePath = (pathname: string, to: string) =>
  to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/');

export function SiteHeader() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock page scroll and allow Escape while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  // Close if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)');
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ' +
        (solid
          ? 'border-[#1A2029] bg-[rgba(9,12,15,0.96)]'
          : 'border-transparent bg-linear-to-b from-[rgba(7,8,9,0.95)] via-[rgba(7,8,9,0.6)] to-transparent')
      }
    >
      <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-18">
        <Link to="/" className="flex items-center gap-3" aria-label="A1 Services home">
          <img src="/images/a1-services-logo-96.png" alt="" width={53} height={40} className="h-9 w-auto lg:h-10" />
          <span className="whitespace-nowrap font-display text-lg font-black tracking-[0.06em] text-white lg:text-xl">A1 SERVICES</span>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                'whitespace-nowrap border-b-2 py-1.5 font-display text-sm font-bold tracking-[0.12em] transition-colors hover:text-white ' +
                (isActive ? 'border-a1red text-white' : 'border-transparent text-mist')
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <a href={PHONE_HREF} className="hidden items-center gap-2 whitespace-nowrap pl-4 font-mono text-[13px] font-bold text-offwhite lg:inline-flex">
          <span className="text-a1red"><Icon name="phone" /></span>
          {PHONE_DISPLAY}
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="-mr-2 flex min-h-11 cursor-pointer items-center gap-2.5 border-0 bg-transparent px-2 font-display text-[15px] font-bold tracking-[0.14em] text-offwhite lg:hidden"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto overscroll-contain border-t border-steel bg-graphite px-[clamp(16px,4vw,32px)] pb-24 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile">
            {NAV.map((n, i) => {
              const active = isActivePath(pathname, n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  aria-current={active ? 'page' : undefined}
                  className={'flex items-baseline gap-4 border-b border-[#1C222B] py-4 ' + (active ? 'text-a1red' : 'text-offwhite')}
                >
                  <span className="font-mono text-xs text-ghost">0{i + 1}</span>
                  <span className="font-display text-[28px] font-extrabold tracking-[0.02em]">{n.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 flex gap-6">
            {SECONDARY_NAV.map((s) => (
              <Link key={s.to} to={s.to} className="py-2 font-display text-[15px] font-bold tracking-[0.12em] text-muted">
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
