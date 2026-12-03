import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { useLocation } from 'react-router';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { useUIStore } from '@/store/useUIStore';
import { useTranslation } from '@/i18n';
import { whatsappUrl } from '@/utils/whatsapp';
import { localize, cn } from '@/utils/format';
import { EASE } from '@/constants/theme';

/**
 * Floating WhatsApp entry point. Opens a short menu of pre-written messages;
 * on a product page the first option is a product-specific enquiry.
 */
export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const product = useUIStore((s) => s.activeProduct);
  const { t, lang } = useTranslation();
  const rootRef = useRef(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const options = [
    product && {
      key: 'product',
      label: t('whatsapp.product', { name: localize(product.name, lang) }),
      message: t('whatsapp.msgProduct', { name: localize(product.name, 'en'), code: product.code }),
    },
    { key: 'general', label: t('whatsapp.general'), message: t('whatsapp.msgGeneral') },
    { key: 'bridal', label: t('whatsapp.bridal'), message: t('whatsapp.msgBridal') },
    { key: 'visit', label: t('whatsapp.visit'), message: t('whatsapp.msgVisit') },
  ].filter(Boolean);

  return (
    <div ref={rootRef} className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <m.div
            id="whatsapp-menu"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3, ease: EASE.luxe }}
            className="w-72 origin-bottom-right bg-ivory p-2 shadow-[0_20px_60px_-15px_rgb(35_5_10/0.4)]"
          >
            <p className="px-3 pb-2 pt-2 t-label text-muted">{t('whatsapp.menuTitle')}</p>
            <ul>
              {options.map((o) => (
                <li key={o.key}>
                  <a
                    href={whatsappUrl(o.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block px-3 py-2.5 text-sm text-charcoal transition-colors hover:bg-sand',
                      o.key === 'product' && 'font-medium text-burgundy',
                    )}
                  >
                    {o.label}
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="whatsapp-menu"
        aria-label={t('whatsapp.button')}
        className="grid size-14 place-items-center rounded-full bg-[#1f5c43] text-white shadow-[0_12px_30px_-8px_rgb(31_92_67/0.6)] transition-transform duration-300 hover:scale-105"
      >
        <WhatsAppIcon width={26} height={26} />
      </button>
    </div>
  );
}
