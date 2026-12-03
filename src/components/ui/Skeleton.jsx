import { cn } from '@/utils/format';
import { useTranslation } from '@/i18n';

/** Shared column layouts for product grids and their skeletons. */
export const GRID_COLUMNS = {
  4: 'lg:grid-cols-3 xl:grid-cols-4',
  3: 'lg:grid-cols-3',
  sidebar: 'md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3',
};

function LoadingLabel() {
  const { t } = useTranslation();
  return <span className="sr-only">{t('common.loading')}</span>;
}

export function Skeleton({ className }) {
  return <div className={cn('skeleton', className)} aria-hidden="true" />;
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden="true">
      <Skeleton className="aspect-[4/5] w-full" />
      <Skeleton className="mt-4 h-3 w-1/3" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-3 h-3 w-1/2" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8, columns = 4, className }) {
  return (
    <div className={cn('grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6', GRID_COLUMNS[columns], className)} role="status">
      <LoadingLabel />
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="container-luxe grid gap-10 pb-20 pt-8 lg:grid-cols-12 lg:gap-16" role="status">
      <LoadingLabel />
      <Skeleton className="aspect-[4/5] w-full lg:col-span-7" />
      <div className="lg:col-span-5">
        <Skeleton className="h-3 w-1/4" />
        <Skeleton className="mt-5 h-12 w-4/5" />
        <Skeleton className="mt-4 h-4 w-1/3" />
        <Skeleton className="mt-10 h-24 w-full" />
        <Skeleton className="mt-6 h-12 w-full" />
        <Skeleton className="mt-3 h-12 w-full" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="container-luxe min-h-[70vh] pb-20 pt-16" role="status">
      <LoadingLabel />
      <Skeleton className="h-4 w-32" />
      <Skeleton className="mt-6 h-16 w-2/3" />
      <Skeleton className="mt-6 h-4 w-1/2" />
      <ProductGridSkeleton className="mt-16" count={4} />
    </div>
  );
}
