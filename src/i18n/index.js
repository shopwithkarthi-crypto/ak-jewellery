import { useCallback } from 'react';
import en from './locales/en';
import ta from './locales/ta';
import { useLanguageStore } from '@/store/useLanguageStore';
import { interpolate, localize } from '@/utils/format';

/**
 * Lightweight i18n layer. The API (t, lang, setLang) mirrors common libraries,
 * so it can be swapped for i18next later without touching components.
 */
export const LANGUAGES = [
  { code: 'en', label: 'English', htmlLang: 'en-IN' },
  { code: 'ta', label: 'தமிழ்', htmlLang: 'ta' },
];

const DICTIONARIES = { en, ta };

const lookup = (dict, key) => key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict);

export function translate(lang, key, values) {
  let value = lookup(DICTIONARIES[lang], key);
  if (value === undefined) value = lookup(en, key);
  if (value === undefined) {
    if (import.meta.env.DEV) console.warn(`[i18n] Missing translation key: ${key}`);
    return key;
  }
  return typeof value === 'string' ? interpolate(value, values) : value;
}

export function useTranslation() {
  const lang = useLanguageStore((s) => s.lang);
  const setLang = useLanguageStore((s) => s.setLang);
  const t = useCallback((key, values) => translate(lang, key, values), [lang]);
  const l = useCallback((value) => localize(value, lang), [lang]);
  return { t, l, lang, setLang };
}
