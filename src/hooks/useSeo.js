import { useEffect } from 'react';
import { BRAND } from '@/constants/business';
import { absoluteUrl } from '@/utils/seo';
import { imageUrl } from '@/utils/image';
import { useTranslation } from '@/i18n';

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

/**
 * Page-level metadata: title, description, canonical URL, Open Graph, Twitter
 * and optional JSON-LD. Managed imperatively so it works without SSR.
 */
export function useSeo({ title, description, path = '/', image, type = 'website', schema, noindex = false }) {
  const { t, lang } = useTranslation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${BRAND.name}` : `${BRAND.name} | ${t('meta.siteTagline')}`;
    const desc = description || t('meta.homeDescription');
    const url = absoluteUrl(path);
    const ogImage = image ? imageUrl(image, { w: 1200, h: 630 }) : imageUrl('1788889488698-136eda40797a', { w: 1200, h: 630 });

    document.title = fullTitle;
    upsertMeta('name', 'description', desc);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    upsertLink('canonical', url);

    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:locale', lang === 'ta' ? 'ta_IN' : 'en_IN');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', desc);
    upsertMeta('name', 'twitter:image', ogImage);

    const id = 'page-jsonld';
    document.getElementById(id)?.remove();
    const blocks = (Array.isArray(schema) ? schema : [schema]).filter(Boolean);
    if (blocks.length) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      script.textContent = JSON.stringify(blocks.length === 1 ? blocks[0] : blocks);
      document.head.appendChild(script);
    }
    return () => document.getElementById(id)?.remove();
  }, [title, description, path, image, type, schema, noindex, t, lang]);
}
