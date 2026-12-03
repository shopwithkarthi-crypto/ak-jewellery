import { useMemo } from 'react';
import { Link } from 'react-router';
import PageHeader from '@/components/common/PageHeader';
import Img from '@/components/ui/Img';
import { useSeo } from '@/hooks/useSeo';
import { HERITAGE_PILLARS } from '@/data/story';
import { IMAGES } from '@/data/images';
import { ROUTES } from '@/constants/routes';
import { breadcrumbSchema, organizationSchema } from '@/utils/seo';
import { useTranslation } from '@/i18n';

export default function AboutPage() {
  const { t, l } = useTranslation();
  const schema = useMemo(
    () => [organizationSchema(), breadcrumbSchema([{ name: t('common.home'), path: '/' }, { name: t('about.title'), path: ROUTES.about }])],
    [t],
  );
  useSeo({ title: t('about.title'), description: t('meta.aboutDescription'), path: ROUTES.about, image: IMAGES.templeTower.id, schema });

  return (
    <>
      <PageHeader title={t('about.title')} lead={t('about.lead')} image={IMAGES.templeTower} />

      {/* Story */}
      <section aria-labelledby="story-title" className="section-b">
        <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Img image={IMAGES.templePillars} sizes="(min-width: 1024px) 38vw, 100vw" widths={[480, 720, 960, 1280]} ratio={1.25} />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <h2 id="story-title" className="t-heading text-charcoal">
              {t('about.storyTitle')}
            </h2>
            <div className="mt-8 space-y-5">
              {t('about.story').map((paragraph, i) => (
                <p key={i} className={i === 0 ? 't-lead text-charcoal' : 'text-[1rem] leading-relaxed text-muted'}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Heritage */}
      <section aria-labelledby="heritage-title" className="section-y bg-sand">
        <div className="container-luxe">
          <h2 id="heritage-title" className="t-display max-w-3xl text-charcoal">
            <span className="block">{t('heritage.title1')}</span>
            <span className="block">{t('heritage.title2')}</span>
          </h2>
          <p className="t-lead mt-6 max-w-2xl text-muted">{t('heritage.intro')}</p>

          <div className="mt-14 grid gap-4 sm:grid-cols-3 lg:mt-20">
            {[IMAGES.gopuram, IMAGES.dancers, IMAGES.templeTank].map((image, i) => (
              <div key={image.id} className={i === 1 ? 'arch relative aspect-[3/4] bg-champagne-soft sm:mt-12' : 'relative aspect-[3/4] overflow-hidden bg-champagne-soft'}>
                <Img image={image} sizes="(min-width: 640px) 31vw, 100vw" widths={[480, 720, 960]} ratio={4 / 3} />
              </div>
            ))}
          </div>

          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {HERITAGE_PILLARS.map((pillar) => (
              <li key={pillar.id} className="border-t border-charcoal/20 pt-6">
                <h3 className="t-title text-charcoal">{l(pillar.title)}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{l(pillar.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="section-y bg-burgundy-deep text-ivory">
        <div className="container-luxe">
          <h2 id="values-title" className="t-heading">
            {t('about.valuesTitle')}
          </h2>
          <ul className="mt-14 grid gap-px overflow-hidden bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {t('about.values').map((value) => (
              <li key={value.title} className="bg-burgundy-deep p-7 lg:p-8">
                <h3 className="font-display text-3xl text-champagne">{value.title}</h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ivory/75">{value.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link to={ROUTES.craftsmanship} className="btn btn-light">
              {t('about.craftCta')}
            </Link>
            <Link to={ROUTES.contact} className="btn btn-outline-light">
              {t('about.visitCta')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
