import { BRAND, BUSINESS, SITE_URL, fullAddress } from '@/constants/business';
import { imageUrl } from './image';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export function organizationSchema() {
  const sameAs = Object.values(BUSINESS.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    url: SITE_URL,
    logo: absoluteUrl(BRAND.logo.logoOnWhite),
    slogan: BRAND.tagline,
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/**
 * JewelryStore (a LocalBusiness subtype). Returned only when the business has
 * confirmed its details (VITE_BUSINESS_DETAILS_VERIFIED=true), so search engines
 * never receive placeholder addresses or phone numbers.
 */
export function jewelryStoreSchema() {
  if (!BUSINESS.verified) return null;
  const a = BUSINESS.address;
  const dayMap = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' };
  return {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: BRAND.name,
    url: SITE_URL,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    image: absoluteUrl('/images/showroom.jpg'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: [a.street, a.locality].filter(Boolean).join(', '),
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(BUSINESS.geo ? { geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng } } : {}),
    openingHoursSpecification: BUSINESS.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => dayMap[d]),
      opens: h.open,
      closes: h.close,
    })),
    description: `Fine gold, diamond, temple and bridal jewellery. ${fullAddress()}`,
  };
}

/**
 * Product schema. Offers are intentionally omitted: catalogue prices are
 * indicative and gold prices depend on the day's rate, so publishing a fixed
 * price would be inaccurate.
 */
export function productSchema(product, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name.en,
    sku: product.code,
    url: absoluteUrl(path),
    image: product.images.map((img) => imageUrl(img.id, { w: 1200 })),
    description: product.description?.en ?? product.description,
    brand: { '@type': 'Brand', name: BRAND.name },
    material: product.materialLabel,
    ...(product.grossWeight ? { weight: { '@type': 'QuantitativeValue', value: product.grossWeight, unitCode: 'GRM' } } : {}),
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
