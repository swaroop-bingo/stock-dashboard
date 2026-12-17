import { useState } from 'react';
import { sortTransfers, downloadCsv } from '../utils/transfers';
import { formatRupees } from '../utils/format';

const PAGE = 10;
const BADGE = { 'Move now': 'green', 'Small trial': 'amber', Watch: 'grey' };

function SortHeader({ label, sortKey, sort, onSort }) {
  const active = sort.key === sortKey;
  const ariaSort = active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
  return (
    <th scope="col" aria-sort={ariaSort} className="num">
      <button type="button" className="sort-btn" onClick={() => onSort(sortKey)}>
        {label} {active ? (sort.dir === 'asc' ? '▲' : '▼') : ''}
      </button>
    </th>
  );
}

export default function TransfersTable({ rows }) {
  const [sort, setSort] = useState({ key: 'costValueInr', dir: 'desc' });
  const [visible, setVisible] = useState(PAGE);

  const onSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'desc' }));

  const sorted = sortTransfers(rows, sort);
  const shown = sorted.slice(0, visible);

  return (
    <div>
      <div className="table-top">
        <p className="muted" aria-live="polite">Showing {shown.length} of {rows.length}</p>
        <button type="button" className="btn" onClick={() => downloadCsv(sorted)} disabled={rows.length === 0}>
          Download CSV
        </button>
      </div>

      {rows.length === 0 ? (
        <p>No transfers match these filters.</p>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Design</th>
                <th scope="col">Product group</th>
                <th scope="col">From</th>
                <th scope="col">To</th>
                <SortHeader label="Units" sortKey="units" sort={sort} onSort={onSort} />
                <SortHeader label="Cost value" sortKey="costValueInr" sort={sort} onSort={onSort} />
                <th scope="col">Confidence</th>
                <th scope="col">Why</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.design}>
                  <td>{r.design}</td>
                  <td>{r.productGroup}</td>
                  <td>{r.from}</td>
                  <td>{r.to}</td>
                  <td className="num">{r.units}</td>
                  <td className="num">{formatRupees(r.costValueInr)}</td>
                  <td><span className={`badge ${BADGE[r.confidence]}`}>{r.confidence}</span></td>
                  <td className="why">{r.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {visible < rows.length && (
        <button type="button" className="btn" onClick={() => setVisible(rows.length)}>Show more</button>
      )}
    </div>
  );
}