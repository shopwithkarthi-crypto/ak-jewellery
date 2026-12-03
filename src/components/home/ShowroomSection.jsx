import Img from '@/components/ui/Img';
import ShowroomDetails, { MapEmbed } from '@/components/common/ShowroomDetails';
import { IMAGES } from '@/data/images';
import { useTranslation } from '@/i18n';

export default function ShowroomSection() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="showroom-title" className="section-y bg-sand">
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="showroom-title" className="t-heading text-charcoal">
            {t('showroom.title')}
          </h2>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">{t('showroom.intro')}</p>
          <ShowroomDetails className="mt-10" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:grid-rows-[1fr_auto]">
          <div className="relative aspect-[4/3] overflow-hidden bg-champagne-soft sm:col-span-2 lg:aspect-auto lg:min-h-[22rem]">
            <Img image={IMAGES.showroom} sizes="(min-width: 1024px) 50vw, 100vw" widths={[640, 960, 1280, 1600]} />
          </div>
          <MapEmbed className="aspect-[16/10] sm:col-span-2 lg:aspect-[21/9]" />
        </div>
      </div>
    </section>
  );
}
