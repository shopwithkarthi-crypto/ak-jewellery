import { ArchMark } from './Logo';
import { cn } from '@/utils/format';

/** Empty and no-result states: say what happened and offer the next step. */
export default function EmptyState({ title, text, children, className }) {
  return (
    <div className={cn('flex flex-col items-center px-6 py-20 text-center', className)}>
      <ArchMark metal="gold" className="h-14 w-auto" strokeWidth={1.2} />
      <h2 className="t-title mt-6 text-charcoal">{title}</h2>
      {text && <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-muted">{text}</p>}
      {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
