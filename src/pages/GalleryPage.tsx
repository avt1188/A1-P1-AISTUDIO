import { PageHero } from '@/src/components/page-hero';
import { CtaBand } from '@/src/components/cta-band';
import { GalleryGrid } from '@/src/components/gallery-grid';

export function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR WORK"
        title="Project Gallery"
        description="A look at recent jobs — cleanouts, dumpster drop-offs, hauling, and equipment work. Click any photo to view it larger."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <GalleryGrid />
      </section>

      <CtaBand />
    </>
  );
}
