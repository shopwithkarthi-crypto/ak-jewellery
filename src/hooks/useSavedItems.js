import { useCallback } from 'react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useEnquiryStore } from '@/store/useEnquiryStore';
import { useUIStore } from '@/store/useUIStore';
import { toast } from '@/store/useToastStore';
import { useTranslation } from '@/i18n';
import { ROUTES } from '@/constants/routes';

/** Toggle a product in the wishlist and confirm with a toast. */
export function useWishlistToggle() {
  const { t } = useTranslation();
  const toggle = useWishlistStore((s) => s.toggle);
  return useCallback(
    (product) => {
      const added = toggle(product.id);
      toast({
        message: t(added ? 'toast.wishlistAdded' : 'toast.wishlistRemoved'),
        action: added ? { label: t('toast.view'), to: ROUTES.wishlist } : undefined,
      });
      return added;
    },
    [toggle, t],
  );
}

/** Toggle a product in the enquiry list and confirm with a toast. */
export function useEnquiryToggle() {
  const { t } = useTranslation();
  const add = useEnquiryStore((s) => s.add);
  const remove = useEnquiryStore((s) => s.remove);
  const has = useEnquiryStore((s) => s.has);
  return useCallback(
    (product) => {
      if (has(product.id)) {
        remove(product.id);
        toast({ message: t('toast.enquiryRemoved') });
        return false;
      }
      add(product.id);
      toast({ message: t('toast.enquiryAdded'), action: { label: t('toast.view'), onClick: () => useUIStore.getState().setEnquiryOpen(true) } });
      return true;
    },
    [add, remove, has, t],
  );
}
