import { create } from 'zustand';

let counter = 0;
const timers = new Map();

/**
 * Toast notifications.
 * push({ message, tone: 'default' | 'success' | 'error', action: { label, to } })
 */
export const useToastStore = create((set, get) => ({
  toasts: [],
  push: ({ message, tone = 'default', action, duration = 4200 }) => {
    const id = ++counter;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, message, tone, action }] }));
    timers.set(
      id,
      setTimeout(() => get().dismiss(id), duration),
    );
    return id;
  },
  dismiss: (id) => {
    clearTimeout(timers.get(id));
    timers.delete(id);
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
  },
}));

export const toast = (opts) => useToastStore.getState().push(typeof opts === 'string' ? { message: opts } : opts);
