import { Fragment, useRef } from 'react';
import Img from '@/components/ui/Img';
import { gsap, useGSAP } from '@/lib/gsap';
import { IMAGES } from '@/data/images';
import { MQ } from '@/constants/theme';
import { useTranslation } from '@/i18n';

/**
 * The bridge out of the hero: "Every Jewel Has a Story." lights up word by
 * word as it is read, then the brand's promise follows.
 */
export default function StorySection() {
  const root = useRef(null);
  const { t, lang } = useTranslation();
  const words = t('story.title').split(' ');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.anyMotion, () => {
        gsap.fromTo(
          '[data-word]',
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: '[data-story-title]', start: 'top 82%', end: 'bottom 50%', scrub: true },
          },
        );
        gsap.from('[data-story-text]', {
          opacity: 0,
          y: 24,
          duration: 1.3,
          scrollTrigger: { trigger: '[data-story-text]', start: 'top 88%' },
        });
        gsap.fromTo(
          '[data-story-image]',
          { yPercent: -7 },
          { yPercent: 7, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-labelledby="story-title" className="section-y bg-ivory">
      <div className="container-luxe grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="arch relative mx-auto aspect-[3/4] w-full max-w-[17rem] bg-sand lg:col-span-4 lg:max-w-none">
          <div data-story-image className="absolute inset-x-0 -inset-y-[8%]">
            <Img image={IMAGES.brideHands} sizes="(min-width: 1024px) 30vw, 17rem" />
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 id="story-title" data-story-title className="t-display text-charcoal">
            {words.map((word, i) => (
              <Fragment key={`${word}-${i}`}>
                <span data-word>{word}</span>{' '}
              </Fragment>
            ))}
          </h2>
          <p data-story-text className="t-lead mt-8 max-w-xl text-muted">
            {t('story.text')}
          </p>
        </div>
      </div>
    </section>
  );
}
