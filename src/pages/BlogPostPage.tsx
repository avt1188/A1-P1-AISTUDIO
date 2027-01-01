import { Navigate, useParams } from 'react-router-dom';
import { PageHero } from '../components/page-hero';
import { Photo, TextLink } from '../components/ui';
import { POSTS, formatDate } from '../lib/content';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <>
      <PageHero title={post.title} desc={post.excerpt} crumbs={[{ label: 'Blog', to: '/blog' }]} />
      <article className="container-site pb-24 pt-8 lg:pb-30 lg:pt-16">
        <Photo src={post.image} alt={post.title} eager className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] lg:min-h-[260px]" />
        <div className="mt-10 flex flex-col gap-6 lg:mt-14 lg:flex-row lg:gap-16">
          <p className="m-0 font-mono text-xs leading-[1.8] text-dim lg:w-[220px] lg:shrink-0">
            <span className="font-bold text-a1red">{post.category}</span>
            <span className="lg:hidden"> · </span>
            <br className="hidden lg:block" />
            {formatDate(post.date)}
            <span className="lg:hidden"> · </span>
            <br className="hidden lg:block" />
            {post.readingTime}
          </p>
          <div className="flex max-w-[680px] flex-col gap-5.5">
            {post.body.map((para, i) => (
              <p key={i} className="m-0 text-[17px] leading-[1.75] text-pretty text-fog sm:text-lg">{para}</p>
            ))}
            <div className="mt-4">
              <TextLink to="/blog" back>ALL GUIDES</TextLink>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
