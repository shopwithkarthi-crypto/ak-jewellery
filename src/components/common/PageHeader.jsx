import Breadcrumbs from '@/components/ui/Breadcrumbs';
import Img from '@/components/ui/Img';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

/**
 * Header for inner pages. With an image, the photograph sits in the
 * signature arch on the right; without one, the title spans the page.
 */
export default function PageHeader({ title, lead, crumbs = [], image, children, className }) {
  const { t } = useTranslation();
  const items = [{ label: t('common.home'), to: '/' }, ...crumbs, { label: title }];

  return (
    <header className={cn('container-luxe pb-12 pt-8 md:pb-20 md:pt-12', className)}>
      <Breadcrumbs items={items} />
      <div className={cn('mt-8 md:mt-12', image && 'grid items-end gap-10 md:grid-cols-12')}>
        <div className={cn(image ? 'md:col-span-7' : 'max-w-4xl')}>
          <h1 className="t-display text-charcoal">{title}</h1>
          {lead && <p className="t-lead mt-6 max-w-xl text-muted">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="relative hidden aspect-[4/5] w-full max-w-sm justify-self-end md:col-span-5 md:block">
            <div className="arch absolute inset-0 bg-sand">
              <Img image={image} sizes="(min-width: 768px) 24rem, 100vw" priority />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
