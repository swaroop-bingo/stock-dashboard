import { useEffect, useState } from 'react';

export function useDashboardData() {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    fetch('/stock_dashboard.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => setState({ data: null, loading: false, error: err.message }));
  }, []);

  return state;
}