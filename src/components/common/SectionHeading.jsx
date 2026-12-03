import { Link } from 'react-router';
import { cn } from '@/utils/format';
import { useTranslation } from '@/i18n';

/** Marks a storytelling chapter. Chapters are a real sequence, so they are numbered. */
export function ChapterMark({ n, label, tone = 'dark', className }) {
  const { t } = useTranslation();
  return (
    <p className={cn('flex items-baseline gap-3', className)}>
      <span className={cn('t-numeral text-[1.75rem] leading-none', tone === 'light' ? 'text-champagne' : 'text-antique')} aria-hidden="true">
        {String(n).padStart(2, '0')}
      </span>
      <span className="sr-only">{t('common.chapter', { n })}: </span>
      <span className={cn('t-label', tone === 'light' ? 'text-ivory/75' : 'text-muted')}>{label}</span>
    </p>
  );
}

/**
 * Editorial section heading: title on the left, intro and an optional link
 * on the right on wide screens; stacked on mobile.
 */
export default function SectionHeading({ title, intro, action, tone = 'dark', size = 'heading', as: Tag = 'h2', className, id, align = 'split' }) {
  const light = tone === 'light';
  return (
    <div
      className={cn(
        align === 'split' ? 'grid gap-6 md:grid-cols-12 md:items-end' : 'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <Tag id={id} className={cn(size === 'display' ? 't-display' : 't-heading', light ? 'text-ivory' : 'text-charcoal', align === 'split' && 'md:col-span-7')}>
        {title}
      </Tag>
      {(intro || action) && (
        <div className={cn(align === 'split' && 'md:col-span-5 md:pb-2', align !== 'split' && 'mt-5')}>
          {intro && <p className={cn('max-w-md text-[0.9375rem] leading-relaxed', light ? 'text-ivory/75' : 'text-muted', align === 'center' && 'mx-auto')}>{intro}</p>}
          {action && (
            <Link
              to={action.to}
              className={cn('link-line-static mt-4 inline-block text-sm font-medium', light ? 'text-champagne' : 'text-burgundy')}
            >
              {action.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
