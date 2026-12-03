import { useId, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Plus } from 'lucide-react';
import { cn } from '@/utils/format';
import { EASE } from '@/constants/theme';

/** Disclosure section with an animated height. */
export function AccordionItem({ title, children, defaultOpen = false, className }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={cn('border-b border-line', className)}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 py-5 text-left font-sans text-[0.9375rem] font-medium text-charcoal"
        >
          {title}
          <Plus
            className={cn('size-4 shrink-0 text-muted transition-transform duration-500 ease-[var(--ease-luxe)]', open && 'rotate-45')}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE.luxe }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-[0.9375rem] leading-relaxed text-muted">{children}</div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
