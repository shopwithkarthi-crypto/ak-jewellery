import { useEffect, useState } from 'react';
import { getProductBySlug, getProducts } from '@/services/productService';

/**
 * Loads a filtered product list. Previous results stay on screen while new
 * filters load, so the grid never flashes empty; skeletons show only on first load.
 */
export function useProductList(filters, preset) {
  const [state, setState] = useState({ loading: true, items: [], total: 0, base: [], loaded: false });
  const key = JSON.stringify({ filters, preset });

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true }));
    getProducts({ filters, preset }).then((res) => {
      if (!cancelled) setState({ loading: false, loaded: true, ...res });
    });
    return () => {
      cancelled = true;
    };
    // `key` captures filters and preset by value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}

export function useProduct(slug) {
  const [state, setState] = useState({ loading: true, product: null });

  useEffect(() => {
    let cancelled = false;
    setState({ loading: true, product: null });
    getProductBySlug(slug).then((product) => {
      if (!cancelled) setState({ loading: false, product });
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return state;
}
