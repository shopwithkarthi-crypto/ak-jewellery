import { Suspense, useEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Footer from './Footer';
import MobileMenu from './MobileMenu';
import SearchOverlay from './SearchOverlay';
import EnquiryDrawer from './EnquiryDrawer';
import SmoothScroll from '@/components/common/SmoothScroll';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import QuickViewModal from '@/components/jewellery/QuickViewModal';
import Toaster from '@/components/ui/Toaster';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { useUIStore } from '@/store/useUIStore';
import { LANGUAGES, useTranslation } from '@/i18n';

/** Keeps <html lang> in step with the chosen language (fonts, hyphenation, screen readers). */
function useDocumentLanguage(lang) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = LANGUAGES.find((l) => l.code === lang)?.htmlLang || 'en-IN';
  }, [lang]);
}

/** On client-side navigation: close overlays and move focus to the new page. */
function useRouteChange(pathname, mainRef) {
  const first = useRef(true);
  useEffect(() => {
    useUIStore.getState().closeAll();
    if (first.current) {
      first.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname, mainRef]);
}

export default function Layout() {
  const { t, lang } = useTranslation();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  useDocumentLanguage(lang);
  useRouteChange(pathname, mainRef);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] bg-burgundy px-5 py-3 text-sm font-medium text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('common.skipToContent')}
      </a>
      <SmoothScroll />
      {/* The page column: the footer always closes the document, and short pages
          push it to the bottom of the window instead of leaving a gap below it. */}
      <div className="flex min-h-svh flex-col">
        <AnnouncementBar />
        <Header />

        <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
          <ErrorBoundary resetKey={pathname}>
            <Suspense fallback={<PageSkeleton />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer />
      </div>
      <WhatsAppButton />
      <MobileMenu />
      <SearchOverlay />
      <EnquiryDrawer />
      <QuickViewModal />
      <Toaster />
      <ScrollRestoration />
    </>
  );
}
