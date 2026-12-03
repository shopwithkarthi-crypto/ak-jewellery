import { useId, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FILTER_GROUPS } from '@/constants/catalog';
import { CATEGORIES } from '@/data/categories';
import { COLLECTIONS } from '@/data/collections';
import { facetCounts } from '@/utils/filters';
import { useTranslation } from '@/i18n';
import { cn } from '@/utils/format';

/** Resolves a group's options to { value, label } with live counts. */
export function useFilterOptions(baseProducts, filters, hidden = []) {
  const { t, l } = useTranslation();
  return useMemo(
    () =>
      FILTER_GROUPS.filter((g) => !hidden.includes(g.id)).map((group) => {
        const raw =
          group.source === 'categories'
            ? CATEGORIES.map((c) => ({ value: c.slug, label: l(c.name) }))
            : group.source === 'collections'
              ? COLLECTIONS.map((c) => ({ value: c.slug, label: l(c.name) }))
              : group.options.map((o) => ({ value: o.value, label: t(o.key) }));
        const counts = facetCounts(baseProducts, filters, group.id, raw);
        const options = raw.map((o) => ({ ...o, count: counts[o.value] || 0 })).filter((o) => o.count > 0 || filters[group.id].includes(o.value));
        return { id: group.id, title: t(group.key), options };
      }),
    [baseProducts, filters, hidden, t, l],
  );
}

function FilterGroup({ group, selected, onToggle, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen || selected.length > 0);
  const id = useId();
  if (!group.options.length) return null;
  return (
    <fieldset className="border-b border-line py-1">
      <legend className="w-full">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${id}-options`}
          className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-charcoal"
        >
          <span>
            {group.title}
            {selected.length > 0 && <span className="ml-2 text-gold-ink">({selected.length})</span>}
          </span>
          <ChevronDown className={cn('size-4 text-muted transition-transform duration-300', open && 'rotate-180')} aria-hidden="true" />
        </button>
      </legend>
      <ul id={`${id}-options`} hidden={!open} className="space-y-1 pb-4">
        {group.options.map((o) => {
          const checked = selected.includes(o.value);
          return (
            <li key={o.value}>
              <label className="flex min-h-9 cursor-pointer items-center gap-3 text-sm text-charcoal">
                <input type="checkbox" checked={checked} onChange={() => onToggle(group.id, o.value)} className="size-4 shrink-0 accent-burgundy" />
                <span className="flex-1">{o.label}</span>
                <span className="t-caption tabular-nums text-muted">{o.count}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

/** Filter panel used in the desktop sidebar and the mobile drawer. */
export default function ProductFilters({ groups, filters, onToggle, className }) {
  return (
    <div className={className}>
      {groups.map((group, i) => (
        <FilterGroup key={group.id} group={group} selected={filters[group.id]} onToggle={onToggle} defaultOpen={i < 3} />
      ))}
    </div>
  );
}
