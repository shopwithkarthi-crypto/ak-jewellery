import { useState } from 'react';
import { imageSrcSet, imageUrl } from '@/utils/image';
import { cn } from '@/utils/format';

/**
 * Responsive, lazy-loaded image backed by the image registry.
 *
 * image:     an entry from data/images.js ({ id, alt, pos }) or a plain id string
 * sizes:     the rendered width hint for srcset selection
 * ratio:     optional height/width ratio to request CDN crops (smaller downloads)
 * priority:  eager-load with high fetch priority (use for the LCP image only)
 * fill:      absolutely fill the nearest positioned parent with object-cover
 */
export default function Img({
  image,
  alt,
  sizes = '100vw',
  widths,
  ratio,
  priority = false,
  fill = true,
  className,
  position,
  q = 72,
  fade = true,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);
  const id = typeof image === 'string' ? image : image?.id;
  if (!id) return null;
  const altText = alt ?? (typeof image === 'object' ? image.alt : '');
  const objectPosition = position ?? (typeof image === 'object' ? image.pos : undefined);
  const available = typeof image === 'object' ? image.widths : undefined;

  return (
    <img
      src={imageUrl(id, { w: 1280, q, h: ratio ? Math.round(1280 * ratio) : undefined, available })}
      srcSet={imageSrcSet(id, { widths, q, ratio, available })}
      sizes={sizes}
      alt={altText}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      style={{ objectPosition }}
      className={cn(
        fill && 'absolute inset-0 h-full w-full object-cover',
        fade && 'transition-opacity duration-700 ease-out',
        fade && !loaded && !priority && 'opacity-0',
        className,
      )}
      {...rest}
    />
  );
}
