import { Link } from 'react-router';
import Img from '@/components/ui/Img';
import { useTranslation } from '@/i18n';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/format';

/** Editorial collection card: large image, family, name, short description. */
export default function CollectionCard({ collection, sizes = '(min-width: 1024px) 33vw, 90vw', className, aspect = 'aspect-[4/5]' }) {
  const { t, l } = useTranslation();
  return (
    <Link to={ROUTES.collection(collection.slug)} className={cn('group block', className)}>
      <div className={cn('relative overflow-hidden bg-sand', aspect)}>
        <Img image={collection.image} sizes={sizes} className="transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-[1.04]" />
      </div>
      <p className="t-caption mt-5 text-gold-ink">{l(collection.family)}</p>
      <h3 className="t-title mt-1 text-charcoal">{l(collection.name)}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{l(collection.description)}</p>
      <span className="link-line mt-3 inline-block text-[0.8125rem] font-medium text-burgundy">{t('collectionsChapter.explore')}</span>
    </Link>
  );
}
