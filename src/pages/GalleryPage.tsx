import { GalleryGrid } from '../components/gallery-grid';
import { PageHero } from '../components/page-hero';
import { GALLERY, PAGE_HEROES } from '../lib/content';

export default function GalleryPage() {
  return (
    <>
      <PageHero {...PAGE_HEROES.gallery} />
      <section className="container-site pb-24 pt-10 lg:pb-30 lg:pt-16">
        <GalleryGrid items={GALLERY} />
      </section>
    </>
  );
}
