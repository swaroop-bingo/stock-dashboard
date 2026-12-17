export const formatRupees = (v) => `₹${v.toLocaleString('en-IN')}`;

export const formatInr = (v) => {
  if (v >= 1e7) return `₹${(v / 1e7).toFixed(2)} Cr`;
  if (v >= 1e5) return `₹${(v / 1e5).toFixed(1)} L`;
  return formatRupees(v);
};

export const formatPercent = (v) => `${(v * 100).toFixed(1)}%`;

export const formatValue = (value, format) =>
  format === 'percent' ? formatPercent(value) : formatInr(value);

export const formatChange = (change, unit) => {
  const sign = change < 0 ? '−' : '+';
  const abs = Math.abs(change);
  return unit === 'points' ? `${sign}${abs} points` : `${sign}${abs}%`;
};