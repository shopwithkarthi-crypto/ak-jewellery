import { m } from 'motion/react';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useWishlistToggle } from '@/hooks/useSavedItems';
import { useTranslation } from '@/i18n';
import { localize, cn } from '@/utils/format';

/** Heart toggle. Announces state with aria-pressed and confirms with a toast. */
export default function WishlistButton({ product, className, variant = 'floating', showLabel = false }) {
  const saved = useWishlistStore((s) => s.ids.includes(product.id));
  const toggle = useWishlistToggle();
  const { t, lang } = useTranslation();
  const name = localize(product.name, lang);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(product);
      }}
      aria-pressed={saved}
      aria-label={showLabel ? undefined : `${saved ? t('common.removeFromWishlist') : t('common.addToWishlist')}: ${name}`}
      className={cn(
        'inline-flex items-center justify-center gap-2 transition-colors',
        variant === 'floating' && 'size-10 rounded-full bg-ivory/85 text-charcoal backdrop-blur-sm hover:bg-ivory',
        variant === 'outline' && 'btn btn-outline',
        className,
      )}
    >
      <m.span
        key={saved ? 'on' : 'off'}
        initial={{ scale: saved ? 0.6 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 18 }}
        className="inline-flex"
      >
        <Heart
          className={cn('size-[1.125rem]', saved ? 'fill-burgundy text-burgundy' : 'text-current')}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </m.span>
      {showLabel && <span>{saved ? t('common.removeFromWishlist') : t('common.addToWishlist')}</span>}
    </button>
  );
}
