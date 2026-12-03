const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const formatINR = (value) => (typeof value === 'number' ? inr.format(value) : '');

export const formatWeight = (grams) =>
  typeof grams === 'number' ? `${grams.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} g` : '';

/** "20:30" -> "8:30 pm" */
export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, '0')} ${suffix}` : `${hour} ${suffix}`;
}

/** Simple {placeholder} interpolation used by translations and message templates. */
export function interpolate(template, values = {}) {
  if (typeof template !== 'string') return template;
  return template.replace(/\{(\w+)\}/g, (_, key) => (values[key] !== undefined ? String(values[key]) : `{${key}}`));
}

export const cn = (...classes) => classes.flat().filter(Boolean).join(' ');

/** Pick the right language from a value that is either a string or { en, ta }. */
export function localize(value, lang = 'en') {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.en ?? '';
}
