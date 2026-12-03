import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialLang = () => {
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ta')) return 'ta';
  return 'en';
};

/** Selected language, persisted in localStorage. */
export const useLanguageStore = create(
  persist(
    (set) => ({
      lang: initialLang(),
      setLang: (lang) => set({ lang }),
      toggle: () => set((s) => ({ lang: s.lang === 'en' ? 'ta' : 'en' })),
    }),
    { name: 'akj-language', version: 1 },
  ),
);
