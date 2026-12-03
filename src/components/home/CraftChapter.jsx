import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { ChapterMark } from '@/components/common/SectionHeading';
import { gsap, useGSAP } from '@/lib/gsap';
import { CRAFT_STEPS } from '@/data/story';
import { CLAIMS } from '@/constants/business';
import { COLORS, MQ } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

/**
 * Chapter 03: the art of craftsmanship.
 * Desktop: a sticky arch panel whose photograph changes with the step being
 * read (an image sequence driven by native scroll, no hijacking).
 * Mobile: each step carries its own photograph inline.
 */
export default function CraftChapter() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const { t, l, lang } = useTranslation();
  const total = CRAFT_STEPS.length;
  const stepText = (step) => (step.claim && !CLAIMS[step.claim] && step.textWithoutClaim ? l(step.textWithoutClaim) : l(step.text));

  // Which step is in the middle of the viewport.
  useEffect(() => {
    const nodes = root.current.querySelectorAll('[data-step]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.step));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.anyMotion, () => {
        // The page darkens into the workshop.
        gsap.fromTo(
          root.current,
          { backgroundColor: COLORS.sand },
          { backgroundColor: COLORS.burgundy, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 92%', end: 'top 35%', scrub: true } },
        );
        gsap.from('[data-craft-line]', {
          yPercent: 112,
          duration: 1.3,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-craft-title]', start: 'top 85%' },
        });
      });
      mm.add(MQ.desktopMotion, () => {
        gsap.fromTo(
          '[data-progress]',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top center', end: 'bottom center', scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-labelledby="craft-title" className="section-y bg-burgundy text-ivory">
      <div className="container-luxe">
        <div className="max-w-3xl">
          <ChapterMark n={3} label={t('chapters.c3')} tone="light" />
          <h2 id="craft-title" data-craft-title className="t-display mt-8">
            <span className="line-mask">
              <span data-craft-line>{t('craft.title1')}</span>
            </span>
            <span className="line-mask">
              <span data-craft-line>{t('craft.title2')}</span>
            </span>
          </h2>
          <p className="t-lead mt-8 max-w-lg text-ivory/75">{t('craft.intro')}</p>
        </div>

        <div className="mt-16 lg:mt-8 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Sticky image sequence (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-0 flex h-screen flex-col items-start justify-center">
              <div className="arch relative aspect-[4/5] h-[68vh] max-h-[44rem] bg-burgundy-deep">
                {CRAFT_STEPS.map((step, i) => (
                  <div
                    key={step.id}
                    aria-hidden={i !== active}
                    className={cn(
                      'absolute inset-0 transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-luxe)]',
                      i === active ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0',
                    )}
                  >
                    <Img image={step.image} sizes="(min-width: 1024px) 36rem, 0px" widths={[640, 960, 1280]} ratio={1.25} />
                  </div>
                ))}
              </div>
              <p className="mt-6 flex items-baseline gap-3 text-ivory/70" aria-hidden="true">
                <span className="t-numeral text-2xl text-champagne">{String(active + 1).padStart(2, '0')}</span>
                <span className="t-label">{t('craft.stepOf', { n: active + 1, total })}</span>
              </p>
            </div>
          </div>

          {/* Steps */}
          <ol data-steps className="relative lg:col-span-5 lg:col-start-8">
            <span aria-hidden="true" className="absolute -left-8 top-0 hidden h-full w-px bg-ivory/15 lg:block">
              <span data-progress className="absolute inset-0 origin-top bg-champagne" />
            </span>
            {CRAFT_STEPS.map((step, i) => (
              <li key={step.id} data-step={i} className="flex flex-col justify-center py-10 lg:min-h-[78vh] lg:py-0">
                <div className="arch relative mb-8 aspect-[4/5] w-full max-w-sm bg-burgundy-deep lg:hidden">
                  <Img image={step.image} sizes="(max-width: 1023px) 24rem, 0px" widths={[480, 720]} ratio={1.25} />
                </div>
                <span className={cn('t-numeral text-4xl transition-colors duration-700', i === active ? 'text-champagne' : 'text-champagne/50')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className={cn('t-heading mt-4 transition-opacity duration-700', i === active ? 'opacity-100' : 'lg:opacity-45')}>{l(step.title)}</h3>
                <p className={cn('mt-5 max-w-md text-[1rem] leading-relaxed text-ivory/75 transition-opacity duration-700', i !== active && 'lg:opacity-45')}>
                  {stepText(step)}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <Link to={ROUTES.craftsmanship} className="btn btn-outline-light mt-10 lg:mt-0">
          {t('craft.cta')}
        </Link>
      </div>
    </section>
  );
}
