import SectionHeading from '@/components/common/SectionHeading';
import ProductGrid from '@/components/jewellery/ProductGrid';
import { getBestsellers } from '@/services/productService';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { SHOW_SAMPLE_NOTICE } from '@/constants/business';

const BESTSELLERS = getBestsellers(8);

export default function BestsellersSection() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="bestsellers-title" className="section-y bg-ivory">
      <div className="container-luxe">
        <SectionHeading
          id="bestsellers-title"
          title={t('bestsellers.title')}
          intro={t('bestsellers.intro')}
          action={{ label: t('bestsellers.viewAll'), to: ROUTES.allJewellery }}
        />
        {/* Eight pieces on wide screens, six on phones to keep the page brisk. */}
        <ProductGrid products={BESTSELLERS} className="mt-14 lg:mt-16 max-lg:[&>*:nth-child(n+7)]:hidden" />
        <p className="t-caption mt-12 max-w-2xl text-muted">
          {t('catalog.priceNote')}
          {SHOW_SAMPLE_NOTICE && ` ${t('common.sampleDataNotice')}`}
        </p>
      </div>
    </section>
  );
}
