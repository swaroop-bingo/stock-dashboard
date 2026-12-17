import { useMemo, useState } from 'react';
import { useDashboardData } from './hooks/useDashboardData';
import { useFilters } from './hooks/useFilters';
import { filterTransfers, summarise, summaryText } from './utils/transfers';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import KpiCards from './components/KpiCards';
import Tabs from './components/Tabs';
import WeeksOfCoverChart from './components/WeeksOfCoverChart';
import ShareChart from './components/ShareChart';
import TransfersTable from './components/TransfersTable';
import LockedPanel from './components/LockedPanel';

export default function App() {
  const { data, loading, error } = useDashboardData();
  const { filters, setFilter, clear } = useFilters();
  const [tab, setTab] = useState('Stock');
  const [isPaid, setIsPaid] = useState(false);

  const rows = useMemo(
    () => (data ? filterTransfers(data.transfers, filters) : []),
    [data, filters]
  );

  if (loading) return <p className="state" role="status">Loading dashboard…</p>;
  if (error) return <p className="state error" role="alert">Could not load data: {error}</p>;

  const groups = data.productGroups.filter((g) => !filters.group || g.name === filters.group);

  return (
    <div className="page">
      <Header isPaid={isPaid} onTogglePaid={() => setIsPaid((p) => !p)} />
      <FilterBar
        filters={filters}
        setFilter={setFilter}
        clear={clear}
        groups={data.productGroups.map((g) => g.name)}
        stores={data.stores}
      />
      <KpiCards kpis={data.kpis} />
      <Tabs active={tab} onChange={setTab} />

      <div id="tab-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab !== 'Stock' ? (
          <p className="card">Coming soon</p>
        ) : (
          <>
            <p className="summary" aria-live="polite">{summaryText(summarise(rows))}</p>

            <div className="chart-grid">
              <section className="card">
                <h2>Weeks of cover</h2>
                <WeeksOfCoverChart groups={groups} stores={data.stores} selectedStore={filters.store} />
              </section>
              <section className="card">
                <h2>Share of stock and sales</h2>
                <ShareChart shares={data.storeShares} />
              </section>
            </div>

            <section className="card">
              <h2>Suggested transfers</h2>
              <TransfersTable rows={rows} />
            </section>

            <LockedPanel panel={data.lockedPanel} isPaid={isPaid} onUnlock={() => setIsPaid(true)} />
          </>
        )}
      </div>
    </div>
  );
}