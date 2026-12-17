import { CONFIDENCES } from '../utils/transfers';

function Select({ id, label, value, options, onChange }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export default function FilterBar({ filters, setFilter, clear, groups, stores }) {
  return (
    <div className="filter-bar">
      <Select id="group" label="Product group" value={filters.group} options={groups} onChange={(v) => setFilter('group', v)} />
      <Select id="store" label="Store" value={filters.store} options={stores} onChange={(v) => setFilter('store', v)} />
      <Select id="confidence" label="Confidence" value={filters.confidence} options={CONFIDENCES} onChange={(v) => setFilter('confidence', v)} />
      <button type="button" className="link-btn" onClick={clear}>Clear filters</button>
    </div>
  );
}