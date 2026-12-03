import { useTranslation } from '@/i18n';
import { formatINR, cn } from '@/utils/format';

/**
 * Price display. Gold pieces priced on the day's rate show "Enquire for price";
 * others show an indicative price that is always labelled as such.
 */
export default function PriceTag({ product, size = 'sm', className }) {
  const { t } = useTranslation();
  if (product.price == null) {
    return <p className={cn(size === 'lg' ? 't-title text-charcoal' : 'text-sm font-medium text-burgundy', className)}>{t('common.enquireForPrice')}</p>;
  }
  return (
    <p className={cn('flex flex-wrap items-baseline gap-x-2', className)}>
      <span className={size === 'lg' ? 't-title text-charcoal' : 'text-sm font-medium text-charcoal'}>{formatINR(product.price)}</span>
      <span className="t-caption text-muted">{t('common.indicativePrice')}</span>
    </p>
  );
}
