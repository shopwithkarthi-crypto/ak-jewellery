import { useRef } from 'react';
import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { ChapterMark } from '@/components/common/SectionHeading';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { IMAGES } from '@/data/images';
import { HERITAGE_PILLARS } from '@/data/story';
import { MQ } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';

/**
 * Chapter 02: rooted in Tamil heritage.
 * Three photographs (gopuram, temple tower, temple necklace) move at different
 * speeds, so architecture and ornament read as layers of the same tradition.
 */
export default function HeritageChapter() {
  const root = useRef(null);
  const { t, l, lang } = useTranslation();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.anyMotion, () => {
        const scrub = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true };
        gsap.fromTo('[data-layer="back"]', { yPercent: 12 }, { yPercent: -12, ease: 'none', scrollTrigger: scrub });
        gsap.fromTo('[data-layer="front"]', { yPercent: 38 }, { yPercent: -30, ease: 'none', scrollTrigger: scrub });
        gsap.fromTo('[data-layer-inner="main"]', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: scrub });

        gsap.fromTo(
          '[data-layer="main"]',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '[data-layer="main"]', start: 'top 85%' } },
        );
        gsap.from('[data-line]', {
          yPercent: 112,
          duration: 1.3,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-heritage-title]', start: 'top 85%' },
        });
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 88%',
          onEnter: (els) => gsap.from(els, { opacity: 0, y: 24, duration: 1.1, stagger: 0.12, ease: 'power3.out' }),
          once: true,
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-labelledby="heritage-title" className="section-y relative overflow-clip bg-sand">
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:py-[8vh]">
          <ChapterMark n={2} label={t('chapters.c2')} />
          <h2 id="heritage-title" data-heritage-title className="t-display mt-8 text-charcoal">
            <span className="line-mask">
              <span data-line>{t('heritage.title1')}</span>
            </span>
            <span className="line-mask">
              <span data-line>{t('heritage.title2')}</span>
            </span>
          </h2>
          <p data-reveal className="t-lead mt-8 max-w-lg text-muted">
            {t('heritage.intro')}
          </p>
          <ul className="mt-12 space-y-8 border-t border-charcoal/15 pt-10">
            {HERITAGE_PILLARS.map((pillar) => (
              <li key={pillar.id} data-reveal className="max-w-md">
                <h3 className="t-subtitle text-charcoal">{l(pillar.title)}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{l(pillar.text)}</p>
              </li>
            ))}
          </ul>
          <Link data-reveal to={ROUTES.about} className="btn btn-outline mt-12">
            {t('heritage.cta')}
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="relative mx-auto h-[min(122vw,46rem)] max-w-2xl lg:sticky lg:top-[9vh] lg:h-[82vh]">
            <div data-layer="back" className="arch absolute right-0 top-0 aspect-[9/16] w-[40%] bg-champagne-soft">
              <Img image={IMAGES.gopuram} sizes="(min-width: 1024px) 18rem, 40vw" widths={[360, 540, 720]} />
            </div>
            <div data-layer="main" className="arch absolute left-0 top-[11%] aspect-[3/4] w-[62%] bg-champagne-soft">
              <div data-layer-inner="main" className="absolute inset-0">
                <Img image={IMAGES.templeTower} sizes="(min-width: 1024px) 28rem, 62vw" widths={[480, 720, 960, 1280]} />
              </div>
            </div>
            <div data-layer="front" className="absolute bottom-[4%] right-[5%] aspect-[4/3] w-[46%] bg-burgundy-deep shadow-[0_30px_60px_-25px_rgb(35_5_10/0.55)]">
              <Img image={IMAGES.templeNecklace} sizes="(min-width: 1024px) 20rem, 46vw" widths={[360, 540, 720]} ratio={0.75} position="35% 50%" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
