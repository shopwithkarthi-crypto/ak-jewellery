import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { useTranslation } from '@/i18n';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/format';

/**
 * Category card with the signature arch. `shape` sets the frame proportion so
 * the grid can stay asymmetrical without cropping jewellery awkwardly.
 */
export default function CategoryCard({ category, shape = 'tall', sizes = '(min-width: 1024px) 25vw, 50vw', className }) {
  const { t, l } = useTranslation();
  return (
    <Link to={ROUTES.category(category.slug)} className={cn('group block', className)}>
      <div className={cn('arch relative bg-sand', shape === 'tall' ? 'aspect-[3/4]' : shape === 'wide' ? 'aspect-[5/4]' : 'aspect-[4/5]')}>
        <Img
          image={category.image}
          sizes={sizes}
          className="transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      </div>
      <div className="pt-5">
        <h3 className="t-title text-charcoal">{l(category.name)}</h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{l(category.description)}</p>
        <span className="link-line mt-3 inline-block text-[0.8125rem] font-medium text-burgundy">{t('categories.explore')}</span>
      </div>
    </Link>
  );
}
