import { RouterProvider, usePathname } from '@/src/lib/router';
import { SiteHeader } from '@/src/components/site-header';
import { SiteFooter } from '@/src/components/site-footer';
import { MobileBottomBar } from '@/src/components/mobile-bottom-bar';
import { HomePage } from '@/src/pages/HomePage';
import { AboutPage } from '@/src/pages/AboutPage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { EquipmentPage } from '@/src/pages/EquipmentPage';
import { ServiceAreasPage } from '@/src/pages/ServiceAreasPage';
import { GalleryPage } from '@/src/pages/GalleryPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { BlogPage } from '@/src/pages/BlogPage';
import { BlogPostPage } from '@/src/pages/BlogPostPage';

function AppContent() {
  const pathname = usePathname();

  const renderPage = () => {
    // Normalize path by stripping trailing slash (except for root '/')
    const normalizedPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

    if (normalizedPath === '/' || normalizedPath === '') {
      return <HomePage />;
    }
    if (normalizedPath === '/about' || normalizedPath === '/about-us') {
      return <AboutPage />;
    }
    if (normalizedPath === '/services') {
      return <ServicesPage />;
    }
    if (normalizedPath === '/equipment') {
      return <EquipmentPage />;
    }
    if (normalizedPath === '/service-areas' || normalizedPath === '/service-area') {
      return <ServiceAreasPage />;
    }
    if (normalizedPath === '/gallery') {
      return <GalleryPage />;
    }
    if (normalizedPath === '/contact') {
      return <ContactPage />;
    }
    if (normalizedPath === '/blog') {
      return <BlogPage />;
    }
    if (normalizedPath.startsWith('/blog/')) {
      const slug = normalizedPath.replace('/blog/', '');
      return <BlogPostPage slug={slug} />;
    }

    // Default fallback to HomePage if unknown route
    return <HomePage />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
      <SiteHeader />
      <main className="flex-1">{renderPage()}</main>
      <SiteFooter />
      <MobileBottomBar />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
