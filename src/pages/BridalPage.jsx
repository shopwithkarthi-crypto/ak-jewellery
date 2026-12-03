import { useMemo } from 'react';
import { Link } from 'react-router';
import PageHeader from '@/components/common/PageHeader';
import SectionHeading from '@/components/common/SectionHeading';
import Img from '@/components/ui/Img';
import { WhatsAppIcon } from '@/components/ui/Icons';
import ProductGrid from '@/components/jewellery/ProductGrid';
import AppointmentForm from '@/components/jewellery/AppointmentForm';
import { useSeo } from '@/hooks/useSeo';
import { getCategoryProducts } from '@/services/productService';
import { BRIDAL_ORNAMENTS } from '@/data/story';
import { IMAGES } from '@/data/images';
import { ROUTES } from '@/constants/routes';
import { breadcrumbSchema } from '@/utils/seo';
import { whatsappUrl } from '@/utils/whatsapp';
import { useTranslation } from '@/i18n';

const BRIDAL_PIECES = getCategoryProducts('bridal', 8);

export default function BridalPage() {
  const { t, l, lang } = useTranslation();
  const other = lang === 'ta' ? 'en' : 'ta';
  const schema = useMemo(
    () => breadcrumbSchema([{ name: t('common.home'), path: '/' }, { name: t('bridalPage.title'), path: ROUTES.bridal }]),
    [t],
  );
  useSeo({ title: t('bridalPage.title'), description: t('meta.bridalDescription'), path: ROUTES.bridal, image: IMAGES.brideGreen.id, schema });

  return (
    <>
      <PageHeader title={t('bridalPage.title')} lead={t('bridalPage.lead')} image={IMAGES.brideGreen}>
        <div className="flex flex-wrap gap-3">
          <a href="#consultation" className="btn btn-primary">
            {t('bridalPage.consultTitle')}
          </a>
          <Link to={ROUTES.category('bridal')} className="btn btn-outline">
            {t('bridal.cta')}
          </Link>
        </div>
      </PageHeader>

      {/* Ornament guide: head to waist, so the numbering is a real sequence. */}
      <section aria-labelledby="guide-title" className="section-y bg-burgundy-deep text-ivory">
        <div className="container-luxe">
          <SectionHeading id="guide-title" title={t('bridalPage.guideTitle')} intro={t('bridal.intro')} tone="light" />
          <ol className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 xl:grid-cols-4">
            {BRIDAL_ORNAMENTS.map((o, i) => (
              <li key={o.id}>
                <Link to={ROUTES.product(o.product)} className="group block">
                  <div className="arch relative aspect-[4/5] bg-burgundy-ink">
                    <Img
                      image={o.image}
                      sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      widths={[360, 540, 720, 960]}
                      ratio={1.25}
                      className="transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="mt-5 flex gap-4">
                    <span className="t-numeral pt-1 text-xl text-champagne" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl leading-tight">{l(o.name)}</h3>
                      <p lang={other} className="mt-0.5 text-sm text-champagne">
                        {o.name[other]}
                        {o.aka && <span className="text-ivory/60"> · {l(o.aka)}</span>}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/70">{l(o.text)}</p>
                      <span className="link-line mt-3 inline-block text-[0.8125rem] font-medium text-champagne">{t('bridal.viewPiece')}</span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bridal pieces */}
      <section aria-labelledby="pieces-title" className="section-y">
        <div className="container-luxe">
          <SectionHeading
            id="pieces-title"
            title={t('bridalPage.piecesTitle')}
            intro={t('bridal.subIntro')}
            action={{ label: t('bridal.cta'), to: ROUTES.category('bridal') }}
          />
          <ProductGrid products={BRIDAL_PIECES} className="mt-14" />
          <p className="t-caption mt-12 text-muted">{t('catalog.priceNote')}</p>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="steps-title" className="section-y border-t border-line bg-sand">
        <div className="container-luxe">
          <h2 id="steps-title" className="t-heading max-w-xl text-charcoal">
            {t('bridalPage.stepsTitle')}
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {t('bridalPage.steps').map((step, i) => (
              <li key={step.title} className="border-t border-charcoal/20 pt-6">
                <span className="t-numeral text-3xl text-antique" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="t-title mt-4 text-charcoal">{step.title}</h3>
                <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Consultation */}
      <section id="consultation" aria-labelledby="consult-title" className="section-y scroll-mt-24">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="consult-title" className="t-heading text-charcoal">
              {t('bridalPage.consultTitle')}
            </h2>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">{t('bridalPage.consultText')}</p>
            <a href={whatsappUrl(t('whatsapp.msgBridal'))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-8">
              <WhatsAppIcon width={16} height={16} />
              {t('whatsapp.bridal')}
            </a>
            <div className="arch relative mt-12 hidden aspect-[4/5] max-w-xs bg-sand lg:block">
              <Img image={IMAGES.brideTikka} sizes="20rem" widths={[360, 540, 720]} ratio={1.25} />
            </div>
          </div>
          <div className="border border-line bg-surface p-6 sm:p-10 lg:col-span-7">
            <AppointmentForm defaultInterest="bridal" />
          </div>
        </div>
      </section>
    </>
  );
}
