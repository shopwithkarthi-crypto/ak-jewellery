import ProductCard from './ProductCard';
import { GRID_COLUMNS } from '@/components/ui/Skeleton';
import { cn } from '@/utils/format';

/** columns: 4 (full width), 3, or 'sidebar' (sits next to the filter column). */
export default function ProductGrid({ products, columns = 4, busy = false, className, sizes }) {
  return (
    <div
      aria-busy={busy || undefined}
      className={cn(
        'grid grid-cols-2 gap-x-4 gap-y-12 transition-opacity duration-300 sm:gap-x-6',
        GRID_COLUMNS[columns],
        busy && 'opacity-60',
        className,
      )}
    >
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} sizes={sizes} priority={i < 2} />
      ))}
    </div>
  );
}
