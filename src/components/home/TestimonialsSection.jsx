import Img from '@/components/ui/Img';
import TestimonialCarousel from '@/components/jewellery/TestimonialCarousel';
import { IMAGES } from '@/data/images';
import { TESTIMONIALS } from '@/data/story';
import { useTranslation } from '@/i18n';

/** Testimonials. The current entries are samples and say so, on the page. */
export default function TestimonialsSection() {
  const { t } = useTranslation();
  if (!TESTIMONIALS.length) return null;
  const hasSamples = TESTIMONIALS.some((item) => item.sample);

  return (
    <section aria-labelledby="testimonials-title" className="section-y bg-ivory">
      <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 id="testimonials-title" className="t-heading text-charcoal">
            {t('testimonials.title')}
          </h2>
          {hasSamples && <p className="t-caption mt-4 max-w-xs text-muted">{t('testimonials.note')}</p>}
          <div className="arch relative mt-10 hidden aspect-[4/5] w-full max-w-[17rem] bg-sand lg:block">
            <Img image={IMAGES.greenLayers} sizes="17rem" widths={[360, 540, 720]} ratio={1.25} />
          </div>
        </div>
        <div className="lg:col-span-8 lg:pt-2">
          <TestimonialCarousel items={TESTIMONIALS} />
        </div>
      </div>
    </section>
  );
}
