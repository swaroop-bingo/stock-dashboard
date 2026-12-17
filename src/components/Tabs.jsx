const TABS = ['Stock', 'Price', 'Suppliers', 'Exports'];

export default function Tabs({ active, onChange }) {
  const onKeyDown = (e) => {
    const i = TABS.indexOf(active);
    if (e.key === 'ArrowRight') onChange(TABS[(i + 1) % TABS.length]);
    if (e.key === 'ArrowLeft') onChange(TABS[(i - 1 + TABS.length) % TABS.length]);
  };
  return (
    <div role="tablist" aria-label="Sections" className="tabs" onKeyDown={onKeyDown}>
      {TABS.map((t) => (
        <button
          key={t}
          role="tab"
          id={`tab-${t}`}
          aria-selected={active === t}
          aria-controls="tab-panel"
          tabIndex={active === t ? 0 : -1}
          className={active === t ? 'tab active' : 'tab'}
          onClick={() => onChange(t)}
          ref={(el) => active === t && el && document.activeElement?.getAttribute('role') === 'tab' && el.focus()}
        >
          {t}
        </button>
      ))}
    </div>
  );
}