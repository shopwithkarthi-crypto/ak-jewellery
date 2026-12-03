import { Link } from 'react-router';
import { ArchMark } from '@/components/common/Logo';
import { useSeo } from '@/hooks/useSeo';
import { CATEGORIES } from '@/data/categories';
import { ROUTES } from '@/constants/routes';
import { useTranslation } from '@/i18n';

export default function NotFoundPage() {
  const { t, l } = useTranslation();
  useSeo({ title: t('notFound.title'), noindex: true });

  return (
    <section aria-labelledby="notfound-title" className="container-luxe flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <div className="relative">
        <ArchMark className="h-40 w-auto text-champagne/60" strokeWidth={0.8} />
        <span className="t-numeral absolute inset-x-0 bottom-3 text-4xl text-antique" aria-hidden="true">
          404
        </span>
      </div>
      <h1 id="notfound-title" className="t-heading mt-10 max-w-2xl text-charcoal">
        {t('notFound.title')}
      </h1>
      <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">{t('notFound.text')}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link to={ROUTES.home} className="btn btn-primary">
          {t('notFound.home')}
        </Link>
        <Link to={ROUTES.allJewellery} className="btn btn-outline">
          {t('notFound.browse')}
        </Link>
      </div>
      <ul className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
        {CATEGORIES.slice(0, 6).map((c) => (
          <li key={c.slug}>
            <Link to={ROUTES.category(c.slug)} className="link-line text-muted hover:text-charcoal">
              {l(c.name)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
