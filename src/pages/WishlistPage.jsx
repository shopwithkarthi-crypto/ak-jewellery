import { Link } from 'react-router';
import PageHeader from '@/components/common/PageHeader';
import EmptyState from '@/components/common/EmptyState';
import ProductGrid from '@/components/jewellery/ProductGrid';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { useSeo } from '@/hooks/useSeo';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useEnquiryStore } from '@/store/useEnquiryStore';
import { useUIStore } from '@/store/useUIStore';
import { toast } from '@/store/useToastStore';
import { getProductsByIds } from '@/services/productService';
import { ROUTES } from '@/constants/routes';
import { localize } from '@/utils/format';
import { whatsappUrl } from '@/utils/whatsapp';
import { useTranslation } from '@/i18n';

export default function WishlistPage() {
  const { t } = useTranslation();
  const ids = useWishlistStore((s) => s.ids);
  const clear = useWishlistStore((s) => s.clear);
  const addMany = useEnquiryStore((s) => s.addMany);
  const products = getProductsByIds(ids);

  useSeo({ title: t('wishlist.title'), description: t('meta.wishlistDescription'), path: ROUTES.wishlist, noindex: true });

  const message = t('whatsapp.msgList', {
    items: products.map((p) => t('whatsapp.msgListItem', { name: localize(p.name, 'en'), code: p.code })).join('\n'),
  });

  const addAllToEnquiry = () => {
    addMany(products.map((p) => p.id));
    toast({ message: t('toast.enquiryAdded'), action: { label: t('toast.view'), onClick: () => useUIStore.getState().setEnquiryOpen(true) } });
  };

  return (
    <>
      <PageHeader title={t('wishlist.title')} lead={products.length ? t('wishlist.count', { count: products.length }) : t('wishlist.intro')}>
        {products.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon width={16} height={16} />
              {t('wishlist.share')}
            </a>
            <button type="button" onClick={addAllToEnquiry} className="btn btn-outline">
              {t('wishlist.addAll')}
            </button>
            <button type="button" onClick={clear} className="link-line-static self-center px-2 text-sm font-medium text-muted hover:text-burgundy">
              {t('common.clearAll')}
            </button>
          </div>
        )}
      </PageHeader>

      <div className="container-luxe pb-24 md:pb-32">
        {products.length === 0 ? (
          <EmptyState title={t('wishlist.emptyTitle')} text={t('wishlist.emptyText')} className="border border-line bg-surface">
            <Link to={ROUTES.allJewellery} className="btn btn-primary">
              {t('wishlist.browse')}
            </Link>
            <Link to={ROUTES.newArrivals} className="btn btn-outline">
              {t('nav.newArrivals')}
            </Link>
          </EmptyState>
        ) : (
          <>
            <ProductGrid products={products} />
            <p className="t-caption mt-12 text-muted">{t('wishlist.intro')}</p>
          </>
        )}
      </div>
    </>
  );
}
