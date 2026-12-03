import { PRODUCTS } from '@/data/products';
import { CATEGORIES } from '@/data/categories';
import { COLLECTIONS } from '@/data/collections';
import { filterProducts, matchesQuery, sortProducts } from '@/utils/filters';

/**
 * Product data access. Every function returns a Promise so components are
 * already written against an async API. To connect a backend, replace the
 * bodies with fetch calls that return the same shapes.
 */
const LATENCY = 260;
const wait = (ms = LATENCY) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts({ filters, preset = {}, limit } = {}) {
  await wait();
  const base = applyPreset(PRODUCTS, preset);
  const filtered = sortProducts(filterProducts(base, filters), filters.sort);
  return { items: limit ? filtered.slice(0, limit) : filtered, total: filtered.length, base };
}

/** Pre-scopes a listing (category page, collection page, new arrivals). */
export function applyPreset(products, preset = {}) {
  return products.filter(
    (p) =>
      (!preset.category || p.categories.includes(preset.category)) &&
      (!preset.collection || p.collection === preset.collection) &&
      (!preset.isNew || p.isNew),
  );
}

export async function getProductBySlug(slug) {
  await wait(180);
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export const getProductSync = (slug) => PRODUCTS.find((p) => p.slug === slug) || null;
export const getProductById = (id) => PRODUCTS.find((p) => p.id === id) || null;
export const getProductsByIds = (ids) => ids.map(getProductById).filter(Boolean);

export function getRelatedProducts(product, limit = 4) {
  const score = (p) =>
    (p.collection === product.collection ? 3 : 0) +
    p.categories.filter((c) => product.categories.includes(c)).length +
    (p.type === product.type ? 1 : 0);
  return PRODUCTS.filter((p) => p.id !== product.id)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.popularity - a.p.popularity)
    .slice(0, limit)
    .map(({ p }) => p);
}

export const getBestsellers = (limit = 8) =>
  PRODUCTS.filter((p) => p.bestseller)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);

export const getCollectionHighlights = (slug, limit = 2) =>
  PRODUCTS.filter((p) => p.collection === slug)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);

export const getCategoryProducts = (slug, limit = 8) =>
  PRODUCTS.filter((p) => p.categories.includes(slug))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);

/** Instant search used by the header overlay (synchronous for responsiveness). */
export function searchCatalog(query, limit = 6) {
  const q = query.trim();
  if (!q) return { products: [], categories: [], total: 0 };
  const matches = sortProducts(
    PRODUCTS.filter((p) => matchesQuery(p, q)),
    'popular',
  );
  const lower = q.toLowerCase();
  const categories = CATEGORIES.filter((c) => c.name.en.toLowerCase().includes(lower) || c.name.ta.includes(q));
  return { products: matches.slice(0, limit), categories, total: matches.length };
}

export { PRODUCTS, CATEGORIES, COLLECTIONS };
