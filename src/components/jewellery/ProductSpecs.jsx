import { useTranslation } from '@/i18n';
import { CLAIMS } from '@/constants/business';
import { formatWeight } from '@/utils/format';

/** Specification list for a product. */
export default function ProductSpecs({ product, compact = false }) {
  const { t, l } = useTranslation();
  const isGold = product.metal !== 'silver';
  const rows = [
    { label: t('product.code'), value: product.code },
    { label: t('product.metal'), value: t(`metal.${product.metal}`) },
    { label: t('product.purity'), value: t(`purity.${product.purity}`) },
    { label: t('product.grossWeight'), value: formatWeight(product.grossWeight) },
    { label: t('product.netWeight'), value: formatWeight(product.netWeight) },
    !compact && { label: t('product.stones'), value: product.stones ? l(product.stones) : t('product.noStones') },
    !compact && {
      label: t('product.makingCharges'),
      value: product.making === 'included' ? t('product.makingIncluded') : t('product.makingPercent', { value: product.making }),
    },
    !compact && isGold && CLAIMS.bisHallmark && { label: t('product.hallmark'), value: t('product.hallmarkValue') },
  ].filter(Boolean);

  return (
    <dl className="divide-y divide-line border-y border-line text-sm">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[minmax(7rem,40%)_1fr] gap-4 py-3">
          <dt className="text-muted">{row.label}</dt>
          <dd className="text-charcoal">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
