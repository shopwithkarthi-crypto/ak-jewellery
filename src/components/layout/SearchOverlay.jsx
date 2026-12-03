import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router';
import { AnimatePresence, m } from 'motion/react';
import { Search, X } from 'lucide-react';
import Img from '@/components/ui/Img';
import { useUIStore } from '@/store/useUIStore';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { useTranslation } from '@/i18n';
import { searchCatalog } from '@/services/productService';
import { CATEGORIES } from '@/data/categories';
import { ROUTES } from '@/constants/routes';
import { EASE } from '@/constants/theme';

/** Instant search across names (English and Tamil), product codes, types and purity. */
export default function SearchOverlay() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { t, l } = useTranslation();
  const close = () => setOpen(false);

  useScrollLock(open);
  useFocusTrap(panelRef, open, { onEscape: close, initialFocusRef: inputRef });

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const results = useMemo(() => searchCatalog(deferred, 6), [deferred]);
  const terms = t('search.terms');

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`${ROUTES.allJewellery}?q=${encodeURIComponent(query.trim())}`);
    close();
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <m.div
            className="absolute inset-0 bg-burgundy-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
          />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('search.title')}
            data-lenis-prevent
            className="relative max-h-[90svh] overflow-y-auto bg-ivory"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.55, ease: EASE.luxe }}
          >
            <div className="container-luxe pb-10 pt-6 md:pb-14 md:pt-10">
              <form onSubmit={submit} role="search" className="flex items-center gap-4 border-b border-charcoal/25 pb-3 focus-within:border-burgundy">
                <Search className="size-5 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
                <label htmlFor="site-search" className="sr-only">
                  {t('search.title')}
                </label>
                <input
                  ref={inputRef}
                  id="site-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('search.placeholder')}
                  autoComplete="off"
                  className="w-full bg-transparent font-display text-2xl text-charcoal outline-none placeholder:text-muted/70 md:text-4xl"
                />
                <button type="button" onClick={close} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-sand" aria-label={t('common.close')}>
                  <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </form>

              {!deferred.trim() ? (
                <div className="mt-8 grid gap-10 md:grid-cols-2">
                  <div>
                    <h2 className="t-label text-muted">{t('search.popular')}</h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {terms.map((term) => (
                        <li key={term}>
                          <button
                            type="button"
                            onClick={() => setQuery(term)}
                            className="border border-line bg-surface px-4 py-2 text-sm text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
                          >
                            {term}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="t-label text-muted">{t('search.categories')}</h2>
                    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                      {CATEGORIES.map((c) => (
                        <li key={c.slug}>
                          <Link to={ROUTES.category(c.slug)} onClick={close} className="link-line text-[0.9375rem] text-charcoal">
                            {l(c.name)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="mt-8" aria-live="polite">
                  {results.total === 0 ? (
                    <p className="text-muted">{t('search.noResults', { q: deferred.trim() })}</p>
                  ) : (
                    <>
                      <p className="t-label text-muted">{t('search.results', { count: results.total })}</p>
                      <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                        {results.products.map((p) => (
                          <li key={p.id}>
                            <Link to={ROUTES.product(p.slug)} onClick={close} className="group flex items-center gap-4">
                              <span className="relative block size-16 shrink-0 overflow-hidden bg-sand">
                                <Img image={p.images[0]} sizes="64px" widths={[160]} ratio={1} />
                              </span>
                              <span>
                                <span className="link-line block font-display text-lg leading-tight text-charcoal">{l(p.name)}</span>
                                <span className="t-caption text-muted">
                                  {p.code}, {t(`purity.${p.purity}`)}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {results.total > results.products.length && (
                        <button type="button" onClick={submit} className="link-line-static mt-8 text-sm font-medium text-burgundy">
                          {t('search.viewAll')}
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
