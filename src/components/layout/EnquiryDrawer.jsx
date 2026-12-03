import { Link } from 'react-router';
import { Trash2 } from 'lucide-react';
import Drawer from '@/components/ui/Drawer';
import Img from '@/components/ui/Img';
import { WhatsAppIcon } from '@/components/ui/Icons';
import PriceTag from '@/components/jewellery/PriceTag';
import { useUIStore } from '@/store/useUIStore';
import { useEnquiryStore } from '@/store/useEnquiryStore';
import { getProductsByIds } from '@/services/productService';
import { useTranslation } from '@/i18n';
import { ROUTES } from '@/constants/routes';
import { formatWeight, localize } from '@/utils/format';
import { whatsappUrl } from '@/utils/whatsapp';

/**
 * The enquiry list ("bag"). It collects pieces and sends them in one
 * WhatsApp message. Its item shape is ready for a checkout to replace the CTA.
 */
export default function EnquiryDrawer() {
  const open = useUIStore((s) => s.enquiryOpen);
  const setOpen = useUIStore((s) => s.setEnquiryOpen);
  const items = useEnquiryStore((s) => s.items);
  const remove = useEnquiryStore((s) => s.remove);
  const { t, l } = useTranslation();
  const products = getProductsByIds(items.map((i) => i.id));
  const close = () => setOpen(false);

  const message = t('whatsapp.msgList', {
    items: products.map((p) => t('whatsapp.msgListItem', { name: localize(p.name, 'en'), code: p.code })).join('\n'),
  });

  return (
    <Drawer
      open={open}
      onClose={close}
      title={`${t('enquiry.title')}${products.length ? ` (${products.length})` : ''}`}
      footer={
        products.length > 0 && (
          <div className="flex flex-col gap-2">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
              <WhatsAppIcon width={18} height={18} />
              {t('enquiry.send')}
            </a>
            <Link to={ROUTES.appointment} onClick={close} className="btn btn-outline w-full">
              {t('enquiry.book')}
            </Link>
          </div>
        )
      }
    >
      {products.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="t-subtitle text-charcoal">{t('enquiry.empty')}</p>
          <p className="mt-2 text-sm text-muted">{t('enquiry.emptyText')}</p>
          <Link to={ROUTES.allJewellery} onClick={close} className="btn btn-primary mt-8">
            {t('wishlist.browse')}
          </Link>
        </div>
      ) : (
        <>
          <p className="px-6 pt-5 text-sm leading-relaxed text-muted">{t('enquiry.intro')}</p>
          <ul className="divide-y divide-line px-6">
            {products.map((p) => (
              <li key={p.id} className="flex gap-4 py-5">
                <Link to={ROUTES.product(p.slug)} onClick={close} className="relative block aspect-[4/5] w-20 shrink-0 overflow-hidden bg-sand">
                  <Img image={p.images[0]} sizes="80px" widths={[200]} ratio={1.25} />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link to={ROUTES.product(p.slug)} onClick={close} className="link-line font-display text-lg leading-tight text-charcoal">
                    {l(p.name)}
                  </Link>
                  <p className="t-caption mt-1 text-muted">
                    {p.code}, {t(`purity.${p.purity}`)}, {formatWeight(p.grossWeight)}
                  </p>
                  <PriceTag product={p} className="mt-2" />
                </div>
                <button
                  type="button"
                  onClick={() => remove(p.id)}
                  className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-sand hover:text-charcoal"
                  aria-label={`${t('common.remove')}: ${l(p.name)}`}
                >
                  <Trash2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Drawer>
  );
}
