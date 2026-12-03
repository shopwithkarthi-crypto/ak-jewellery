import { useTranslation } from '@/i18n';
import { formatINR, formatWeight } from '@/utils/format';

/**
 * Explains how the price is built. No live gold rate is shown: rows describe
 * each component and the final figure is confirmed at enquiry.
 * When a backend supplies `breakdown` amounts, pass them in to show figures.
 */
export default function PriceBreakdown({ product, breakdown }) {
  const { t } = useTranslation();
  const purityLabel = t(`purity.${product.purity}`);
  const rows = [
    {
      label: t('product.breakdownMetal'),
      value: breakdown?.metal != null ? formatINR(breakdown.metal) : t('product.breakdownMetalValue', { weight: formatWeight(product.netWeight), purity: purityLabel }),
    },
    {
      label: t('product.breakdownMaking'),
      value:
        breakdown?.making != null
          ? formatINR(breakdown.making)
          : product.making === 'included'
            ? t('product.makingIncluded')
            : t('product.makingPercent', { value: product.making }),
    },
    product.stones && {
      label: t('product.breakdownStones'),
      value: breakdown?.stones != null ? formatINR(breakdown.stones) : t('product.breakdownStonesValue'),
    },
    { label: t('product.breakdownGst'), value: breakdown?.gst != null ? formatINR(breakdown.gst) : t('product.breakdownGstValue') },
  ].filter(Boolean);

  const total =
    breakdown?.total != null
      ? formatINR(breakdown.total)
      : product.price != null
        ? `${formatINR(product.price)} (${t('common.indicativePrice').toLowerCase()})`
        : t('product.breakdownTotalValue');

  return (
    <div>
      <p className="text-sm text-muted">{t('product.breakdownIntro')}</p>
      <table className="mt-4 w-full text-sm">
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="py-3 pr-4 text-left font-normal text-muted">
                {row.label}
              </th>
              <td className="py-3 text-right text-charcoal">{row.value}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-charcoal/30">
            <th scope="row" className="pt-4 text-left font-medium text-charcoal">
              {t('product.breakdownTotal')}
            </th>
            <td className="pt-4 text-right font-medium text-burgundy">{total}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
