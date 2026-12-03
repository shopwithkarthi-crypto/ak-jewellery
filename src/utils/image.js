/**
 * Image URL helpers.
 * - Unsplash (imgix) CDN ids: `auto=format` serves AVIF or WebP when the browser supports it.
 * - The business's own photos live in public/images as pre-sized files. Their registry id is
 *   a path template such as '/images/showroom-{w}.webp' and the entry lists the widths
 *   that exist (`widths`), which are passed here as `available`.
 * Components only ever call imageUrl() and imageSrcSet().
 */
const CDN = 'https://images.unsplash.com/';

export const DEFAULT_WIDTHS = [480, 720, 960, 1280, 1600, 1920];

const isLocalTemplate = (id) => id.startsWith('/') && id.includes('{w}');

/** The smallest available width that covers the request, or the largest there is. */
const pickWidth = (available = [], w) => available.find((x) => x >= w) ?? available[available.length - 1];

export function imageUrl(id, { w = 1200, q = 72, h, crop, available } = {}) {
  if (!id) return '';
  if (isLocalTemplate(id)) return id.replace('{w}', String(pickWidth(available, w)));
  if (id.startsWith('http') || id.startsWith('/')) return id;
  const params = new URLSearchParams();
  params.set('auto', 'format');
  params.set('fit', h ? 'crop' : 'max');
  params.set('w', String(w));
  if (h) params.set('h', String(h));
  if (crop) params.set('crop', crop);
  params.set('q', String(q));
  return `${CDN}photo-${id}?${params.toString()}`;
}

/**
 * Build a srcset string. Pass `ratio` (height / width) to request a cropped
 * rendition from the CDN, which keeps downloads small for fixed-ratio frames.
 */
export function imageSrcSet(id, { widths = DEFAULT_WIDTHS, q = 72, ratio, crop, available } = {}) {
  if (!id) return undefined;
  // Local files exist only at their own widths; the frame crops them with object-fit.
  if (isLocalTemplate(id)) return available?.map((w) => `${id.replace('{w}', String(w))} ${w}w`).join(', ');
  if (id.startsWith('http') || id.startsWith('/')) return undefined;
  return widths
    .map((w) => `${imageUrl(id, { w, q, h: ratio ? Math.round(w * ratio) : undefined, crop })} ${w}w`)
    .join(', ');
}
