import { useRef } from 'react';
import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { ChapterMark } from '@/components/common/SectionHeading';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { IMAGES } from '@/data/images';
import { BRIDAL_ORNAMENTS } from '@/data/story';
import { MQ } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { whatsappUrl } from '@/utils/whatsapp';

/**
 * Chapter 05: the bridal journey.
 * The bride is first seen through a temple-doorway arch; as you scroll the
 * arch opens to a full-screen photograph. Then the bridal ornaments are
 * revealed one by one, head to waist, like figures in a row of temple niches.
 */
export default function BridalChapter() {
  const root = useRef(null);
  const stage = useRef(null);
  const { t, l, lang } = useTranslation();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.desktopMotion, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: stage.current, start: 'top top', end: '+=140%', pin: true, scrub: 0.6, anticipatePin: 1 },
          })
          .fromTo(
            '[data-bridal-frame]',
            { clipPath: 'inset(15% 35% 7% 35% round 640px 640px 0px 0px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'power2.inOut', duration: 1 },
            0,
          )
          .fromTo('[data-bridal-image]', { scale: 1.32 }, { scale: 1, ease: 'power2.out', duration: 1 }, 0)
          .fromTo('[data-bridal-pre]', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -30, duration: 0.3 }, 0)
          .fromTo('[data-bridal-copy] > *', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06 }, 0.62);
      });

      mm.add(MQ.mobileMotion, () => {
        gsap.fromTo(
          '[data-bridal-image]',
          { scale: 1.18 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: stage.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });

      mm.add(MQ.anyMotion, () => {
        ScrollTrigger.batch('[data-ornament]', {
          start: 'top 88%',
          once: true,
          onEnter: (els) => {
            gsap.fromTo(
              els.map((el) => el.querySelector('[data-ornament-image]')),
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', stagger: 0.12 },
            );
            gsap.from(
              els.map((el) => el.querySelector('[data-ornament-text]')),
              { opacity: 0, y: 16, duration: 1, stagger: 0.12, delay: 0.5 },
            );
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  const other = lang === 'ta' ? 'en' : 'ta';

  return (
    <div ref={root} className="bg-burgundy-deep text-ivory">
      {/* Full-screen reveal */}
      <div>
        <section ref={stage} aria-labelledby="bridal-title" className="relative h-[100svh] min-h-[36rem] overflow-hidden">
          <div aria-hidden="true" data-bridal-pre className="invisible absolute inset-x-0 top-[5%] z-10 flex justify-center">
            <ChapterMark n={5} label={t('chapters.c5')} tone="light" />
          </div>

          <div data-bridal-frame className="absolute inset-0 overflow-hidden">
            <div data-bridal-image className="absolute inset-0">
              <Img image={IMAGES.brideJasmine} sizes="100vw" widths={[720, 1080, 1440, 1920, 2400]} q={74} />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(35_5_10/0.9),rgb(35_5_10/0.35)_55%,rgb(35_5_10/0.15))] lg:bg-[linear-gradient(to_right,rgb(35_5_10/0.88),rgb(35_5_10/0.45)_42%,transparent_70%)]" />
          </div>

          <div data-bridal-copy className="container-luxe relative z-10 flex h-full flex-col justify-end pb-[10vh] lg:justify-center lg:pb-0">
            <ChapterMark n={5} label={t('chapters.c5')} tone="light" />
            <h2 id="bridal-title" className="t-display mt-6 max-w-[13ch]">
              {t('bridal.title')}
            </h2>
            <p className="t-lead mt-6 max-w-md text-ivory/80">{t('bridal.intro')}</p>
          </div>
        </section>
      </div>

      {/* The ornaments */}
      <section aria-labelledby="bridal-subtitle" className="section-y">
        <div className="container-luxe">
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 id="bridal-subtitle" className="t-heading lg:col-span-6">
              {t('bridal.subtitle')}
            </h2>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[0.9375rem] leading-relaxed text-ivory/75">{t('bridal.subIntro')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to={ROUTES.bridal} className="btn btn-light">
                  {t('bridal.cta')}
                </Link>
                <a href={whatsappUrl(t('whatsapp.msgBridal'))} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                  <WhatsAppIcon width={16} height={16} />
                  {t('bridal.consult')}
                </a>
              </div>
            </div>
          </div>

          <h3 className="sr-only">{t('bridal.ornamentsTitle')}</h3>
          <ol className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 lg:mt-24 lg:grid-cols-7 lg:gap-x-4">
            {BRIDAL_ORNAMENTS.map((o) => (
              <li key={o.id} data-ornament>
                <Link to={ROUTES.product(o.product)} className="group block">
                  <div data-ornament-image className="arch relative aspect-[3/4] bg-burgundy-ink">
                    <Img
                      image={o.image}
                      sizes="(min-width: 1024px) 11rem, (min-width: 768px) 22vw, 45vw"
                      widths={[320, 480, 640]}
                      ratio={4 / 3}
                      className="transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div data-ornament-text className="pt-4">
                    <p className="font-display text-xl leading-tight text-ivory">{l(o.name)}</p>
                    <p lang={other} className="mt-0.5 text-sm text-champagne">
                      {o.name[other]}
                    </p>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-ivory/65">{l(o.text)}</p>
                    <span className="link-line mt-2 inline-block text-xs font-medium text-champagne">{t('bridal.viewPiece')}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
