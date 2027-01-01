import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { MobileBottomBar } from './mobile-bottom-bar';
import { CtaBand } from './cta-band';

/** Scroll to top on navigation, or to the #anchor when one is given. */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export function SiteLayout() {
  useScrollOnNavigate();
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col bg-carbon text-offwhite">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
        {pathname !== '/contact' && <CtaBand />}
      </main>
      <SiteFooter />
      <MobileBottomBar />
    </div>
  );
}
