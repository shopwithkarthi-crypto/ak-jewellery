import { useRef, useState } from 'react';
import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { ChapterMark } from '@/components/common/SectionHeading';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { scrollToTarget } from '@/lib/lenis';
import { FEATURED_COLLECTION_SLUGS, getCollection } from '@/data/collections';
import { getCollectionHighlights } from '@/services/productService';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { MQ } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { formatWeight, cn } from '@/utils/format';

const COLLECTIONS = FEATURED_COLLECTION_SLUGS.map(getCollection).filter(Boolean);

function CollectionPanel({ collection, index, horizontal }) {
  const { t, l } = useTranslation();
  const highlights = getCollectionHighlights(collection.slug, 2);
  const href = ROUTES.collection(collection.slug);

  return (
    <article
      data-panel
      aria-labelledby={`collection-${collection.slug}`}
      className={cn(
        'shrink-0',
        horizontal ? 'flex h-full w-[min(70rem,74vw)] items-center gap-[4vw] pr-[6vw]' : 'w-[82vw] snap-start sm:w-[58vw] lg:w-[34vw]',
      )}
    >
      <Link
        to={href}
        tabIndex={-1}
        aria-hidden="true"
        className={cn('group relative block shrink-0 overflow-hidden bg-champagne-soft', horizontal ? 'aspect-[4/5] h-[66vh] max-h-[46rem]' : 'aspect-[4/5] w-full')}
      >
        <div data-panel-image className="absolute inset-0">
          <Img
            image={collection.image}
            sizes={horizontal ? '(min-width: 1024px) 34vw, 0px' : '(min-width: 1024px) 34vw, 82vw'}
            widths={[480, 720, 960, 1280]}
            className="transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
          />
        </div>
      </Link>

      <div className={cn(horizontal ? 'max-w-sm' : 'pt-6')}>
        <p className="flex items-baseline gap-3">
          <span className="t-numeral text-xl text-antique" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="t-caption text-gold-ink">{l(collection.family)}</span>
        </p>
        <h3 id={`collection-${collection.slug}`} className={cn('mt-2 text-charcoal', horizontal ? 't-heading' : 't-title')}>
          {l(collection.name)}
        </h3>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{l(collection.description)}</p>

        {horizontal && highlights.length > 0 && (
          <>
            <p className="t-label mt-8 text-muted">{t('collectionsChapter.discover')}</p>
            <ul className="mt-3 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {highlights.map((p) => (
                <li key={p.id}>
                  <Link to={ROUTES.product(p.slug)} className="group flex items-center gap-4 py-3">
                    <span className="relative block size-14 shrink-0 overflow-hidden bg-sand">
                      <Img image={p.images[0]} alt="" sizes="56px" widths={[140]} ratio={1} />
                    </span>
                    <span className="min-w-0">
                      <span className="link-line block truncate font-display text-lg leading-tight text-charcoal">{l(p.name)}</span>
                      <span className="t-caption text-muted">
                        {t(`purity.${p.purity}`)}, {formatWeight(p.grossWeight)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <Link to={href} className={cn(horizontal ? 'btn btn-outline mt-8' : 'link-line-static mt-4 inline-block text-sm font-medium text-burgundy')}>
          {t('collectionsChapter.explore')}
        </Link>
      </div>
    </article>
  );
}

/**
 * Chapter 04: timeless collections.
 * Desktop with motion: the section pins and the collections travel sideways
 * as you scroll down; the background tone shifts with each collection.
 * Elsewhere: a native, swipeable scroll-snap row (no pinning).
 */
export default function CollectionsChapter() {
  const root = useRef(null);
  const track = useRef(null);
  const tweenRef = useRef(null);
  const horizontal = useMediaQuery(MQ.desktopMotion);
  const [current, setCurrent] = useState(0);
  const { t } = useTranslation();

  useGSAP(
    () => {
      if (!horizontal) return undefined;
      const section = root.current;
      const trackEl = track.current;
      const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);

      const tween = gsap.to(trackEl, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set('[data-hprogress]', { scaleX: self.progress }),
        },
      });
      tweenRef.current = tween;

      gsap.utils.toArray('[data-panel]', section).forEach((panel, i) => {
        ScrollTrigger.create({
          trigger: panel,
          containerAnimation: tween,
          start: 'left 65%',
          end: 'right 65%',
          onToggle: (self) => {
            if (!self.isActive) return;
            setCurrent(i);
            gsap.to(section, { backgroundColor: COLLECTIONS[i].tone, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
          },
        });
        gsap.fromTo(
          panel.querySelector('[data-panel-image]'),
          { xPercent: -7, scale: 1.14 },
          {
            xPercent: 7,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          },
        );
      });

      return () => {
        tweenRef.current = null;
      };
    },
    { scope: root, dependencies: [horizontal], revertOnUpdate: true },
  );

  // Keyboard users: bring a focused panel into view by scrolling the page to the matching point.
  const onFocusCapture = (e) => {
    const st = tweenRef.current?.scrollTrigger;
    const panel = e.target.closest?.('[data-panel]');
    if (!st || !panel) return;
    const max = track.current.scrollWidth - window.innerWidth;
    const x = Math.min(Math.max(panel.offsetLeft - window.innerWidth * 0.12, 0), max);
    scrollToTarget(st.start + (x / max) * (st.end - st.start), { immediate: true });
  };

  const intro = (
    <div className={cn(horizontal ? 'flex h-full w-[38vw] shrink-0 flex-col justify-center pl-[clamp(1.25rem,5vw,5rem)] pr-[5vw]' : 'container-luxe')}>
      <ChapterMark n={4} label={t('chapters.c4')} />
      <h2 id="collections-title" className="t-display mt-8 max-w-[11ch] text-charcoal">
        {t('collectionsChapter.title')}
      </h2>
      <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{t('collectionsChapter.intro')}</p>
      {horizontal && (
        <p className="mt-10 flex items-center gap-4 text-sm text-muted" aria-hidden="true">
          <span className="font-display text-lg italic">{t('collectionsChapter.hint')}</span>
        </p>
      )}
    </div>
  );

  if (!horizontal) {
    return (
      <section aria-labelledby="collections-title" className="section-y bg-sand">
        {intro}
        <div className="scrollbar-none mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,5vw,5rem)] pb-2 scroll-px-[clamp(1.25rem,5vw,5rem)]">
          {COLLECTIONS.map((c, i) => (
            <CollectionPanel key={c.slug} collection={c} index={i} horizontal={false} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <div>
      <section
        ref={root}
        aria-labelledby="collections-title"
        className="relative h-screen overflow-clip"
        style={{ backgroundColor: COLLECTIONS[0].tone }}
        onFocusCapture={onFocusCapture}
      >
        <div ref={track} className="flex h-full w-max items-stretch will-change-transform">
          {intro}
          {COLLECTIONS.map((c, i) => (
            <CollectionPanel key={c.slug} collection={c} index={i} horizontal />
          ))}
        </div>

        {/* Progress through the collections */}
        <div className="pointer-events-none absolute inset-x-[clamp(1.25rem,5vw,5rem)] bottom-8 flex items-center gap-6" aria-hidden="true">
          <span className="t-numeral w-14 text-lg text-antique">
            {String(current + 1).padStart(2, '0')} / {String(COLLECTIONS.length).padStart(2, '0')}
          </span>
          <span className="relative h-px flex-1 bg-charcoal/15">
            <span data-hprogress className="absolute inset-0 origin-left scale-x-0 bg-burgundy" />
          </span>
        </div>
      </section>
    </div>
  );
}
