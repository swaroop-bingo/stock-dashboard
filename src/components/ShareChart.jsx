import { formatPercent } from '../utils/format';

function Bar({ label, value, className }) {
  return (
    <div className="bar-row">
      <span className="bar-label">{label}</span>
      <div className="bar-track">
        <div className={`bar ${className}`} style={{ width: `${value * 100}%` }} />
      </div>
      <span className="bar-value">{formatPercent(value)}</span>
    </div>
  );
}

export default function ShareChart({ shares }) {
  return (
    <div>
      {shares.map((s) => (
        <div key={s.store} className="share-group">
          <h4>{s.store}</h4>
          <Bar label="Stock" value={s.stockShare} className="bar-stock" />
          <Bar label="Sales" value={s.salesShare} className="bar-sales" />
        </div>
      ))}
    </div>
  );
}