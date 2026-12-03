/**
 * Catalogue filter definitions. Labels are i18n keys; values match product data.
 * Keeping these declarative means the same structure can be sent to an API later.
 */
export const PAGE_SIZE = 12;

export const PURITY_OPTIONS = [
  { value: '22K', key: 'purity.22K' },
  { value: '18K', key: 'purity.18K' },
  { value: '14K', key: 'purity.14K' },
  { value: '925', key: 'purity.925' },
];

export const METAL_OPTIONS = [
  { value: 'yellow-gold', key: 'metal.yellow-gold' },
  { value: 'rose-gold', key: 'metal.rose-gold' },
  { value: 'white-gold', key: 'metal.white-gold' },
  { value: 'silver', key: 'metal.silver' },
];

export const TYPE_OPTIONS = [
  { value: 'necklace', key: 'type.necklace' },
  { value: 'haram', key: 'type.haram' },
  { value: 'earrings', key: 'type.earrings' },
  { value: 'bangles', key: 'type.bangles' },
  { value: 'bracelet', key: 'type.bracelet' },
  { value: 'ring', key: 'type.ring' },
  { value: 'chain', key: 'type.chain' },
  { value: 'pendant', key: 'type.pendant' },
  { value: 'armlet', key: 'type.armlet' },
  { value: 'waist-belt', key: 'type.waist-belt' },
  { value: 'hair-ornament', key: 'type.hair-ornament' },
];

export const OCCASION_OPTIONS = [
  { value: 'bridal', key: 'occasion.bridal' },
  { value: 'festive', key: 'occasion.festive' },
  { value: 'daily', key: 'occasion.daily' },
  { value: 'office', key: 'occasion.office' },
  { value: 'party', key: 'occasion.party' },
  { value: 'gifting', key: 'occasion.gifting' },
];

/** Weight in grams (gross). `max` is exclusive. */
export const WEIGHT_OPTIONS = [
  { value: 'under-5', key: 'weight.under5', min: 0, max: 5 },
  { value: '5-15', key: 'weight.5to15', min: 5, max: 15 },
  { value: '15-40', key: 'weight.15to40', min: 15, max: 40 },
  { value: '40-plus', key: 'weight.over40', min: 40, max: Infinity },
];

/** Indicative price in INR. `on-request` matches pieces priced on the day's gold rate. */
export const PRICE_OPTIONS = [
  { value: 'under-10k', key: 'price.under10k', min: 0, max: 10000 },
  { value: '10k-50k', key: 'price.10to50k', min: 10000, max: 50000 },
  { value: '50k-150k', key: 'price.50to150k', min: 50000, max: 150000 },
  { value: '150k-plus', key: 'price.over150k', min: 150000, max: Infinity },
  { value: 'on-request', key: 'price.onRequest' },
];

export const SORT_OPTIONS = [
  { value: 'featured', key: 'sort.featured' },
  { value: 'newest', key: 'sort.newest' },
  { value: 'popular', key: 'sort.popular' },
  { value: 'price-asc', key: 'sort.priceAsc' },
  { value: 'price-desc', key: 'sort.priceDesc' },
];

/** Filter groups rendered by ProductFilters, in display order. */
export const FILTER_GROUPS = [
  { id: 'category', key: 'filters.category', source: 'categories' },
  { id: 'type', key: 'filters.type', options: TYPE_OPTIONS },
  { id: 'purity', key: 'filters.purity', options: PURITY_OPTIONS },
  { id: 'metal', key: 'filters.metal', options: METAL_OPTIONS },
  { id: 'weight', key: 'filters.weight', options: WEIGHT_OPTIONS },
  { id: 'price', key: 'filters.price', options: PRICE_OPTIONS },
  { id: 'occasion', key: 'filters.occasion', options: OCCASION_OPTIONS },
  { id: 'collection', key: 'filters.collection', source: 'collections' },
];

export const MULTI_FILTER_KEYS = FILTER_GROUPS.map((g) => g.id);
