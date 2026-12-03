import { useId } from 'react';
import { Link } from 'react-router';
import { BRAND } from '@/constants/business';
import { cn } from '@/utils/format';

/**
 * The brand mark: the crown over the "ak" monogram, from the client's artwork.
 * tone="light" uses the ivory monogram for dark grounds. The image is decorative:
 * the brand name is always given as text alongside it or as the link's label.
 */
export function BrandMark({ tone = 'dark', className, priority = false }) {
  return (
    <img
      src={tone === 'light' ? BRAND.logo.markLight : BRAND.logo.mark}
      width={BRAND.logo.width}
      height={BRAND.logo.height}
      alt=""
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      draggable={false}
      className={cn('w-auto select-none', className)}
    />
  );
}

/**
 * A temple-doorway arch crowned with a single stone. A decorative motif for empty
 * and error states, echoing the arched image frames used across the site.
 */
export function ArchMark({ className, strokeWidth = 1.4, metal }) {
  const id = useId().replace(/:/g, '');
  const paint = metal === 'gold' ? `url(#${id}-gold)` : 'currentColor';
  return (
    <svg viewBox="0 0 40 50" fill="none" className={className} aria-hidden="true">
      {metal === 'gold' && (
        <defs>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="40" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F6DC8A" />
            <stop offset="0.38" stopColor="#D6A63A" />
            <stop offset="0.62" stopColor="#F1D27A" />
            <stop offset="1" stopColor="#9C6F1A" />
          </linearGradient>
        </defs>
      )}
      <path d="M6 48V21a14 14 0 0 1 28 0v27" stroke={paint} strokeWidth={strokeWidth} />
      <path d="M12.5 48V22a7.5 7.5 0 0 1 15 0v26" stroke={paint} strokeWidth={strokeWidth * 0.65} opacity="0.7" />
      <path d="M20 1.5l2.7 3.6L20 8.7l-2.7-3.6z" fill={paint} />
    </svg>
  );
}

/** A gold hairline with a small cut diamond at its centre, set under the wordmark. */
export function DiamondRule({ className, diamondClassName = 'h-2.5' }) {
  return (
    <span aria-hidden="true" className={cn('flex items-center gap-1.5', className)}>
      <span className="h-px flex-1 bg-current opacity-80" />
      <svg viewBox="0 0 14 11" fill="none" className={cn('w-auto shrink-0', diamondClassName)}>
        <path
          d="M3.5 1h7L13 4 7 10 1 4z M1 4h12 M5.2 1 4.2 4 7 10 9.8 4 8.8 1 M4.2 4 7 1l2.8 3"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px flex-1 bg-current opacity-80" />
    </span>
  );
}

/*
 * Lockup proportions follow the brand's horizontal logo: the divider and the word are
 * centred on the "ak" letters, not on the crown. The crown takes the top third of the
 * mark, so the text side is pushed down by that much (shift).
 * The negative right margin cancels the trailing letter-spacing so the word sits
 * exactly centred over its rule.
 */
const SIZES = {
  sm: {
    gap: 'gap-3',
    mark: 'h-11',
    shift: 'pt-[14px]',
    divider: 'h-6',
    word: 'text-[0.875rem] tracking-[0.22em] -mr-[0.22em]',
    rule: 'mt-1',
    diamond: 'h-2',
  },
  // The header lockup grows on large screens, where it anchors the page.
  md: {
    gap: 'gap-2 sm:gap-3 lg:gap-4',
    mark: 'h-11 sm:h-12 lg:h-[4.5rem]',
    shift: 'pt-[14px] sm:pt-4 lg:pt-6',
    divider: 'hidden h-6 sm:block lg:h-9',
    word: 'text-[0.8125rem] tracking-[0.16em] -mr-[0.16em] sm:text-[0.9375rem] sm:tracking-[0.22em] sm:-mr-[0.22em] lg:text-[1.5rem] lg:tracking-[0.26em] lg:-mr-[0.26em]',
    rule: 'mt-1 lg:mt-1.5',
    diamond: 'h-2 lg:h-2.5',
  },
  lg: {
    gap: 'gap-5',
    mark: 'h-20',
    shift: 'pt-[26px]',
    divider: 'h-10',
    word: 'text-[1.625rem] tracking-[0.26em] -mr-[0.26em]',
    rule: 'mt-2',
    diamond: 'h-3',
  },
};

/**
 * Logo lockup used in the header and footer: crowned monogram | gold divider | JEWELLERY
 * over a gold diamond rule, as on the brand's horizontal logo.
 * Both versions of the mark are rendered and cross-fade when the tone changes, so the
 * header can switch from its transparent (hero) state to solid without a flash.
 */
export default function Logo({ className, tone = 'dark', size = 'md', asLink = true, showTagline = false, onClick }) {
  const s = SIZES[size] ?? SIZES.md;
  const light = tone === 'light';
  const lockup = (
    <span className={cn('inline-flex items-center', s.gap, light ? 'text-ivory' : 'text-maroon')}>
      <span className="relative inline-flex shrink-0">
        <BrandMark tone="dark" priority className={cn(s.mark, 'transition-opacity duration-500', light && 'opacity-0')} />
        <BrandMark tone="light" className={cn(s.mark, 'absolute inset-0 transition-opacity duration-500', !light && 'opacity-0')} />
      </span>
      <span className={cn('inline-flex items-center', s.gap, s.shift)}>
        <span aria-hidden="true" className={cn('w-px transition-colors duration-500', s.divider, light ? 'bg-champagne/80' : 'bg-gold/80')} />
        <span className="flex flex-col items-center">
          <span className={cn('font-display font-semibold uppercase leading-none transition-colors duration-500', s.word)}>
            {BRAND.wordmark}
          </span>
          <DiamondRule
            className={cn('w-[86%] transition-colors duration-500', s.rule, light ? 'text-champagne' : 'text-gold')}
            diamondClassName={s.diamond}
          />
        </span>
      </span>
    </span>
  );

  const content =
    showTagline && BRAND.tagline ? (
      <span className={cn('inline-flex flex-col items-start', className)}>
        {lockup}
        <span className={cn('mt-4 font-display text-base italic leading-snug', light ? 'text-ivory/75' : 'text-muted')}>{BRAND.tagline}</span>
      </span>
    ) : (
      <span className={cn('inline-flex', className)}>{lockup}</span>
    );

  if (!asLink) return content;
  return (
    <Link to="/" aria-label={`${BRAND.name}, home`} onClick={onClick} className="inline-flex rounded-sm">
      {content}
    </Link>
  );
}
