import { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m } from 'motion/react';
import { X } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';
import { EASE } from '@/constants/theme';

/** Side panel used for the mobile menu, filters and the enquiry list. */
export default function Drawer({ open, onClose, title, side = 'right', children, footer, className, headerExtra }) {
  const panelRef = useRef(null);
  const titleId = useId();
  const { t } = useTranslation();
  useScrollLock(open);
  useFocusTrap(panelRef, open, { onEscape: onClose });

  const offset = side === 'right' ? '100%' : '-100%';

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <m.div
            className="absolute inset-0 bg-burgundy-ink/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <m.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            className={cn(
              'absolute top-0 flex h-full w-[min(26rem,92vw)] flex-col bg-ivory shadow-2xl focus:outline-none',
              side === 'right' ? 'right-0' : 'left-0',
              className,
            )}
            initial={{ x: offset }}
            animate={{ x: 0 }}
            exit={{ x: offset }}
            transition={{ duration: 0.5, ease: EASE.luxe }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
              <h2 id={titleId} className="t-subtitle text-charcoal">
                {title}
              </h2>
              <div className="flex items-center gap-2">
                {headerExtra}
                <button
                  type="button"
                  onClick={onClose}
                  className="-mr-2 grid size-10 place-items-center rounded-full transition-colors hover:bg-sand"
                  aria-label={t('common.close')}
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain" data-lenis-prevent>
              {children}
            </div>
            {footer && <div className="border-t border-line px-6 py-4">{footer}</div>}
          </m.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
