import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * The enquiry list works like a shopping bag for an enquiry-first business.
 * Items keep a quantity and timestamp so the same store can back a checkout later.
 */
export const useEnquiryStore = create(
  persist(
    (set, get) => ({
      items: [],
      has: (id) => get().items.some((i) => i.id === id),
      add: (id) => {
        if (get().items.some((i) => i.id === id)) return false;
        set((s) => ({ items: [{ id, qty: 1, addedAt: Date.now() }, ...s.items] }));
        return true;
      },
      addMany: (ids) =>
        set((s) => {
          const existing = new Set(s.items.map((i) => i.id));
          const fresh = ids.filter((id) => !existing.has(id)).map((id) => ({ id, qty: 1, addedAt: Date.now() }));
          return { items: [...fresh, ...s.items] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    { name: 'akj-enquiry', version: 1 },
  ),
);
