import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router';
import { CalendarDays, Check, PhoneCall, Plus } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/Icons';
import WishlistButton from '@/components/common/WishlistButton';
import Modal from '@/components/ui/Modal';
import { Skeleton } from '@/components/ui/Skeleton';

/* Form libraries load only when someone asks for a callback. */
const CallbackForm = lazy(() => import('./CallbackForm'));
import { useEnquiryStore } from '@/store/useEnquiryStore';
import { useEnquiryToggle } from '@/hooks/useSavedItems';
import { useTranslation } from '@/i18n';
import { ROUTES } from '@/constants/routes';
import { whatsappUrl } from '@/utils/whatsapp';
import { localize, cn } from '@/utils/format';

/**
 * Enquiry-first purchase actions. When checkout is added, the primary action
 * can switch to "Add to bag" without changing the surrounding layout.
 */
export default function EnquiryActions({ product, compact = false }) {
  const { t, lang } = useTranslation();
  const inList = useEnquiryStore((s) => s.items.some((i) => i.id === product.id));
  const toggleEnquiry = useEnquiryToggle();
  const [callbackOpen, setCallbackOpen] = useState(false);
  const message = t('whatsapp.msgProduct', { name: localize(product.name, 'en'), code: product.code });

  return (
    <div className="flex flex-col gap-3">
      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
        <WhatsAppIcon width={18} height={18} />
        {t('product.whatsapp')}
      </a>
      <div className="grid grid-cols-[1fr_auto] gap-3">
        <button type="button" onClick={() => toggleEnquiry(product)} aria-pressed={inList} className={cn('btn w-full', inList ? 'btn-outline border-burgundy text-burgundy' : 'btn-primary')}>
          {inList ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
          {inList ? t('common.inEnquiry') : t('common.addToEnquiry')}
        </button>
        <WishlistButton product={product} variant="outline" className="w-12 !px-0" />
      </div>
      {!compact && (
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <button type="button" onClick={() => setCallbackOpen(true)} className="inline-flex items-center gap-2 text-charcoal hover:text-burgundy">
            <PhoneCall className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="link-line-static">{t('product.callback')}</span>
          </button>
          <Link to={`${ROUTES.appointment}?product=${product.code}`} className="inline-flex items-center gap-2 text-charcoal hover:text-burgundy">
            <CalendarDays className="size-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="link-line-static">{t('product.visit')}</span>
          </Link>
        </div>
      )}
      <Modal open={callbackOpen} onClose={() => setCallbackOpen(false)} title={t('product.callback')} size="sm">
        <p className="mb-6 text-sm text-muted">
          {localize(product.name, lang)}, {product.code}
        </p>
        <Suspense fallback={<Skeleton className="h-72 w-full" />}>
          <CallbackForm product={product} onDone={() => setCallbackOpen(false)} />
        </Suspense>
      </Modal>
    </div>
  );
}
