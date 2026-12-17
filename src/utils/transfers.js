import { formatRupees } from './format';

export const CONFIDENCES = ['Move now', 'Small trial', 'Watch'];

export function filterTransfers(transfers, { group, store, confidence }) {
  return transfers.filter(
    (t) =>
      (!group || t.productGroup === group) &&
      (!store || t.from === store || t.to === store) &&
      (!confidence || t.confidence === confidence)
  );
}

export function sortTransfers(rows, { key, dir }) {
  const sign = dir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => (a[key] - b[key]) * sign);
}

export function summarise(rows) {
  return {
    units: rows.reduce((sum, r) => sum + r.units, 0),
    designs: new Set(rows.map((r) => r.design)).size,
    moveNow: rows.filter((r) => r.confidence === 'Move now').length,
  };
}

export function summaryText({ units, designs, moveNow }) {
  if (designs === 0) return 'No transfers match these filters.';
  return `The rules suggest moving ${units} units across ${designs} designs, of which ${moveNow} are ready to move now.`;
}

export function coverStatus(weeks, group) {
  if (weeks < group.shortLimit) return 'Short';
  if (weeks >= group.longLimit) return 'Long';
  return 'Healthy';
}

const escapeCsv = (v) => `"${String(v).replace(/"/g, '""')}"`;

export function downloadCsv(rows) {
  const header = ['Design', 'Product group', 'From', 'To', 'Units', 'Cost value (INR)', 'Confidence', 'Why'];
  const lines = rows.map((r) =>
    [r.design, r.productGroup, r.from, r.to, r.units, r.costValueInr, r.confidence, r.why]
      .map(escapeCsv)
      .join(',')
  );
  // \uFEFF (BOM) makes Excel read the file as UTF-8
  const csv = '\uFEFF' + [header.map(escapeCsv).join(','), ...lines].join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'suggested-transfers.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export { formatRupees };