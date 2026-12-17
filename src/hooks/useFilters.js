import { useEffect, useState } from 'react';

const EMPTY = { group: '', store: '', confidence: '' };

const readUrl = () => {
  const p = new URLSearchParams(window.location.search);
  return {
    group: p.get('group') || '',
    store: p.get('store') || '',
    confidence: p.get('confidence') || '',
  };
};

export function useFilters() {
  const [filters, setFilters] = useState(readUrl);

  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => v && params.set(k, v));
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  }, [filters]);

  const setFilter = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  const clear = () => setFilters(EMPTY);
  const hasFilters = Object.values(filters).some(Boolean);

  return { filters, setFilter, clear, hasFilters };
}