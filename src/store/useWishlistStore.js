import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** Saved product ids, persisted on this device. */
export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],
      has: (id) => get().ids.includes(id),
      toggle: (id) => {
        const exists = get().ids.includes(id);
        set((s) => ({ ids: exists ? s.ids.filter((x) => x !== id) : [id, ...s.ids] }));
        return !exists;
      },
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      clear: () => set({ ids: [] }),
    }),
    { name: 'akj-wishlist', version: 1 },
  ),
);
