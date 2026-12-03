import { NavLink, Link } from 'react-router';
import { Heart, Phone } from 'lucide-react';
import Drawer from '@/components/ui/Drawer';
import LanguageToggle from '@/components/common/LanguageToggle';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { MAIN_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { BUSINESS } from '@/constants/business';
import { useUIStore } from '@/store/useUIStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useTranslation } from '@/i18n';
import { whatsappUrl } from '@/utils/whatsapp';
import { cn } from '@/utils/format';

const SECONDARY = [
  { key: 'nav.allJewellery', to: ROUTES.allJewellery },
  { key: 'nav.temple', to: ROUTES.category('temple') },
  { key: 'nav.craftsmanship', to: ROUTES.craftsmanship },
  { key: 'nav.appointment', to: ROUTES.appointment },
];

export default function MobileMenu() {
  const open = useUIStore((s) => s.menuOpen);
  const setOpen = useUIStore((s) => s.setMenuOpen);
  const wishCount = useWishlistStore((s) => s.ids.length);
  const { t } = useTranslation();
  const close = () => setOpen(false);

  return (
    <Drawer
      open={open}
      onClose={close}
      side="left"
      title={t('common.menu')}
      headerExtra={<LanguageToggle />}
      footer={
        <div className="flex flex-col gap-3 text-sm">
          <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-3 text-charcoal">
            <Phone className="size-4" strokeWidth={1.5} aria-hidden="true" />
            {BUSINESS.phone}
          </a>
          <a href={whatsappUrl(t('whatsapp.msgGeneral'))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-charcoal">
            <WhatsAppIcon width={16} height={16} />
            {t('footer.whatsappCta')}
          </a>
        </div>
      }
    >
      <nav aria-label={t('nav.mainLabel')} className="px-6 py-6">
        <ul className="space-y-1">
          {MAIN_NAV.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.to}
                end={item.end}
                onClick={close}
                className={({ isActive }) => cn('t-title block py-1.5 transition-colors', isActive ? 'text-burgundy' : 'text-charcoal hover:text-burgundy')}
              >
                {t(item.key)}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="hairline my-6" />
        <ul className="space-y-3 text-[0.9375rem]">
          {SECONDARY.map((item) => (
            <li key={item.key}>
              <Link to={item.to} onClick={close} className="text-muted transition-colors hover:text-charcoal">
                {t(item.key)}
              </Link>
            </li>
          ))}
          <li>
            <Link to={ROUTES.wishlist} onClick={close} className="inline-flex items-center gap-2 text-muted transition-colors hover:text-charcoal">
              <Heart className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {t('nav.wishlist')} {wishCount > 0 && `(${wishCount})`}
            </Link>
          </li>
        </ul>
      </nav>
    </Drawer>
  );
}
