import { PageHero } from '../components/page-hero';
import { TextLink } from '../components/ui';

export default function NotFoundPage() {
  return (
    <>
      <PageHero title="Page not found" desc="That page has been hauled away. Head back home or call dispatch directly." />
      <div className="container-site pb-24">
        <TextLink to="/">BACK TO HOME</TextLink>
      </div>
    </>
  );
}
