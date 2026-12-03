import { Link } from 'react-router';
import { cn } from '@/utils/format';

/** items: [{ label, to? }]; the last item is the current page. */
export default function Breadcrumbs({ items, className, tone = 'dark' }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('t-caption', className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {item.to && !last ? (
                <Link to={item.to} className={cn('link-line', tone === 'light' ? 'text-ivory/80 hover:text-ivory' : 'text-muted hover:text-charcoal')}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={tone === 'light' ? 'text-ivory' : 'text-charcoal'}>
                  {item.label}
                </span>
              )}
              {!last && (
                <span aria-hidden="true" className={tone === 'light' ? 'text-ivory/50' : 'text-line'}>
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
