import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import EmptyState from '@/components/common/EmptyState';
import ProductGrid from '@/components/jewellery/ProductGrid';
import ProductFilters, { useFilterOptions } from '@/components/jewellery/ProductFilters';
import Drawer from '@/components/ui/Drawer';
import { ProductGridSkeleton } from '@/components/ui/Skeleton';
import { WhatsAppIcon } from '@/components/ui/Icons';
import NotFoundPage from './NotFoundPage';
import { useProductList } from '@/hooks/useProducts';
import { useSeo } from '@/hooks/useSeo';
import { getCategory } from '@/data/categories';
import { getCollection } from '@/data/collections';
import { IMAGES } from '@/data/images';
import { PAGE_SIZE, SORT_OPTIONS } from '@/constants/catalog';
import { SHOW_SAMPLE_NOTICE } from '@/constants/business';
import { ROUTES } from '@/constants/routes';
import { breadcrumbSchema } from '@/utils/seo';
import { EMPTY_FILTERS, countActiveFilters, parseFilters, serializeFilters } from '@/utils/filters';
import { useTranslation } from '@/i18n';
import { whatsappUrl } from '@/utils/whatsapp';

const NO_HIDDEN = [];
const HIDE_CATEGORY = ['category'];
const HIDE_COLLECTION = ['collection'];

/** Works out what this listing is: everything, a category, a collection or new arrivals. */
function useListingContext(variant, slug) {
  const { t, l } = useTranslation();
  return useMemo(() => {
    const allCrumb = { label: t('nav.allJewellery'), to: ROUTES.allJewellery };
    switch (variant) {
      case 'category': {
        const category = getCategory(slug);
        if (!category) return null;
        return {
          key: `category-${slug}`,
          title: l(category.name),
          lead: l(category.description),
          image: category.image,
          crumbs: [allCrumb],
          preset: { category: slug },
          hidden: HIDE_CATEGORY,
          path: ROUTES.category(slug),
        };
      }
      case 'collection': {
        const collection = getCollection(slug);
        if (!collection) return null;
        return {
          key: `collection-${slug}`,
          title: l(collection.name),
          lead: l(collection.description),
          eyebrow: l(collection.family),
          image: collection.image,
          crumbs: [allCrumb],
          preset: { collection: slug },
          hidden: HIDE_COLLECTION,
          path: ROUTES.collection(slug),
        };
      }
      case 'new':
        return {
          key: 'new',
          title: t('catalog.titleNew'),
          lead: t('catalog.introNew'),
          description: t('meta.newDescription'),
          image: IMAGES.diamondRingsHands,
          crumbs: [],
          preset: { isNew: true },
          hidden: NO_HIDDEN,
          path: ROUTES.newArrivals,
        };
      default:
        return {
          key: 'all',
          title: t('catalog.titleAll'),
          lead: t('catalog.introAll'),
          description: t('meta.catalogDescription'),
          image: IMAGES.goldDisplay,
          crumbs: [],
          preset: {},
          hidden: NO_HIDDEN,
          path: ROUTES.allJewellery,
        };
    }
  }, [variant, slug, t, l]);
}

export default function CatalogPage({ variant = 'all' }) {
  const { slug } = useParams();
  const context = useListingContext(variant, slug);
  if (!context) return <NotFoundPage />;
  return <CatalogView key={context.key} context={context} />;
}

function CatalogView({ context }) {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const filterKey = searchParams.toString();
  const { items, total, base, loading, loaded } = useProductList(filters, context.preset);
  const groups = useFilterOptions(base, filters, context.hidden);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // "Show more" resets whenever the filters change.
  const [paging, setPaging] = useState({ key: filterKey, count: PAGE_SIZE });
  const visibleCount = paging.key === filterKey ? paging.count : PAGE_SIZE;
  const visible = items.slice(0, visibleCount);

  const schema = useMemo(
    () =>
      breadcrumbSchema([
        { name: t('common.home'), path: '/' },
        ...context.crumbs.map((c) => ({ name: c.label, path: c.to })),
        { name: context.title, path: context.path },
      ]),
    [context, t],
  );
  useSeo({ title: context.title, description: context.description || context.lead, path: context.path, image: context.image?.id, schema });

  const update = (next) => setSearchParams(serializeFilters(next), { replace: true, preventScrollReset: true });
  const toggle = (group, value) => {
    const current = filters[group];
    update({ ...filters, [group]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] });
  };
  const clearAll = () => update({ ...EMPTY_FILTERS, sort: filters.sort });

  // Search within the list: typed text is applied after a short pause.
  const [query, setQuery] = useState(filters.q);
  const [syncedQ, setSyncedQ] = useState(filters.q);
  if (filters.q !== syncedQ) {
    setSyncedQ(filters.q);
    setQuery(filters.q);
  }
  useEffect(() => {
    const next = query.trim() ? query : '';
    if (next === filters.q) return undefined;
    const id = setTimeout(() => update({ ...filters, q: next }), 350);
    return () => clearTimeout(id);
    // Only typing should schedule an update.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const activeCount = countActiveFilters(filters);
  const chips = useMemo(() => {
    const list = [];
    groups.forEach((group) => {
      filters[group.id].forEach((value) => {
        const option = group.options.find((o) => o.value === value);
        if (option) list.push({ group: group.id, value, label: option.label });
      });
    });
    return list;
  }, [groups, filters]);

  const resultsLabel = t('catalog.results', { count: total });

  return (
    <>
      <PageHeader title={context.title} lead={context.lead} crumbs={context.crumbs} image={context.image}>
        {context.eyebrow && <p className="t-caption text-gold-ink">{context.eyebrow}</p>}
      </PageHeader>

      <div className="container-luxe pb-24 md:pb-32">
        {/* Toolbar */}
        <div className="border-y border-line">
          <div className="flex flex-wrap items-center gap-3 py-3">
            <button type="button" onClick={() => setDrawerOpen(true)} className="btn btn-outline btn-sm lg:hidden" aria-haspopup="dialog">
              <SlidersHorizontal className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {t('catalog.filters')}
              {activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-burgundy text-[0.6875rem] text-ivory">{activeCount}</span>}
            </button>

            <label className="relative order-last w-full sm:order-none sm:w-auto sm:min-w-[16rem] sm:flex-1 lg:max-w-sm">
              <span className="sr-only">{t('catalog.searchWithin')}</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('catalog.searchWithin')}
                className="field-input h-10 pl-9 text-sm"
              />
            </label>

            <p className="order-last w-full text-sm text-muted sm:order-none sm:ml-auto sm:w-auto" aria-live="polite" aria-atomic="true">
              {loaded ? resultsLabel : t('common.loading')}
            </p>

            <label className="ml-auto flex items-center gap-2 text-sm text-muted sm:ml-0">
              <span className="hidden sm:inline">{t('catalog.sortBy')}</span>
              <span className="sr-only sm:hidden">{t('catalog.sortBy')}</span>
              <select
                value={filters.sort}
                onChange={(e) => update({ ...filters, sort: e.target.value })}
                className="h-10 cursor-pointer border border-charcoal/20 bg-surface px-3 pr-8 text-sm text-charcoal focus:border-burgundy"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {t(o.key)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Active filters */}
        {(chips.length > 0 || filters.q) && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="sr-only">{t('catalog.activeFilters')}:</span>
            {filters.q && (
              <button
                type="button"
                onClick={() => update({ ...filters, q: '' })}
                className="inline-flex items-center gap-1.5 border border-charcoal/15 bg-surface px-3 py-1.5 text-[0.8125rem] text-charcoal hover:border-burgundy"
                aria-label={t('catalog.removeFilter', { label: `“${filters.q}”` })}
              >
                “{filters.q}”
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
            {chips.map((chip) => (
              <button
                key={`${chip.group}-${chip.value}`}
                type="button"
                onClick={() => toggle(chip.group, chip.value)}
                className="inline-flex items-center gap-1.5 border border-charcoal/15 bg-surface px-3 py-1.5 text-[0.8125rem] text-charcoal hover:border-burgundy"
                aria-label={t('catalog.removeFilter', { label: chip.label })}
              >
                {chip.label}
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ))}
            <button type="button" onClick={clearAll} className="link-line-static ml-1 text-[0.8125rem] font-medium text-burgundy">
              {t('common.clearAll')}
            </button>
          </div>
        )}

        <div className="mt-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-12 xl:grid-cols-[16.5rem_1fr]">
          {/* Desktop filters */}
          <aside className="hidden lg:block" aria-label={t('catalog.filters')}>
            <div className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto pr-2 scrollbar-none" data-lenis-prevent>
              <h2 className="t-label border-b border-line pb-3 text-charcoal">{t('catalog.filters')}</h2>
              <ProductFilters groups={groups} filters={filters} onToggle={toggle} />
            </div>
          </aside>

          {/* Results */}
          <section aria-label={resultsLabel}>
            {!loaded ? (
              <ProductGridSkeleton count={6} columns="sidebar" />
            ) : total === 0 ? (
              <EmptyState title={t('catalog.noResultsTitle')} text={t('catalog.noResultsText')} className="border border-line bg-surface">
                {activeCount > 0 && (
                  <button type="button" onClick={clearAll} className="btn btn-primary btn-sm">
                    {t('catalog.clearFilters')}
                  </button>
                )}
                <a href={whatsappUrl(t('whatsapp.msgGeneral'))} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <WhatsAppIcon width={16} height={16} />
                  {t('whatsapp.button')}
                </a>
              </EmptyState>
            ) : (
              <>
                <ProductGrid
                  products={visible}
                  columns="sidebar"
                  busy={loading}
                  sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 34vw, (min-width: 768px) 31vw, 48vw"
                />
                <div className="mt-16 flex flex-col items-center gap-4">
                  <p className="t-caption text-muted">{t('common.showing', { shown: visible.length, total })}</p>
                  <span aria-hidden="true" className="relative block h-px w-48 bg-line">
                    <span className="absolute inset-y-0 left-0 bg-burgundy" style={{ width: `${(visible.length / total) * 100}%` }} />
                  </span>
                  {visible.length < total && (
                    <button type="button" onClick={() => setPaging({ key: filterKey, count: visibleCount + PAGE_SIZE })} className="btn btn-outline mt-2">
                      {t('common.loadMore')}
                    </button>
                  )}
                </div>
                <p className="t-caption mx-auto mt-14 max-w-2xl text-center text-muted">
                  {t('catalog.priceNote')}
                  {SHOW_SAMPLE_NOTICE && ` ${t('common.sampleDataNotice')}`}
                </p>
              </>
            )}
          </section>
        </div>
      </div>

      {/* Mobile and tablet filters */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        title={t('catalog.filters')}
        footer={
          <div className="flex gap-3">
            <button type="button" onClick={clearAll} disabled={activeCount === 0} className="btn btn-outline btn-sm flex-1 disabled:opacity-40">
              {t('common.clearAll')}
            </button>
            <button type="button" onClick={() => setDrawerOpen(false)} className="btn btn-primary btn-sm flex-[2]">
              {t('catalog.showResults', { count: total })}
            </button>
          </div>
        }
      >
        <ProductFilters groups={groups} filters={filters} onToggle={toggle} />
      </Drawer>
    </>
  );
}
