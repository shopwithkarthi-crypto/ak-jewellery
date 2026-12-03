import SectionHeading from '@/components/common/SectionHeading';
import CategoryCard from '@/components/jewellery/CategoryCard';
import { getCategory } from '@/data/categories';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

/**
 * Eight categories in four staggered columns: an editorial rhythm that
 * keeps every photograph at a jewellery-friendly portrait ratio.
 */
const COLUMNS = [
  [
    ['gold', 'tall'],
    ['temple', 'portrait'],
  ],
  [
    ['diamond', 'portrait'],
    ['antique', 'tall'],
  ],
  [
    ['silver', 'tall'],
    ['daily-wear', 'portrait'],
  ],
  [
    ['bridal', 'portrait'],
    ['mens', 'tall'],
  ],
];

export default function CategoriesSection() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="categories-title" className="section-b bg-ivory">
      <div className="container-luxe">
        <SectionHeading
          id="categories-title"
          title={t('categories.title')}
          intro={t('categories.intro')}
          action={{ label: t('nav.allJewellery'), to: ROUTES.allJewellery }}
        />
        <div className="mt-14 grid grid-cols-2 gap-x-4 sm:gap-x-6 lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
          {COLUMNS.map((column, i) => (
            <div key={i} className={cn('flex flex-col gap-12 lg:gap-16', i % 2 === 1 && 'mt-16 lg:mt-28')}>
              {column.map(([slug, shape]) => {
                const category = getCategory(slug);
                return category ? <CategoryCard key={slug} category={category} shape={shape} sizes="(min-width: 1024px) 22vw, 46vw" /> : null;
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
