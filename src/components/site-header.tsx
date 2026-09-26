/**
 * Site Header Navigation Component
 *
 * Implements the Top Bar Contract:
 * - Zone 1: Clean Brand Wordmark & Emblem (single line, no descriptor clutter)
 * - Zone 2: 4-6 High-contrast navigation links with tight tracking and active indicators
 * - Zone 3: Direct dispatch phone module & hamburger trigger
 * - Mobile drawer with rapid-dispatch actions and section navigation
 */

import { useState, useEffect } from 'react';
import { Phone, ArrowRight, Menu } from 'lucide-react';
import { Link, usePathname } from '@/src/lib/router';
import { buttonVariants } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';
import { navLinks, secondaryLinks, siteConfig } from '@/src/lib/site-config';

/**
 * SiteHeader renders the persistent top navigation bar.
 *
 * @returns {JSX.Element} The rendered header.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      id="site-top-bar"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out',
        isScrolled
          ? 'bg-[#090C0F]/96 backdrop-blur-md border-b border-[#242C37] shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-[#070809]/95 via-[#070809]/60 to-transparent border-b border-white/[0.08] backdrop-blur-[2px]',
      )}
    >
      {/* Precision Red Accent Line */}
      <div
        className={cn(
          'h-[2px] w-full transition-opacity duration-300',
          isScrolled
            ? 'bg-gradient-to-r from-primary via-[#E5181B] to-primary opacity-100'
            : 'bg-gradient-to-r from-transparent via-primary to-transparent opacity-85',
        )}
      />

      <div
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8',
          isScrolled ? 'h-16' : 'h-18 sm:h-20',
        )}
      >
        {/* ========================================================= */}
        {/* ZONE 1: BRAND EMBLEM & WORDMARK (Top Bar Contract Clean) */}
        {/* ========================================================= */}
        <Link
          href="/"
          className="group flex items-center gap-3 transition-opacity hover:opacity-90"
          aria-label={`${siteConfig.name} - Home`}
        >
          <img
            src={siteConfig.logo || '/images/a1-services-logo.png'}
            alt={`${siteConfig.name} logo`}
            className={cn(
              'w-auto object-contain transition-all duration-300 drop-shadow-md',
              isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11',
            )}
          />
          <span className="font-display text-lg sm:text-xl font-black uppercase tracking-[0.06em] text-white">
            A1 SERVICES
          </span>
        </Link>

        {/* ========================================================= */}
        {/* ZONE 2: 4-6 TEXT NAVIGATION LINKS (Single-line, no clutter) */}
        {/* ========================================================= */}
        <nav
          className="hidden items-center gap-1 xl:gap-2 lg:flex"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-display text-xs xl:text-[13px] font-bold uppercase tracking-[0.14em] px-3.5 py-1.5 transition-all duration-150 rounded-[2px] leading-none',
                  active
                    ? 'bg-primary text-white shadow-[0_0_12px_rgba(200,16,18,0.55)]'
                    : 'text-[#D0D4DC] hover:text-white hover:bg-white/[0.06]',
                )}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* ========================================================= */}
        {/* ZONE 3: PRIMARY ACTION & DISPATCH (Phone & Quote Actions) */}
        {/* ========================================================= */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Direct Phone Dispatch Block */}
          <a
            href={siteConfig.phoneHref}
            className="group flex items-center border border-[#2D3643] bg-[#12161D] overflow-hidden text-xs font-display font-bold tracking-[0.12em] uppercase text-white transition-all duration-150 hover:border-primary/80 hover:shadow-[0_0_12px_rgba(200,16,18,0.35)] rounded-[2px]"
            aria-label={`Call Dispatch direct line ${siteConfig.phone}`}
          >
            <span className="flex size-8 items-center justify-center bg-primary text-white">
              <Phone className="h-3.5 w-3.5" />
            </span>
            <span className="px-3 py-1.5 font-mono-spec tabular-nums">{siteConfig.phone}</span>
          </a>

          {/* Direct Quote CTA in Header */}
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: 'default', size: 'sm' }),
              'h-8.5 px-4 text-xs font-extrabold tracking-[0.14em] leading-none',
            )}
          >
            FREE QUOTE
          </Link>
        </div>

        {/* Mobile Header Elements: Direct Phone, Quote CTA & Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex size-9 items-center justify-center border border-[#2A313C] bg-[#13161C] text-primary transition-colors hover:border-primary active:bg-primary active:text-white rounded-[2px]"
            aria-label={`Direct Dispatch Phone ${siteConfig.phone}`}
          >
            <Phone className="h-3.5 w-3.5" />
          </a>

          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: 'default', size: 'sm' }),
              'h-9 px-3 text-[0.72rem] tracking-wider font-bold shadow-[0_0_10px_rgba(200,16,18,0.4)]',
            )}
          >
            GET QUOTE
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className={cn(
              'relative inline-flex size-9 items-center justify-center border transition-colors cursor-pointer rounded-[2px]',
              open
                ? 'border-primary bg-primary text-white'
                : 'border-[#2A313C] bg-[#13161C] text-[#F4F4F2] hover:border-[#404B5A]',
            )}
            aria-label={open ? 'Close Navigation' : 'Open Navigation'}
            aria-expanded={open}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="fixed inset-x-0 top-[66px] bottom-0 z-50 flex flex-col overflow-y-auto border-t border-[#262D38] bg-[#0A0D11] lg:hidden">
          {/* Dispatch Banner */}
          <div className="flex items-center justify-between border-b border-[#1C222B] bg-[#12161D] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-display text-xs font-semibold uppercase tracking-widest text-[#E0E4EC]">
                DISPATCH ACTIVE • {siteConfig.phone}
              </span>
            </div>
            <span className="font-display text-[0.68rem] tracking-wider text-primary uppercase font-bold">
              PINELLAS CO.
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-5 py-6" aria-label="Mobile Navigation">
            <div className="space-y-1">
              {navLinks.map((link, idx) => {
                const active =
                  pathname === link.href ||
                  (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'group flex items-center justify-between border-b border-[#1C222B] py-3.5 transition-colors',
                      active ? 'text-primary' : 'text-[#F4F4F2] hover:text-primary',
                    )}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-mono-spec text-xs tracking-wider text-[#606A78]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xl font-bold uppercase tracking-wider">
                        {link.label}
                      </span>
                    </div>
                    <ArrowRight
                      className={cn(
                        'h-4 w-4 transition-transform duration-200 group-hover:translate-x-1',
                        active ? 'text-primary' : 'text-[#485362]',
                      )}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Secondary Links */}
            <div className="mt-6 pt-4 border-t border-[#1F252F]">
              <p className="font-display text-[0.7rem] uppercase tracking-[0.2em] text-[#707B8C] mb-2 font-bold">
                ADDITIONAL RESOURCES
              </p>
              <div className="flex flex-wrap gap-2">
                {secondaryLinks.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className="border border-[#262D38] bg-[#13171E] px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-wider text-[#C0C6D2] hover:border-primary hover:text-white rounded-[2px]"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile CTAs */}
            <div className="mt-8 flex flex-col gap-3 pb-8">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: 'default', size: 'lg' }),
                  'w-full text-center text-sm font-bold tracking-wider',
                )}
              >
                REQUEST A FREE QUOTE
              </Link>
              <a
                href={siteConfig.phoneHref}
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'lg' }),
                  'w-full text-center text-sm font-bold tracking-wider gap-2.5',
                )}
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>CALL DISPATCH {siteConfig.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
