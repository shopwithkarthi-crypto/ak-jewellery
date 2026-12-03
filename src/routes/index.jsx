import { lazy } from 'react';
import { createBrowserRouter, isRouteErrorResponse, Link, useRouteError } from 'react-router';
import Layout from '@/components/layout/Layout';
import Logo from '@/components/common/Logo';
import { translate } from '@/i18n';
import { useLanguageStore } from '@/store/useLanguageStore';

/* Every page is its own chunk, so the homepage never downloads the catalogue code. */
const HomePage = lazy(() => import('@/pages/HomePage'));
const CatalogPage = lazy(() => import('@/pages/CatalogPage'));
const ProductPage = lazy(() => import('@/pages/ProductPage'));
const BridalPage = lazy(() => import('@/pages/BridalPage'));
const CraftsmanshipPage = lazy(() => import('@/pages/CraftsmanshipPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const WishlistPage = lazy(() => import('@/pages/WishlistPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const AppointmentPage = lazy(() => import('@/pages/AppointmentPage'));
const LegalPage = lazy(() => import('@/pages/LegalPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

/** Last-resort error screen (for example, a page chunk that failed to download). */
function RouteError() {
  const error = useRouteError();
  const lang = useLanguageStore.getState().lang;
  const t = (key) => translate(lang, key);
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  if (import.meta.env.DEV) console.error(error);

  return (
    <div className="container-luxe flex min-h-screen flex-col items-start justify-center gap-6 py-24" role="alert">
      <Logo />
      <h1 className="t-heading mt-6 text-charcoal">{notFound ? t('notFound.title') : t('error.title')}</h1>
      <p className="max-w-lg text-muted">{notFound ? t('notFound.text') : t('error.text')}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
          {t('error.reload')}
        </button>
        <Link to="/" reloadDocument className="btn btn-outline">
          {t('notFound.home')}
        </Link>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'jewellery', element: <CatalogPage variant="all" /> },
      { path: 'jewellery/:slug', element: <CatalogPage variant="category" /> },
      { path: 'collections/:slug', element: <CatalogPage variant="collection" /> },
      { path: 'new-arrivals', element: <CatalogPage variant="new" /> },
      { path: 'product/:slug', element: <ProductPage /> },
      { path: 'bridal', element: <BridalPage /> },
      { path: 'craftsmanship', element: <CraftsmanshipPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'book-appointment', element: <AppointmentPage /> },
      { path: 'wishlist', element: <WishlistPage /> },
      { path: 'privacy-policy', element: <LegalPage kind="privacy" /> },
      { path: 'terms-and-conditions', element: <LegalPage kind="terms" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
