import { useRef } from 'react';
import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { gsap, useGSAP } from '@/lib/gsap';
import { IMAGES } from '@/data/images';
import { MQ } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';

/** Must match the preload in index.html so the browser reuses the request. */
const HERO_WIDTHS = [640, 960, 1280, 1600, 1920, 2400];
const HERO_SIZES = '(orientation: portrait) 150vh, 100vw';

/**
 * Chapter 01: the first impression.
 * One orchestrated intro (slow zoom, the gold headline rising from its masks while a
 * highlight travels across the metal), then a gentle parallax into the story.
 * The section is at least one screen tall and grows with its content, so the
 * headline can never slide up under the header on short or narrow windows.
 */
export default function HeroSection() {
  const root = useRef(null);
  const { t } = useTranslation();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.anyMotion, () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .fromTo('[data-hero-image]', { scale: 1.14 }, { scale: 1, duration: 3, ease: 'power2.out' }, 0)
          .from('[data-hero-line]', { yPercent: 112, duration: 1.5, stagger: 0.14 }, 0.3)
          .fromTo('[data-hero-line]', { backgroundPosition: '100% 50%' }, { backgroundPosition: '0% 50%', duration: 2.6, ease: 'power2.inOut', stagger: 0.14 }, 0.5)
          .from('[data-hero-fade]', { opacity: 0, y: 20, duration: 1.2, stagger: 0.1 }, 1)
          .from('[data-hero-cue]', { opacity: 0, duration: 1.2 }, 1.6);

        gsap.to('[data-hero-media]', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-hero-content]', {
          y: -70,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 25%', scrub: true },
        });
        gsap.fromTo('[data-cue-line]', { yPercent: -100 }, { yPercent: 200, repeat: -1, duration: 2.2, ease: 'power1.inOut' });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative -mt-[var(--header-h)] flex min-h-[max(100svh,34rem)] flex-col overflow-hidden bg-burgundy-ink text-ivory"
    >
      <div data-hero-media className="absolute inset-0 will-change-transform lg:left-[24vw]">
        <div data-hero-image className="absolute inset-0">
          <Img
            image={IMAGES.heroHaram.id}
            alt={IMAGES.heroHaram.alt}
            priority
            fade={false}
            sizes={HERO_SIZES}
            widths={HERO_WIDTHS}
            q={72}
            className="object-[46%_50%] lg:object-[30%_50%]"
          />
        </div>
      </div>

      {/* Legibility: a bottom wash on mobile; on desktop the image dissolves into the dark panel on the left. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(35_5_10/0.97)_0%,rgb(35_5_10/0.9)_52%,rgb(35_5_10/0.55)_68%,rgb(35_5_10/0.15)_84%,rgb(35_5_10/0.55)_100%)] lg:bg-[linear-gradient(to_bottom,rgb(35_5_10/0.8),rgb(35_5_10/0.3)_14rem,transparent_20rem),linear-gradient(to_right,rgb(35_5_10)_24vw,rgb(35_5_10/0.78)_40vw,rgb(35_5_10/0.25)_56vw,transparent_66vw),linear-gradient(to_top,rgb(35_5_10/0.6),transparent_38%)]"
      />

      <div
        data-hero-content
        className="container-luxe relative flex flex-1 flex-col justify-end pb-[clamp(3rem,11svh,7.5rem)] pt-[calc(var(--header-h)+2.5rem)]"
      >
        <div className="max-w-[min(100%,52rem)]">
          <h1 id="hero-title" className="t-hero">
            <span className="line-mask">
              <span data-hero-line className="text-metal-gold w-fit pr-[0.06em]">
                {t('hero.title1')}
              </span>
            </span>
            <span className="line-mask">
              <span data-hero-line className="text-metal-gold w-fit pr-[0.06em]">
                {t('hero.title2')}
              </span>
            </span>
          </h1>
          <p data-hero-fade className="t-lead mt-6 max-w-md text-ivory/85 lg:mt-8">
            {t('hero.text')}
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <Link to={ROUTES.allJewellery} className="btn btn-light">
              {t('hero.ctaPrimary')}
            </Link>
            <Link to={ROUTES.about} className="btn btn-outline-light">
              {t('hero.ctaSecondary')}
            </Link>
          </div>
        </div>
      </div>

      <div data-hero-cue aria-hidden="true" className="absolute bottom-10 right-28 hidden items-center gap-4 text-silver xl:flex xl:right-36">
        <span className="font-display text-lg italic">{t('hero.scroll')}</span>
        <span className="relative block h-14 w-px overflow-hidden bg-silver/30">
          <span data-cue-line className="bg-gold-metal absolute inset-x-0 top-0 h-1/2" />
        </span>
      </div>
    </section>
  );
}
