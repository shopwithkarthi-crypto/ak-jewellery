import PageHeader from '@/components/common/PageHeader';
import { useSeo } from '@/hooks/useSeo';
import { BRAND, BUSINESS } from '@/constants/business';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';

/** Last review date of the template text. Update when the policy changes. */
const UPDATED = '2026-12-01';

const PAGES = {
  privacy: { titleKey: 'legal.privacyTitle', sectionsKey: 'legal.privacy', path: ROUTES.privacy },
  terms: { titleKey: 'legal.termsTitle', sectionsKey: 'legal.terms', path: ROUTES.terms },
};

/** Privacy policy and terms. Both are templates and say so until reviewed. */
export default function LegalPage({ kind = 'privacy' }) {
  const { t, lang } = useTranslation();
  const page = PAGES[kind];
  const title = t(page.titleKey);
  const sections = t(page.sectionsKey);
  const updated = new Date(`${UPDATED}T00:00:00`).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  useSeo({ title, description: `${title}: ${BRAND.name}`, path: page.path });

  return (
    <>
      <PageHeader title={title} lead={t('legal.updated', { date: updated })} />
      <div className="container-luxe pb-24 md:pb-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label={title} className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-8 space-y-3 text-sm">
              {sections.map((section, i) => (
                <li key={section.title}>
                  <a href={`#section-${i + 1}`} className="link-line text-muted hover:text-charcoal">
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-2xl lg:col-span-8 lg:col-start-5">
            <p className="border-l-2 border-antique bg-surface px-5 py-4 text-sm leading-relaxed text-muted">{t('legal.draftNote')}</p>
            <div className="mt-12 space-y-12">
              {sections.map((section, i) => (
                <section key={section.title} id={`section-${i + 1}`} aria-labelledby={`section-${i + 1}-title`} className="scroll-mt-28">
                  <h2 id={`section-${i + 1}-title`} className="t-title text-charcoal">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-[1rem] leading-relaxed text-muted">{section.text}</p>
                </section>
              ))}
            </div>
            <p className="mt-16 border-t border-line pt-6 text-sm text-muted">
              {BRAND.name} ·{' '}
              <a href={`mailto:${BUSINESS.email}`} className="link-line text-charcoal">
                {BUSINESS.email}
              </a>{' '}
              ·{' '}
              <a href={BUSINESS.phoneHref} className="link-line text-charcoal">
                {BUSINESS.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
