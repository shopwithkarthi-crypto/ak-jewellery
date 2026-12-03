import { MULTI_FILTER_KEYS, PRICE_OPTIONS, WEIGHT_OPTIONS } from '@/constants/catalog';

/**
 * Catalogue filtering. Filters live in the URL (?category=gold,temple&sort=newest)
 * so results are shareable and the same shape can be sent to a backend later.
 * Within a group, options are OR-ed; across groups, AND-ed.
 */

export const EMPTY_FILTERS = Object.freeze({
  ...Object.fromEntries(MULTI_FILTER_KEYS.map((k) => [k, []])),
  q: '',
  sort: 'featured',
});

export function parseFilters(searchParams) {
  const filters = { ...EMPTY_FILTERS };
  for (const key of MULTI_FILTER_KEYS) {
    const raw = searchParams.get(key);
    filters[key] = raw ? raw.split(',').filter(Boolean) : [];
  }
  filters.q = searchParams.get('q') || '';
  filters.sort = searchParams.get('sort') || 'featured';
  return filters;
}

export function serializeFilters(filters) {
  const params = new URLSearchParams();
  for (const key of MULTI_FILTER_KEYS) {
    if (filters[key]?.length) params.set(key, filters[key].join(','));
  }
  if (filters.q) params.set('q', filters.q);
  if (filters.sort && filters.sort !== 'featured') params.set('sort', filters.sort);
  return params;
}

export const countActiveFilters = (filters) =>
  MULTI_FILTER_KEYS.reduce((n, k) => n + (filters[k]?.length || 0), 0) + (filters.q ? 1 : 0);

const normalise = (s) =>
  String(s || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '');

export function productSearchText(p) {
  return normalise(
    [p.name?.en, p.name?.ta, p.code, p.type, p.purity, p.metal, ...(p.categories || []), p.collection, p.description, p.stones]
      .filter(Boolean)
      .join(' '),
  );
}

export function matchesQuery(product, query) {
  const q = normalise(query).trim();
  if (!q) return true;
  const haystack = productSearchText(product);
  return q.split(/\s+/).every((token) => haystack.includes(token));
}

const inRange = (value, { min, max }) => typeof value === 'number' && value >= min && value < max;

const predicates = {
  category: (p, values) => values.some((v) => p.categories.includes(v)),
  type: (p, values) => values.includes(p.type),
  purity: (p, values) => values.includes(p.purity),
  metal: (p, values) => values.includes(p.metal),
  occasion: (p, values) => values.some((v) => p.occasions.includes(v)),
  collection: (p, values) => values.includes(p.collection),
  weight: (p, values) =>
    values.some((v) => {
      const opt = WEIGHT_OPTIONS.find((o) => o.value === v);
      return opt && inRange(p.grossWeight, opt);
    }),
  price: (p, values) =>
    values.some((v) => {
      if (v === 'on-request') return p.price == null;
      const opt = PRICE_OPTIONS.find((o) => o.value === v);
      return opt && inRange(p.price, opt);
    }),
};

/** Apply every active filter except `skipKey` (used for facet counts). */
export function filterProducts(products, filters, skipKey) {
  return products.filter((p) => {
    if (!matchesQuery(p, filters.q)) return false;
    for (const key of MULTI_FILTER_KEYS) {
      if (key === skipKey) continue;
      const values = filters[key];
      if (values?.length && !predicates[key](p, values)) return false;
    }
    return true;
  });
}

export function sortProducts(products, sort) {
  const list = [...products];
  // Pieces priced on request always sort after priced pieces.
  const priceValue = (p, dir) => (p.price == null ? (dir === 'asc' ? Infinity : -Infinity) : p.price);
  switch (sort) {
    case 'newest':
      return list.sort((a, b) => b.addedOn.localeCompare(a.addedOn));
    case 'popular':
      return list.sort((a, b) => b.popularity - a.popularity);
    case 'price-asc':
      return list.sort((a, b) => priceValue(a, 'asc') - priceValue(b, 'asc'));
    case 'price-desc':
      return list.sort((a, b) => priceValue(b, 'desc') - priceValue(a, 'desc'));
    default:
      return list.sort((a, b) => a.featuredRank - b.featuredRank);
  }
}

/** Count how many products each option would return, given the other active filters. */
export function facetCounts(products, filters, groupId, options) {
  const base = filterProducts(products, filters, groupId);
  const counts = {};
  for (const opt of options) {
    counts[opt.value] = base.filter((p) => predicates[groupId](p, [opt.value])).length;
  }
  return counts;
}
