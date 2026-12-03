import { useMemo } from 'react';
import { Link } from 'react-router';
import PageHeader from '@/components/common/PageHeader';
import Img from '@/components/ui/Img';
import { useSeo } from '@/hooks/useSeo';
import { CRAFT_STEPS } from '@/data/story';
import { IMAGES } from '@/data/images';
import { CLAIMS } from '@/constants/business';
import { ROUTES } from '@/constants/routes';
import { breadcrumbSchema } from '@/utils/seo';
import { cn } from '@/utils/format';
import { useTranslation } from '@/i18n';

export default function CraftsmanshipPage() {
  const { t, l } = useTranslation();
  const schema = useMemo(
    () => breadcrumbSchema([{ name: t('common.home'), path: '/' }, { name: t('craftPage.title'), path: ROUTES.craftsmanship }]),
    [t],
  );
  useSeo({ title: t('craftPage.title'), description: t('meta.craftDescription'), path: ROUTES.craftsmanship, image: IMAGES.nagaBangle.id, schema });
  const stepText = (step) => (step.claim && !CLAIMS[step.claim] && step.textWithoutClaim ? l(step.textWithoutClaim) : l(step.text));

  return (
    <>
      <PageHeader title={t('craftPage.title')} lead={t('craftPage.lead')} image={IMAGES.nagaBangle} />

      {/* The five stages, as alternating editorial rows */}
      <section aria-labelledby="stages-title" className="section-b">
        <h2 id="stages-title" className="sr-only">
          {t('craft.title1')} {t('craft.title2')}
        </h2>
        <ol className="container-luxe space-y-20 md:space-y-32">
          {CRAFT_STEPS.map((step, i) => (
            <li key={step.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className={cn('relative aspect-[4/5] overflow-hidden bg-sand md:col-span-6 lg:col-span-5', i % 2 === 1 && 'md:order-2 md:col-start-7 lg:col-start-8')}>
                <Img image={step.image} sizes="(min-width: 768px) 42vw, 100vw" widths={[480, 720, 960, 1280]} ratio={1.25} />
              </div>
              <div className={cn('md:col-span-6 lg:col-span-5', i % 2 === 0 ? 'lg:col-start-8' : 'md:order-1 lg:col-start-2')}>
                <span className="t-numeral text-5xl text-antique" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="t-label mt-4 text-muted">{t('craft.stepOf', { n: i + 1, total: CRAFT_STEPS.length })}</p>
                <h3 className="t-heading mt-3 text-charcoal">{l(step.title)}</h3>
                <p className="t-lead mt-5 max-w-md text-muted">{stepText(step)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Purity */}
      <section aria-labelledby="purity-title" className="section-y bg-burgundy text-ivory">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="purity-title" className="t-heading">
              {CLAIMS.bisHallmark ? t('craftPage.hallmarkTitle') : t('craftPage.purityTitle')}
            </h2>
            {CLAIMS.bisHallmark && <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-ivory/75">{t('craftPage.hallmarkText')}</p>}
          </div>
          <div className="lg:col-span-7">
            {CLAIMS.bisHallmark && <h3 className="t-label text-champagne">{t('craftPage.purityTitle')}</h3>}
            <dl className="mt-4 divide-y divide-ivory/15 border-y border-ivory/15">
              {t('craftPage.purityRows').map((row) => (
                <div key={row.grade} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
                  <dt className="font-display text-2xl text-champagne">{row.grade}</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-ivory/80">{row.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Care */}
      <section aria-labelledby="care-title" className="section-y">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative hidden aspect-[4/5] overflow-hidden bg-sand lg:col-span-4 lg:block">
            <Img image={IMAGES.goldBeadNecklace} sizes="30vw" widths={[480, 720, 960]} ratio={1.25} />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 id="care-title" className="t-heading text-charcoal">
              {t('craftPage.careTitle')}
            </h2>
            <ul className="mt-10 space-y-6">
              {t('product.careItems').map((item) => (
                <li key={item} className="grid grid-cols-[1.5rem_1fr] gap-3 border-t border-line pt-6">
                  <span className="mt-2 block size-1.5 rotate-45 bg-antique" aria-hidden="true" />
                  <p className="text-[0.9375rem] leading-relaxed text-muted">{item}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link to={ROUTES.appointment} className="btn btn-primary">
                {t('product.visit')}
              </Link>
              <Link to={ROUTES.allJewellery} className="btn btn-outline">
                {t('notFound.browse')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
