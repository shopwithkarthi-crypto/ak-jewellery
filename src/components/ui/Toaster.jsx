import { AnimatePresence, m } from 'motion/react';
import { Link } from 'react-router';
import { Check, CircleAlert, X } from 'lucide-react';
import { useToastStore } from '@/store/useToastStore';
import { useTranslation } from '@/i18n';
import { EASE } from '@/constants/theme';

/**
 * Polite live region for toast notifications. Centred above the floating
 * WhatsApp button so the two never overlap.
 * A toast action is either a link ({ label, to }) or a callback ({ label, onClick }).
 */
export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);
  const { t } = useTranslation();

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-8"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <m.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease: EASE.luxe }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 bg-charcoal px-4 py-3 text-sm text-ivory shadow-xl"
            role={toast.tone === 'error' ? 'alert' : 'status'}
          >
            {toast.tone === 'error' ? (
              <CircleAlert className="size-4 shrink-0 text-[#f0a49c]" aria-hidden="true" />
            ) : (
              <Check className="size-4 shrink-0 text-champagne" aria-hidden="true" />
            )}
            <p className="flex-1 leading-snug">{toast.message}</p>
            {toast.action?.to && (
              <Link to={toast.action.to} onClick={() => dismiss(toast.id)} className="link-line-static shrink-0 font-medium text-champagne">
                {toast.action.label}
              </Link>
            )}
            {toast.action?.onClick && (
              <button
                type="button"
                onClick={() => {
                  toast.action.onClick();
                  dismiss(toast.id);
                }}
                className="link-line-static shrink-0 font-medium text-champagne"
              >
                {toast.action.label}
              </button>
            )}
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              className="-mr-1 grid size-7 shrink-0 place-items-center rounded-full text-ivory/70 hover:text-ivory"
              aria-label={t('toast.dismiss')}
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
