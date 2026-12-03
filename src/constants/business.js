/**
 * Business configuration. Every value can be overridden through environment
 * variables (see .env.example) so real details never have to be hard-coded.
 * Defaults are deliberately obvious placeholders.
 */
const env = import.meta.env;

const digitsOnly = (value) => String(value || '').replace(/\D/g, '');
const flag = (value, fallback) => (value === undefined || value === '' ? fallback : value === 'true');

/**
 * Google Maps embed address. Accepts the plain link or the whole <iframe> snippet that
 * Google's "Embed a map" dialog gives you. Anything that is not an https address is
 * ignored (a relative value would load this website inside its own map frame).
 */
function parseMapEmbed(value) {
  const raw = (value || '').trim();
  if (!raw) return '';
  const src = raw.startsWith('<') ? (raw.match(/\ssrc\s*=\s*["']([^"']+)["']/i)?.[1] ?? '') : raw;
  try {
    const url = new URL(src.replace(/&amp;/g, '&'));
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

const brandName = env.VITE_BRAND_NAME || 'AK Jewellery';
const brandShortName = env.VITE_BRAND_SHORT_NAME || 'AK';

export const BRAND = {
  name: brandName,
  shortName: brandShortName,
  /** The logo mark already spells the initials, so lockups set only the rest of the name. */
  wordmark: brandName.replace(brandShortName, '').trim() || brandName,
  nameTa: env.VITE_BRAND_NAME_TA || 'ஏ.கே ஜுவல்லர்ஸ்',
  tagline: env.VITE_BRAND_TAGLINE || 'We do our best for your trust',
  /**
   * Logo files in public/brand, cut from the client's artwork (crown over the "ak" monogram).
   * mark: for light grounds. markLight: monogram in ivory, for dark grounds.
   * logoOnWhite: the full lockup with tagline, used for search engines.
   */
  logo: {
    mark: '/brand/mark.png',
    markLight: '/brand/mark-light.png',
    width: 272,
    height: 335,
    logoOnWhite: '/brand/logo-white.jpg',
  },
};

export const SITE_URL = (env.VITE_SITE_URL || 'https://www.example.com').replace(/\/$/, '');

const phone = env.VITE_BUSINESS_PHONE || '+91 00000 00000';

export const BUSINESS = {
  phone,
  phoneHref: `tel:+${digitsOnly(phone)}`,
  whatsappNumber: digitsOnly(env.VITE_WHATSAPP_NUMBER || '910000000000'),
  email: env.VITE_BUSINESS_EMAIL || 'hello@example.com',
  address: {
    street: env.VITE_ADDRESS_STREET || 'Showroom street address',
    locality: env.VITE_ADDRESS_LOCALITY || 'Area',
    city: env.VITE_ADDRESS_CITY || 'City',
    region: 'Tamil Nadu',
    postalCode: env.VITE_ADDRESS_POSTCODE || '600000',
    country: 'IN',
  },
  geo: env.VITE_MAP_LAT && env.VITE_MAP_LNG ? { lat: Number(env.VITE_MAP_LAT), lng: Number(env.VITE_MAP_LNG) } : null,
  mapEmbedUrl: parseMapEmbed(env.VITE_MAP_EMBED_URL),
  /** Opening hours: 24h strings. Day keys map to translations in i18n (days.*). */
  hours: [
    { days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'], label: 'monSat', open: '10:00', close: '20:30' },
    { days: ['sun'], label: 'sun', open: '11:00', close: '19:00' },
  ],
  social: {
    instagram: env.VITE_INSTAGRAM_URL || '',
    facebook: env.VITE_FACEBOOK_URL || '',
    youtube: env.VITE_YOUTUBE_URL || '',
  },
  /** Structured data (LocalBusiness / JewelryStore) is only emitted once details are verified. */
  verified: flag(env.VITE_BUSINESS_DETAILS_VERIFIED, false),
};

export const fullAddress = () => {
  const a = BUSINESS.address;
  return [a.street, a.locality, `${a.city}, ${a.region} ${a.postalCode}`].filter(Boolean).join(', ');
};

export const mapsDirectionsUrl = () => {
  if (BUSINESS.geo) {
    return `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.geo.lat},${BUSINESS.geo.lng}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${BRAND.name}, ${fullAddress()}`)}`;
};

/**
 * Trust claims shown across the site. Only switch on what the business can verify.
 * BIS hallmarking (with a 6-digit HUID) is mandatory for gold jewellery sold in India.
 */
export const CLAIMS = {
  bisHallmark: flag(env.VITE_CLAIM_BIS_HALLMARK, true),
  transparentPricing: flag(env.VITE_CLAIM_TRANSPARENT_PRICING, true),
  qualityAssurance: flag(env.VITE_CLAIM_QUALITY_ASSURANCE, true),
};

/** Small notices that mark sample catalogue data until real data is connected. */
export const SHOW_SAMPLE_NOTICE = flag(env.VITE_SHOW_SAMPLE_NOTICE, true);
