import { Link } from 'react-router';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '@/components/common/Logo';
import { WhatsAppIcon, InstagramIcon, FacebookIcon, YouTubeIcon } from '@/components/ui/Icons';
import { FOOTER_NAV } from '@/constants/navigation';
import { BRAND, BUSINESS, SHOW_SAMPLE_NOTICE, fullAddress } from '@/constants/business';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';
import { whatsappUrl } from '@/utils/whatsapp';

const SOCIAL = [
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'facebook', label: 'Facebook', Icon: FacebookIcon },
  { key: 'youtube', label: 'YouTube', Icon: YouTubeIcon },
];

function FooterColumn({ title, links }) {
  const { t } = useTranslation();
  return (
    <div>
      <h2 className="t-label text-champagne">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.key}>
            <Link to={link.to} className="link-line text-ivory/75 transition-colors hover:text-ivory">
              {t(link.key)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { t } = useTranslation();
  const socials = SOCIAL.filter((s) => BUSINESS.social[s.key]);

  return (
    <footer className="relative bg-burgundy-ink text-ivory">
      <div aria-hidden="true" className="rule-gold" />
      <div className="container-luxe grid gap-14 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" showTagline />
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/75">{t('footer.about')}</p>
          <a
            href={whatsappUrl(t('whatsapp.msgGeneral'))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light btn-sm mt-8"
          >
            <WhatsAppIcon width={16} height={16} />
            {t('footer.whatsappCta')}
          </a>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-ivory/55">{t('footer.newsletterNote')}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          <FooterColumn title={t('footer.collections')} links={FOOTER_NAV.collections} />
          <FooterColumn title={t('footer.quickLinks')} links={FOOTER_NAV.quickLinks} />
          <FooterColumn title={t('footer.support')} links={FOOTER_NAV.support} />
        </div>

        <div className="lg:col-span-3">
          <h2 className="t-label text-champagne">{t('showroom.contact')}</h2>
          <ul className="mt-5 space-y-4 text-sm text-ivory/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden="true" />
              <Link to={ROUTES.contact} className="link-line hover:text-ivory">
                {fullAddress()}
              </Link>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden="true" />
              <a href={BUSINESS.phoneHref} className="link-line hover:text-ivory">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden="true" />
              <a href={`mailto:${BUSINESS.email}`} className="link-line break-all hover:text-ivory">
                {BUSINESS.email}
              </a>
            </li>
          </ul>
          {socials.length > 0 && (
            <>
              <h2 className="t-label mt-8 text-champagne">{t('footer.follow')}</h2>
              <ul className="mt-4 flex gap-2">
                {socials.map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a
                      href={BUSINESS.social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-10 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-champagne hover:text-champagne"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className="border-t border-silver/15">
        <div className="container-luxe flex flex-col gap-3 py-6 pb-24 text-xs text-ivory/55 sm:pb-6 sm:pr-24 md:flex-row md:items-center md:justify-between">
          <p>{t('footer.rights', { year: new Date().getFullYear(), brand: BRAND.name })}</p>
          {SHOW_SAMPLE_NOTICE && (
            <p className="md:text-right">
              {t('common.sampleDataNotice')} {t('common.photoCredit')}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
