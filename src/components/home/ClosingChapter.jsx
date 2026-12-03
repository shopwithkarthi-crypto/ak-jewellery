import { useRef } from 'react';
import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { BrandMark, DiamondRule } from '@/components/common/Logo';
import { ChapterMark } from '@/components/common/SectionHeading';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { gsap, useGSAP } from '@/lib/gsap';
import { IMAGES } from '@/data/images';
import { BRAND } from '@/constants/business';
import { MQ } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { whatsappUrl } from '@/utils/whatsapp';

/**
 * Chapter 07: discover your story.
 * The crowned monogram rises into view with the brand's promise beneath it,
 * and the visitor is handed three ways to begin.
 */
export default function ClosingChapter() {
  const root = useRef(null);
  const { t, lang } = useTranslation();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.anyMotion, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '[data-closing-content]', start: 'top 70%' } })
          .fromTo(
            '[data-closing-mark]',
            { clipPath: 'inset(100% 0% 0% 0%)', y: 28 },
            { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.6, ease: 'power3.inOut' },
            0,
          )
          .from('[data-closing-brand]', { opacity: 0, y: 14, duration: 1.4, ease: 'expo.out' }, 0.6)
          .from('[data-closing-tagline]', { opacity: 0, y: 12, duration: 1.2, ease: 'expo.out' }, 0.9)
          .from('[data-closing-line]', { yPercent: 112, duration: 1.3, stagger: 0.12, ease: 'expo.out' }, 0.35)
          .from('[data-closing-fade]', { opacity: 0, y: 20, duration: 1, stagger: 0.1, ease: 'expo.out' }, 0.7);

        gsap.fromTo(
          '[data-closing-image]',
          { scale: 1.2, yPercent: -6 },
          { scale: 1, yPercent: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  const words = t('closing.title').split(' ');
  const half = Math.ceil(words.length / 2);
  const lines = [words.slice(0, half).join(' '), words.slice(half).join(' ')].filter(Boolean);

  return (
    <section ref={root} aria-labelledby="closing-title" className="relative isolate overflow-hidden bg-burgundy-ink text-ivory">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-closing-image className="absolute inset-0">
          <Img image={IMAGES.earringsLight} alt="" sizes="100vw" widths={[720, 1080, 1440, 1920, 2400]} q={70} />
        </div>
        <div className="absolute inset-0 bg-burgundy-ink/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(35_5_10/0.65)_70%)]" />
      </div>

      <div data-closing-content className="container-luxe flex min-h-[100svh] flex-col items-center justify-center py-28 text-center">
        <div data-closing-mark>
          <BrandMark tone="light" className="h-28 sm:h-32" />
        </div>
        <div data-closing-brand className="mt-5 inline-flex flex-col items-center">
          <p className="-mr-[0.26em] font-display text-2xl font-semibold uppercase leading-none tracking-[0.26em] text-ivory sm:text-[1.75rem]">
            {BRAND.wordmark}
          </p>
          <DiamondRule className="mt-2.5 w-[86%] text-champagne" diamondClassName="h-3" />
        </div>
        {BRAND.tagline && (
          <p data-closing-tagline className="mt-3 font-display text-lg italic text-ivory/80">
            {BRAND.tagline}
          </p>
        )}

        <ChapterMark n={7} label={t('chapters.c7')} tone="light" className="mt-14 justify-center" />
        <h2 id="closing-title" className="t-hero mt-6">
          {lines.map((line) => (
            <span key={line} className="line-mask">
              <span data-closing-line>{line}</span>
            </span>
          ))}
        </h2>
        <p data-closing-fade className="t-lead mx-auto mt-7 max-w-xl text-ivory/80">
          {t('closing.text')}
        </p>
        <div data-closing-fade className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to={ROUTES.allJewellery} className="btn btn-light">
            {t('closing.ctaExplore')}
          </Link>
          <Link to={ROUTES.appointment} className="btn btn-outline-light">
            {t('closing.ctaVisit')}
          </Link>
          <a href={whatsappUrl(t('whatsapp.msgGeneral'))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WhatsAppIcon width={16} height={16} />
            {t('closing.ctaWhatsapp')}
          </a>
        </div>
      </div>
    </section>
  );
}
