import { Link } from 'react-router';
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/Icons';
import { BRAND, BUSINESS, fullAddress, mapsDirectionsUrl } from '@/constants/business';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { cn, formatTime } from '@/utils/format';
import { whatsappUrl } from '@/utils/whatsapp';

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

/** Today's weekday in India, so the highlighted row is right for visitors abroad too. */
function todayInIndia() {
  const name = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Asia/Kolkata' }).format(new Date());
  return name.slice(0, 3).toLowerCase();
}

/** Opening hours as a definition list, with today's row marked. */
export function OpeningHours({ tone = 'dark', className }) {
  const { t } = useTranslation();
  const today = DAY_KEYS.includes(todayInIndia()) ? todayInIndia() : null;
  return (
    <dl className={cn('space-y-2 text-sm', className)}>
      {BUSINESS.hours.map((row) => {
        const isToday = today && row.days.includes(today);
        return (
          <div key={row.label} className="flex justify-between gap-6">
            <dt className={cn(tone === 'light' ? 'text-ivory/70' : 'text-muted', isToday && (tone === 'light' ? 'text-ivory' : 'text-charcoal'))}>
              {t(`days.${row.label}`)}
            </dt>
            <dd className={cn('tabular-nums', tone === 'light' ? 'text-ivory' : 'text-charcoal', isToday && 'font-medium')}>
              {t('showroom.hoursRange', { open: formatTime(row.open), close: formatTime(row.close) })}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Google Maps embed when configured, otherwise a clearly marked placeholder. */
export function MapEmbed({ className }) {
  const { t } = useTranslation();
  if (BUSINESS.mapEmbedUrl) {
    return (
      <div className={cn('relative overflow-hidden bg-sand', className)}>
        <iframe
          src={BUSINESS.mapEmbedUrl}
          title={`${BRAND.name}: ${t('showroom.mapPlaceholder')}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[35%]"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div
      className={cn(
        'relative grid place-items-center overflow-hidden bg-sand bg-[radial-gradient(circle_at_1px_1px,rgb(36_33_36/0.09)_1px,transparent_0)] bg-[size:18px_18px] p-8 text-center',
        className,
      )}
    >
      <div className="max-w-xs">
        <MapPin className="mx-auto size-7 text-antique" strokeWidth={1.25} aria-hidden="true" />
        <p className="mt-4 font-display text-xl text-charcoal">{t('showroom.mapPlaceholder')}</p>
        <p className="mt-2 text-sm text-muted">{t('showroom.mapPlaceholderText')}</p>
        <a href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="link-line-static mt-4 inline-block text-sm font-medium text-burgundy">
          {t('showroom.openMaps')}
        </a>
      </div>
    </div>
  );
}

/** Address, contact lines, opening hours and the visit actions. */
export default function ShowroomDetails({ showBook = true, className }) {
  const { t } = useTranslation();
  return (
    <div className={cn('space-y-9', className)}>
      <div>
        <h3 className="t-label flex items-center gap-2 text-gold-ink">
          <MapPin className="size-4" strokeWidth={1.5} aria-hidden="true" />
          {t('showroom.address')}
        </h3>
        <address className="mt-3 not-italic leading-relaxed text-charcoal">
          {BRAND.name}
          <br />
          {fullAddress()}
        </address>
      </div>

      <div>
        <h3 className="t-label flex items-center gap-2 text-gold-ink">
          <Clock className="size-4" strokeWidth={1.5} aria-hidden="true" />
          {t('showroom.hours')}
        </h3>
        <OpeningHours className="mt-3 max-w-xs" />
      </div>

      <div>
        <h3 className="t-label text-gold-ink">{t('showroom.contact')}</h3>
        <ul className="mt-3 space-y-2 text-charcoal">
          <li className="flex items-center gap-3">
            <Phone className="size-4 text-antique" strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">{t('showroom.call')}: </span>
            <a href={BUSINESS.phoneHref} className="link-line">
              {BUSINESS.phone}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="size-4 text-antique" strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">{t('showroom.email')}: </span>
            <a href={`mailto:${BUSINESS.email}`} className="link-line break-all">
              {BUSINESS.email}
            </a>
          </li>
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        <a href={mapsDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
          <Navigation className="size-4" strokeWidth={1.5} aria-hidden="true" />
          {t('showroom.directions')}
        </a>
        <a href={whatsappUrl(t('whatsapp.msgVisit'))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
          <WhatsAppIcon width={16} height={16} />
          {t('showroom.whatsapp')}
        </a>
        {showBook && (
          <Link to={ROUTES.appointment} className="btn btn-outline btn-sm">
            {t('showroom.book')}
          </Link>
        )}
      </div>
    </div>
  );
}
