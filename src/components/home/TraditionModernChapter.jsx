import { useRef } from 'react';
import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { ChapterMark } from '@/components/common/SectionHeading';
import { gsap, useGSAP } from '@/lib/gsap';
import { TRADITION_MODERN } from '@/data/story';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { MQ } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

function Block({ item, id }) {
  const { l } = useTranslation();
  return (
    <div data-block={id} className="border-t border-charcoal/15 pt-5">
      <p className="t-label text-gold-ink">{l(item.label)}</p>
      <h3 className="t-subtitle mt-2 text-charcoal">{l(item.title)}</h3>
      <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{l(item.text)}</p>
    </div>
  );
}

/**
 * Chapter 06: tradition meets modernity.
 * Split screen: the story on the left, and on the right a temple necklace
 * that is wiped away, as you scroll, by its contemporary descendant.
 * Without motion, both pieces simply sit side by side.
 */
export default function TraditionModernChapter() {
  const root = useRef(null);
  const frame = useRef(null);
  const interactive = useMediaQuery(MQ.desktopMotion);
  const { t, l, lang } = useTranslation();
  const { traditional, contemporary } = TRADITION_MODERN;

  useGSAP(
    () => {
      if (!interactive) return;
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
        .fromTo('[data-wipe]', { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 }, 0.1)
        .fromTo('[data-divider]', { x: () => frame.current.offsetWidth }, { x: 0, ease: 'none', duration: 1 }, 0.1)
        .fromTo('[data-modern-image]', { scale: 1.16 }, { scale: 1, ease: 'none', duration: 1 }, 0.1)
        .fromTo('[data-trad-image]', { scale: 1 }, { scale: 1.08, ease: 'none', duration: 1 }, 0.1)
        .fromTo('[data-block="traditional"]', { opacity: 1 }, { opacity: 0.35, duration: 0.25 }, 0.45)
        .fromTo('[data-block="contemporary"]', { opacity: 0.35 }, { opacity: 1, duration: 0.25 }, 0.45)
        .to({}, { duration: 0.15 });
    },
    { scope: root, dependencies: [interactive, lang], revertOnUpdate: true },
  );

  const copy = (
    <div>
      <ChapterMark n={6} label={t('chapters.c6')} />
      <h2 id="modern-title" className="t-display mt-8 text-charcoal">
        <span className="block">{t('modern.title1')}</span>
        <span className="block">{t('modern.title2')}</span>
      </h2>
      <p className="t-lead mt-6 max-w-md text-muted">{t('modern.intro')}</p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <Block item={traditional} id="traditional" />
        <Block item={contemporary} id="contemporary" />
      </div>
      <Link to={ROUTES.collection('modern-classics')} className="btn btn-outline mt-10">
        {t('modern.cta')}
      </Link>
    </div>
  );

  if (!interactive) {
    return (
      <section aria-labelledby="modern-title" className="section-y bg-ivory">
        <div className="container-luxe grid gap-14 lg:grid-cols-2 lg:items-center">
          {copy}
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {[traditional, contemporary].map((item, i) => (
              <figure key={i}>
                <div className={cn('relative aspect-[3/4] overflow-hidden bg-sand', i === 1 && 'mt-12')}>
                  <Img image={item.image} sizes="(min-width: 1024px) 24vw, 48vw" widths={[360, 540, 720, 960]} />
                </div>
                <figcaption className="t-caption mt-3 text-muted">{l(item.label)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} aria-labelledby="modern-title" className="relative h-[240vh] bg-ivory">
      <div className="sticky top-0 flex h-screen items-center">
        <div className="container-luxe grid grid-cols-2 items-center gap-16">
          {copy}
          <div ref={frame} className="relative ml-auto aspect-[4/5] h-[78vh] max-h-[50rem] overflow-hidden bg-burgundy-deep">
            <div data-trad-image className="absolute inset-0">
              <Img image={traditional.image} sizes="40vw" widths={[720, 960, 1280]} />
            </div>
            <span className="absolute left-4 top-4 bg-ivory/90 px-2.5 py-1 text-xs text-charcoal" aria-hidden="true">
              {l(traditional.label)}
            </span>
            {/* The contemporary layer (and its label) wipes over the traditional one. */}
            <div data-wipe className="absolute inset-0 overflow-hidden" style={{ clipPath: 'inset(0% 0% 0% 100%)' }}>
              <div data-modern-image className="absolute inset-0">
                <Img image={contemporary.image} sizes="40vw" widths={[720, 960, 1280]} />
              </div>
              <span className="absolute left-4 top-4 bg-ivory/90 px-2.5 py-1 text-xs text-charcoal" aria-hidden="true">
                {l(contemporary.label)}
              </span>
            </div>
            <span data-divider aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-champagne shadow-[0_0_12px_rgb(198_166_103/0.8)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
