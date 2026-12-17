import { useState } from 'react';
import { STORE_COLORS } from '../utils/colors';
import { coverStatus } from '../utils/transfers';

const W = 720, ROW = 44, PAD = { left: 130, right: 20, top: 10, bottom: 30 };

export default function WeeksOfCoverChart({ groups, stores, selectedStore }) {
  const [tip, setTip] = useState(null);
  if (groups.length === 0) return <p className="muted">No product groups to show.</p>;

  const H = PAD.top + groups.length * ROW + PAD.bottom;
  const max = Math.max(...groups.flatMap((g) => Object.values(g.weeksOfCover)));
  const xMax = Math.ceil(max / 10) * 10;
  const x = (w) => PAD.left + (w / xMax) * (W - PAD.left - PAD.right);
  const ticks = Array.from({ length: xMax / 10 + 1 }, (_, i) => i * 10);

  return (
    <div className="chart-wrap">
      <ul className="legend">
        {stores.map((s) => (
          <li key={s}><span className="dot" style={{ background: STORE_COLORS[s] }} />{s}</li>
        ))}
        <li><span className="band-key" />Healthy range</li>
      </ul>

      <div className="svg-holder">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Weeks of cover by product group and store">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={PAD.top} y2={H - PAD.bottom} stroke="#e5e7eb" />
              <text x={x(t)} y={H - 10} textAnchor="middle" fontSize="12" fill="#4b5563">{t}</text>
            </g>
          ))}
          <text x={W - PAD.right} y={H - 0} textAnchor="end" fontSize="11" fill="#4b5563">weeks of cover</text>

          {groups.map((g, i) => {
            const cy = PAD.top + i * ROW + ROW / 2;
            return (
              <g key={g.name}>
                <text x={PAD.left - 10} y={cy + 4} textAnchor="end" fontSize="13" fill="#111827">{g.name}</text>
                <rect x={x(g.shortLimit)} y={cy - 12} width={x(g.longLimit) - x(g.shortLimit)} height={24} rx="4" fill="#d1d5db" opacity="0.7" />
                {stores.map((s) => {
                  const weeks = g.weeksOfCover[s];
                  const faded = selectedStore && selectedStore !== s;
                  const show = () => setTip({ store: s, weeks, status: coverStatus(weeks, g), group: g.name, cx: x(weeks), cy });
                  return (
                    <circle
                      key={s}
                      cx={x(weeks)}
                      cy={cy}
                      r={faded ? 5 : 7}
                      fill={STORE_COLORS[s]}
                      stroke="#fff"
                      strokeWidth="1.5"
                      opacity={faded ? 0.2 : 1}
                      tabIndex={0}
                      aria-label={`${g.name}, ${s}: ${weeks} weeks, ${coverStatus(weeks, g)}`}
                      onMouseEnter={show}
                      onMouseLeave={() => setTip(null)}
                      onFocus={show}
                      onBlur={() => setTip(null)}
                      onClick={show}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>

        {tip && (
          <div className="tooltip" style={{ left: `${(tip.cx / W) * 100}%`, top: `${(tip.cy / H) * 100}%` }}>
            <strong>{tip.store}</strong><br />
            {tip.weeks} weeks · {tip.status}
          </div>
        )}
      </div>
    </div>
  );
}