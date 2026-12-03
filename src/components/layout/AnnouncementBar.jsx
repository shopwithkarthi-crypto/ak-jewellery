import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Phone } from 'lucide-react';
import { BUSINESS, CLAIMS } from '@/constants/business';
import { useTranslation } from '@/i18n';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/** Slim top bar. On small screens one message is shown at a time. */
export default function AnnouncementBar() {
  const { t } = useTranslation();
  const reduced = useReducedMotionPreference();
  const messages = [CLAIMS.bisHallmark && t('announcement.bis'), t('announcement.craft'), t('announcement.location')].filter(Boolean);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4500);
    return () => clearInterval(id);
  }, [messages.length, reduced]);

  return (
    <div className="relative z-[55] bg-burgundy text-ivory/85">
      <div className="container-luxe flex h-9 items-center justify-between gap-6 text-[0.8125rem] tracking-[0.02em]">
        <ul className="hidden items-center gap-8 md:flex">
          {messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <div className="relative h-5 flex-1 overflow-hidden md:hidden" aria-live="off">
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={index}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 truncate leading-5"
            >
              {messages[index % messages.length]}
            </m.p>
          </AnimatePresence>
        </div>
        <a href={BUSINESS.phoneHref} className="inline-flex shrink-0 items-center gap-2 transition-colors hover:text-gold-light">
          <Phone className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span className="hidden sm:inline">{t('announcement.call', { phone: BUSINESS.phone })}</span>
          <span className="sm:hidden">{BUSINESS.phone}</span>
        </a>
      </div>
    </div>
  );
}
