import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Check } from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import { OpeningHours } from '@/components/common/ShowroomDetails';
import AppointmentForm from '@/components/jewellery/AppointmentForm';
import Img from '@/components/ui/Img';
import { useSeo } from '@/hooks/useSeo';
import { getProductById } from '@/services/productService';
import { IMAGES } from '@/data/images';
import { BUSINESS, fullAddress } from '@/constants/business';
import { ROUTES } from '@/constants/routes';
import { breadcrumbSchema } from '@/utils/seo';
import { useTranslation } from '@/i18n';

/** Maps a product to the closest "what are you looking for?" option. */
function interestFor(product) {
  if (!product) return '';
  if (product.categories.includes('bridal')) return 'bridal';
  if (product.metal === 'silver') return 'silver';
  if (product.categories.includes('diamond')) return 'diamond';
  return 'gold';
}

export default function AppointmentPage() {
  const { t, l } = useTranslation();
  const [params] = useSearchParams();
  const product = getProductById(params.get('product') || '');
  const schema = useMemo(
    () => breadcrumbSchema([{ name: t('common.home'), path: '/' }, { name: t('appointmentPage.title'), path: ROUTES.appointment }]),
    [t],
  );
  useSeo({ title: t('appointmentPage.title'), description: t('meta.appointmentDescription'), path: ROUTES.appointment, schema });

  return (
    <>
      <PageHeader title={t('appointmentPage.title')} lead={t('appointmentPage.lead')} />

      <div className="container-luxe grid gap-14 pb-24 md:pb-32 lg:grid-cols-12 lg:gap-16">
        <section aria-label={t('appointmentPage.title')} className="border border-line bg-surface p-6 sm:p-10 lg:col-span-7">
          {product && (
            <div className="mb-8 flex items-center gap-4 border-b border-line pb-6">
              <span className="relative block aspect-[4/5] w-16 shrink-0 overflow-hidden bg-sand">
                <Img image={product.images[0]} alt="" sizes="64px" widths={[160]} ratio={1.25} />
              </span>
              <div className="min-w-0">
                <p className="t-caption text-muted">{t('product.code')}: {product.code}</p>
                <Link to={ROUTES.product(product.slug)} className="link-line font-display text-xl text-charcoal">
                  {l(product.name)}
                </Link>
              </div>
            </div>
          )}
          <AppointmentForm key={product?.id || 'general'} defaultInterest={interestFor(product)} productCode={product?.code || ''} />
        </section>

        <aside className="lg:col-span-5">
          <h2 className="t-title text-charcoal">{t('appointmentPage.whyTitle')}</h2>
          <ul className="mt-6 space-y-4">
            {t('appointmentPage.why').map((item) => (
              <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted">
                <Check className="mt-1 size-4 shrink-0 text-antique" strokeWidth={2} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="arch relative mt-12 aspect-[4/5] max-w-sm bg-sand">
            {/* Left-hand crop: the arch's curve then hides the ceiling fan and TV in the corners. */}
            <Img image={IMAGES.showroom} position="2% 50%" sizes="(min-width: 1024px) 24rem, 90vw" widths={[480, 720, 960]} ratio={1.25} />
          </div>

          <div className="mt-10 max-w-sm space-y-6">
            <div>
              <h3 className="t-label text-gold-ink">{t('showroom.address')}</h3>
              <address className="mt-2 not-italic text-sm leading-relaxed text-charcoal">{fullAddress()}</address>
            </div>
            <div>
              <h3 className="t-label text-gold-ink">{t('showroom.hours')}</h3>
              <OpeningHours className="mt-2" />
            </div>
            <p className="text-sm text-muted">
              {t('showroom.call')}:{' '}
              <a href={BUSINESS.phoneHref} className="link-line text-charcoal">
                {BUSINESS.phone}
              </a>
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
