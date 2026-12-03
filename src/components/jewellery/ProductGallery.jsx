import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Img from '@/components/ui/Img';
import Modal from '@/components/ui/Modal';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

/**
 * Product gallery.
 * Desktop: thumbnails + main image with a hover zoom lens (transform-origin follows the pointer).
 * Mobile: swipeable scroll-snap strip. Any image opens a full-screen lightbox.
 */
export default function ProductGallery({ images, name }) {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 });
  const [lightbox, setLightbox] = useState(false);
  const stripRef = useRef(null);
  const count = images.length;

  const go = useCallback((dir) => setActive((i) => (i + dir + count) % count), [count]);

  // Keep the mobile strip in sync with the active index.
  const onStripScroll = () => {
    const el = stripRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== active) setActive(i);
  };

  const scrollStripTo = (i) => {
    const el = stripRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
    setActive(i);
  };

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoom({ on: true, x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
  };

  useEffect(() => {
    if (!lightbox || count < 2) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, count, go]);

  return (
    <div className="lg:grid lg:grid-cols-[5.5rem_1fr] lg:gap-5">
      {/* Thumbnails (desktop) */}
      {count > 1 && (
        <ul className="hidden flex-col gap-3 lg:flex" aria-label={name}>
          {images.map((img, i) => (
            <li key={img.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={t('product.showImage', { n: i + 1 })}
                aria-current={i === active ? 'true' : undefined}
                className={cn('relative block aspect-[4/5] w-full overflow-hidden bg-sand transition-opacity', i === active ? 'ring-1 ring-burgundy ring-offset-2 ring-offset-ivory' : 'opacity-60 hover:opacity-100')}
              >
                <Img image={img} alt="" sizes="88px" widths={[180]} ratio={1.25} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Main image (desktop) */}
      <div className={cn('relative hidden lg:block', count === 1 && 'lg:col-span-2')}>
        <button
          type="button"
          onClick={() => setLightbox(true)}
          onPointerMove={onMove}
          onPointerLeave={() => setZoom((z) => ({ ...z, on: false }))}
          className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-sand"
          aria-label={t('product.openImage', { n: active + 1 })}
        >
          <AnimatePresence initial={false}>
            <m.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <Img
                image={images[active]}
                sizes="(min-width: 1280px) 46vw, 56vw"
                widths={[720, 960, 1280, 1600, 2000]}
                priority={active === 0}
                className="transition-transform duration-300 ease-out"
                style={{
                  objectPosition: images[active].pos,
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                  transform: zoom.on ? 'scale(1.9)' : 'scale(1)',
                }}
              />
            </m.div>
          </AnimatePresence>
          <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 bg-ivory/85 px-3 py-1.5 text-xs text-charcoal backdrop-blur-sm transition-opacity group-hover:opacity-0">
            <ZoomIn className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            {t('product.zoomHint')}
          </span>
        </button>
      </div>

      {/* Mobile strip */}
      <div className="lg:hidden">
        <div ref={stripRef} onScroll={onStripScroll} className="scrollbar-none -mx-5 flex snap-x snap-mandatory overflow-x-auto sm:mx-0">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => {
                setActive(i);
                setLightbox(true);
              }}
              className="relative aspect-[4/5] w-full shrink-0 snap-center bg-sand"
              aria-label={t('product.openImage', { n: i + 1 })}
            >
              <Img image={img} sizes="100vw" widths={[480, 720, 960]} priority={i === 0} />
            </button>
          ))}
        </div>
        {count > 1 && (
          <div className="mt-4 flex justify-center gap-2">
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                onClick={() => scrollStripTo(i)}
                aria-label={t('product.showImage', { n: i + 1 })}
                aria-current={i === active ? 'true' : undefined}
                className="grid size-6 place-items-center"
              >
                <span className={cn('block h-1.5 rounded-full transition-all', i === active ? 'w-5 bg-burgundy' : 'w-1.5 bg-charcoal/25')} />
              </button>
            ))}
          </div>
        )}
      </div>

      <Modal open={lightbox} onClose={() => setLightbox(false)} title={name} size="xl" bare className="bg-ivory">
        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] max-h-[88svh] w-full max-w-[min(100%,72svh)] bg-sand">
            <Img image={images[active]} sizes="(min-width: 768px) 72svh, 100vw" widths={[720, 1080, 1440, 2000]} className="object-contain" q={80} />
          </div>
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t('common.previous')}
                className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 shadow"
              >
                <ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t('common.next')}
                className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 shadow"
              >
                <ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
