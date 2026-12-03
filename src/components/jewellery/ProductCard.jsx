import { Link } from 'react-router';
import { Eye } from 'lucide-react';
import Img from '@/components/ui/Img';
import WishlistButton from '@/components/common/WishlistButton';
import PriceTag from './PriceTag';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { useTranslation } from '@/i18n';
import { useUIStore } from '@/store/useUIStore';
import { getCategory } from '@/data/categories';
import { ROUTES } from '@/constants/routes';
import { formatWeight, localize, cn } from '@/utils/format';
import { whatsappUrl } from '@/utils/whatsapp';

const DEFAULT_SIZES = '(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 48vw';

/**
 * Product card: image (with an alternate view on hover), wishlist, category,
 * name, purity, weight, price, and two direct actions.
 */
const METAL_SWATCH = {
  'yellow-gold': 'bg-gold-metal',
  'rose-gold': 'bg-[linear-gradient(105deg,#9b5a3c,#e8b49a_40%,#c98a6b_70%,#f3cdb8)]',
  'white-gold': 'bg-silver-metal',
  silver: 'bg-silver-metal',
};

/** A small polished-metal dot so gold and silver read at a glance. */
function MetalSwatch({ metal }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-2.5 rounded-full ring-1 ring-black/10', METAL_SWATCH[metal] ?? METAL_SWATCH['yellow-gold'])}
    />
  );
}

export default function ProductCard({ product, sizes = DEFAULT_SIZES, priority = false, className }) {
  const { t, lang } = useTranslation();
  const openQuickView = useUIStore((s) => s.openQuickView);
  const name = localize(product.name, lang);
  const href = ROUTES.product(product.slug);
  const category = getCategory(product.categories[0]);
  const [primary, secondary] = product.images;
  const enquiry = t('whatsapp.msgProduct', { name: localize(product.name, 'en'), code: product.code });

  return (
    <article className={cn('group relative flex flex-col', className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Link to={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <Img
            image={primary}
            alt=""
            sizes={sizes}
            ratio={1.25}
            priority={priority}
            widths={[360, 540, 720, 960]}
            className="transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
          />
          {secondary && (
            <Img
              image={secondary}
              alt=""
              sizes={sizes}
              ratio={1.25}
              widths={[360, 540, 720, 960]}
              fade={false}
              className="opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </Link>

        {product.isNew && (
          <span className="bg-gold-metal absolute left-3 top-3 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.04em] text-burgundy-ink">{t('common.new')}</span>
        )}
        <WishlistButton product={product} className="absolute right-3 top-3" />

        {/* Quick view: revealed on hover or keyboard focus on pointer devices */}
        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          className="absolute inset-x-3 bottom-3 hidden translate-y-2 items-center justify-center gap-2 bg-ivory/95 py-2.5 text-[0.8125rem] font-medium text-charcoal opacity-0 backdrop-blur-sm transition-all duration-500 ease-[var(--ease-luxe)] hover:bg-ivory focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:flex"
          aria-label={`${t('common.quickView')}: ${name}`}
        >
          <Eye className="size-4" strokeWidth={1.5} aria-hidden="true" />
          {t('common.quickView')}
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        {category && <p className="t-caption text-muted">{localize(category.name, lang)}</p>}
        <h3 className="mt-1 font-display text-[1.25rem] font-medium leading-snug text-charcoal">
          <Link to={href} className="link-line">
            {name}
          </Link>
        </h3>
        <p className="t-caption mt-1.5 flex flex-wrap items-center gap-x-3 text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MetalSwatch metal={product.metal} />
            {t(`purity.${product.purity}`)}
          </span>
          {product.grossWeight && <span>{formatWeight(product.grossWeight)}</span>}
        </p>
        <PriceTag product={product} className="mt-2.5" />
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 text-[0.8125rem]">
          <Link to={href} className="link-line-static font-medium text-charcoal">
            {t('common.viewDetails')}
          </Link>
          <a
            href={whatsappUrl(enquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-burgundy"
            aria-label={`${t('common.quickEnquiry')}: ${name}`}
          >
            <WhatsAppIcon width={15} height={15} />
            {t('common.quickEnquiry')}
          </a>
        </div>
      </div>
    </article>
  );
}
