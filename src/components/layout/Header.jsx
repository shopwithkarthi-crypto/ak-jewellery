import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { m } from 'motion/react';
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import Logo from '@/components/common/Logo';
import LanguageToggle from '@/components/common/LanguageToggle';
import { MAIN_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { useScrolled } from '@/hooks/useScrolled';
import { useUIStore } from '@/store/useUIStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useEnquiryStore } from '@/store/useEnquiryStore';
import { cn } from '@/utils/format';
import { EASE } from '@/constants/theme';

/** Hides the header while scrolling down and reveals it on scroll up. */
function useHideOnScroll(disabled) {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last.current;
      if (y < 160) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      last.current = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return hidden && !disabled;
}

function IconButton({ label, onClick, children, badge, to, className }) {
  const content = (
    <>
      {children}
      {badge > 0 && (
        <span className="bg-gold-metal absolute right-0 top-0 grid min-w-[1.125rem] place-items-center rounded-full px-1 text-[0.6875rem] font-semibold leading-[1.125rem] text-burgundy-ink">
          {badge}
        </span>
      )}
    </>
  );
  const classes = cn('relative grid size-10 place-items-center rounded-full transition-colors hover:text-gold-ink', className);
  if (to) {
    return (
      <Link to={to} aria-label={label} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" aria-label={label} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export default function Header() {
  const { t, lang } = useTranslation();
  const { pathname } = useLocation();
  const scrolled = useScrolled(12);
  const menuOpen = useUIStore((s) => s.menuOpen);
  const searchOpen = useUIStore((s) => s.searchOpen);
  const setMenuOpen = useUIStore((s) => s.setMenuOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  const setEnquiryOpen = useUIStore((s) => s.setEnquiryOpen);
  const wishCount = useWishlistStore((s) => s.ids.length);
  const enquiryCount = useEnquiryStore((s) => s.items.length);
  const hidden = useHideOnScroll(menuOpen || searchOpen);

  const isHome = pathname === '/';
  const overlay = isHome && !scrolled;
  const iconClass = 'size-5';

  return (
    <m.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE.luxe }}
      className={cn(
        'sticky top-0 z-50 transition-[background-color,color,box-shadow] duration-500',
        overlay ? 'bg-transparent text-ivory' : 'bg-ivory/95 text-charcoal shadow-[0_10px_30px_-24px_rgb(35_5_10/0.5)] backdrop-blur-md',
      )}
    >
      {/* A polished gold rule once the header sits on the page */}
      <span aria-hidden="true" className={cn('rule-gold absolute inset-x-0 bottom-0 transition-opacity duration-500', overlay ? 'opacity-0' : 'opacity-80')} />

      {/* Phones and tablets: menu, logo, icons. Large screens: utilities, centred logo, saved items. */}
      <div className="container-luxe grid h-[4.25rem] grid-cols-[auto_1fr_auto] items-center gap-x-2 lg:h-[5.25rem] lg:grid-cols-[1fr_auto_1fr] lg:gap-x-6">
        <div className="flex items-center gap-1">
          <IconButton label={t('common.openMenu')} onClick={() => setMenuOpen(true)} className="-ml-2 lg:hidden">
            <Menu className={iconClass} strokeWidth={1.5} aria-hidden="true" />
          </IconButton>
          <IconButton label={t('search.title')} onClick={() => setSearchOpen(true)} className="hidden lg:-ml-2 lg:grid">
            <Search className={iconClass} strokeWidth={1.5} aria-hidden="true" />
          </IconButton>
          <span className="hidden lg:inline-flex">
            <LanguageToggle />
          </span>
        </div>

        <div className="justify-self-start lg:justify-self-center">
          <Logo tone={overlay ? 'light' : 'dark'} size="md" />
        </div>

        <div className="flex items-center justify-end gap-0.5">
          <IconButton label={t('search.title')} onClick={() => setSearchOpen(true)} className="lg:hidden">
            <Search className={iconClass} strokeWidth={1.5} aria-hidden="true" />
          </IconButton>
          <span className="inline-flex lg:hidden">
            <LanguageToggle compact showIcon={false} className="w-10 justify-center" />
          </span>
          <IconButton label={`${t('nav.wishlist')} (${wishCount})`} to={ROUTES.wishlist} badge={wishCount} className="hidden sm:grid">
            <Heart className={iconClass} strokeWidth={1.5} aria-hidden="true" />
          </IconButton>
          <IconButton label={t('enquiry.open', { count: enquiryCount })} onClick={() => setEnquiryOpen(true)} badge={enquiryCount} className="-mr-2 lg:mr-0">
            <ShoppingBag className={iconClass} strokeWidth={1.5} aria-hidden="true" />
          </IconButton>
          <Link to={ROUTES.appointment} className="btn btn-gold btn-sm ml-3 hidden lg:inline-flex">
            {t('nav.bookVisit')}
          </Link>
        </div>
      </div>

      {/* Second row: primary navigation (desktop) */}
      <nav aria-label={t('nav.mainLabel')} className="hidden lg:block">
        <ul
          className={cn(
            'container-luxe flex h-12 items-center justify-center pb-1.5',
            lang === 'ta' ? 'gap-x-5 text-[0.875rem] xl:gap-x-8' : 'gap-x-7 text-[0.9375rem] xl:gap-x-11',
          )}
        >
          {MAIN_NAV.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative inline-block py-2 font-medium tracking-[0.03em] transition-colors',
                    overlay ? 'hover:text-gold-light' : 'hover:text-gold-ink',
                    'after:bg-gold-metal after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:transition-transform after:duration-500 hover:after:scale-x-100',
                    isActive && 'after:scale-x-100',
                  )
                }
              >
                {t(item.key)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </m.header>
  );
}
