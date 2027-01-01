import { Link } from 'react-router-dom';
import { Photo, TextLink, sectionTitle } from '../ui';
import { RECENT_WORK } from '../../lib/content';

export function RecentWork() {
  return (
    <section className="bg-carbon pt-[clamp(88px,12vw,176px)]">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
          <h2 className={sectionTitle + ' text-[clamp(2.5rem,11vw,4rem)] lg:text-[clamp(2.5rem,5vw,4rem)]'}>Recent jobs</h2>
          <TextLink to="/gallery">ALL PROJECT PHOTOS</TextLink>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RECENT_WORK.map((rw, i) => (
            <Link
              key={rw.src}
              to="/gallery"
              className={'flex flex-col gap-3 ' + (i === 0 ? 'sm:col-span-2 lg:row-span-2' : '')}
            >
              <Photo src={rw.src} alt={rw.alt} className={'aspect-[4/3] min-h-0 ' + (i === 0 ? 'sm:aspect-[16/9] lg:aspect-auto lg:flex-1' : '')} />
              <span className="text-[13px] text-dim">{rw.alt}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
