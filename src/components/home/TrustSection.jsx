import { useRef } from 'react';
import { Gem, Headset, LockKeyhole, Receipt, ShieldCheck } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import { gsap, useGSAP } from '@/lib/gsap';
import { TRUST_ITEMS } from '@/data/story';
import { CLAIMS } from '@/constants/business';
import { MQ } from '@/constants/theme';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

const ICONS = { ShieldCheck, Receipt, Gem, LockKeyhole, Headset };

/** Only claims the business has switched on are shown. */
const ITEMS = TRUST_ITEMS.filter((item) => !item.claim || CLAIMS[item.claim]);
const LG_COLS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5' };

export default function TrustSection() {
  const root = useRef(null);
  const { t, l } = useTranslation();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.anyMotion, () => {
        gsap.from('[data-trust]', {
          opacity: 0,
          y: 28,
          duration: 1.1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-trust-list]', start: 'top 85%' },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="trust-title" className="section-y border-t border-line bg-surface">
      <div className="container-luxe">
        <SectionHeading id="trust-title" title={t('trust.title')} intro={t('trust.intro')} />

        <ul data-trust-list className={cn('mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:mt-16', LG_COLS[ITEMS.length])}>
          {ITEMS.map((item) => {
            const Icon = ICONS[item.icon] ?? ShieldCheck;
            return (
              <li key={item.id} data-trust className="flex flex-col bg-surface p-7 sm:max-lg:last:odd:col-span-2 lg:p-8">
                <Icon className="size-7 text-antique" strokeWidth={1.25} aria-hidden="true" />
                <h3 className="t-title mt-8 text-charcoal">{l(item.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{l(item.text)}</p>
              </li>
            );
          })}
        </ul>

        {CLAIMS.bisHallmark && (
          <aside className="mt-10 grid gap-4 border-l-2 border-antique pl-6 md:grid-cols-12 md:gap-10" aria-labelledby="huid-title">
            <h3 id="huid-title" className="font-display text-2xl leading-tight text-charcoal md:col-span-4">
              {t('trust.huidTitle')}
            </h3>
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted md:col-span-8">{t('trust.huidText')}</p>
          </aside>
        )}
      </div>
    </section>
  );
}
