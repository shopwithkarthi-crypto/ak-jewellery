import { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m } from 'motion/react';
import { X } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';
import { EASE } from '@/constants/theme';

const SIZES = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-4xl',
  xl: 'max-w-6xl',
};

/**
 * Accessible dialog: focus trap, Escape to close, scroll lock (pauses Lenis),
 * labelled by its title. Content scrolls natively inside the panel.
 */
export default function Modal({ open, onClose, title, hideTitle = false, size = 'md', children, className, bare = false }) {
  const panelRef = useRef(null);
  const titleId = useId();
  const { t } = useTranslation();
  useScrollLock(open);
  useFocusTrap(panelRef, open, { onEscape: onClose });

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
          <m.div
            className="absolute inset-0 bg-burgundy-ink/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            data-lenis-prevent
            className={cn(
              'relative max-h-[92svh] w-full overflow-y-auto overscroll-contain bg-ivory shadow-[0_30px_80px_-20px_rgb(35_5_10/0.45)] focus:outline-none',
              SIZES[size],
              className,
            )}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: EASE.luxe }}
          >
            <div className={cn('flex items-start justify-between gap-4', bare ? 'absolute right-0 top-0 z-10 p-3' : 'px-6 pt-6 sm:px-8 sm:pt-7')}>
              <h2 id={titleId} className={cn('t-title text-charcoal', (hideTitle || bare) && 'sr-only')}>
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2 -mt-1 grid size-10 shrink-0 place-items-center rounded-full text-charcoal transition-colors hover:bg-sand"
                aria-label={t('common.close')}
              >
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className={cn(!bare && 'px-6 pb-7 pt-4 sm:px-8 sm:pb-8')}>{children}</div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
