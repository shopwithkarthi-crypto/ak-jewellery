import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';
import { EASE } from '@/constants/theme';

/**
 * One quote at a time, changed only by the visitor (no autoplay).
 * Arrow keys work while focus is inside the carousel.
 */
export default function TestimonialCarousel({ items }) {
  const { t, l } = useTranslation();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const go = (next) => {
    setDir(next > index ? 1 : -1);
    setIndex((next + items.length) % items.length);
  };
  const item = items[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t('testimonials.title')}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1);
        if (e.key === 'ArrowLeft') go(index - 1);
      }}
      className="relative"
    >
      <div className="relative min-h-[17rem] sm:min-h-[15rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <m.figure
            key={item.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${items.length}`}
            custom={dir}
            initial={{ opacity: 0, x: dir * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -24 }}
            transition={{ duration: 0.5, ease: EASE.luxe }}
          >
            <blockquote className="font-display text-[1.625rem] font-light leading-[1.35] text-charcoal sm:text-[2.125rem] lg:text-[2.5rem]">
              <p>“{l(item.quote)}”</p>
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="text-charcoal">{l(item.location)}</span>
              <span className="text-muted">{t('testimonials.purchased', { item: l(item.purchase) })}</span>
              {item.sample && <span className="border border-antique/50 px-2 py-0.5 text-xs text-gold-ink">{t('common.sampleReview')}</span>}
            </figcaption>
          </m.figure>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="flex gap-1">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => go(i)}
              aria-label={t('testimonials.goTo', { n: i + 1 })}
              aria-current={i === index ? 'true' : undefined}
              className="grid h-8 w-8 place-items-center"
            >
              <span className={cn('block h-px transition-all duration-500', i === index ? 'w-7 bg-burgundy' : 'w-3.5 bg-charcoal/30')} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={t('common.previous')}
            className="grid size-11 place-items-center rounded-full border border-charcoal/20 transition-colors hover:border-burgundy hover:text-burgundy"
          >
            <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={t('common.next')}
            className="grid size-11 place-items-center rounded-full border border-charcoal/20 transition-colors hover:border-burgundy hover:text-burgundy"
          >
            <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
