import { create } from 'zustand';

/** Transient UI state shared across the layout (overlays, drawers, context). */
export const useUIStore = create((set) => ({
  menuOpen: false,
  searchOpen: false,
  enquiryOpen: false,
  quickViewSlug: null,
  /** Product currently being viewed, so the floating WhatsApp button can offer a product enquiry. */
  activeProduct: null,

  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setEnquiryOpen: (enquiryOpen) => set({ enquiryOpen }),
  openQuickView: (slug) => set({ quickViewSlug: slug }),
  closeQuickView: () => set({ quickViewSlug: null }),
  setActiveProduct: (activeProduct) => set({ activeProduct }),
  closeAll: () => set({ menuOpen: false, searchOpen: false, enquiryOpen: false, quickViewSlug: null }),
}));
