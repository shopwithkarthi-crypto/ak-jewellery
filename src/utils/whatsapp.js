import { BUSINESS } from '@/constants/business';

/** Build a wa.me deep link with a pre-filled message. */
export function whatsappUrl(message, number = BUSINESS.whatsappNumber) {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${number}${text}`;
}

/** Open WhatsApp in a new tab (falls back to same-tab navigation if blocked). */
export function openWhatsApp(message) {
  const url = whatsappUrl(message);
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = url;
}
