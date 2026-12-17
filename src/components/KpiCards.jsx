import { formatValue, formatChange } from '../utils/format';

function KpiCard({ kpi }) {
  const hasChange = typeof kpi.change === 'number';
  return (
    <div className="card kpi">
      <p className="kpi-label">{kpi.label}</p>
      <p className="kpi-value">{formatValue(kpi.value, kpi.format)}</p>
      {hasChange && (
        <p className={kpi.change < 0 ? 'neg' : 'pos'}>
          {formatChange(kpi.change, kpi.changeUnit)} vs previous period
        </p>
      )}
      {kpi.note && <p className="muted">{kpi.note}</p>}
    </div>
  );
}

export default function KpiCards({ kpis }) {
  return (
    <section className="kpi-grid" aria-label="Key figures">
      {kpis.map((k) => <KpiCard key={k.label} kpi={k} />)}
    </section>
  );
}