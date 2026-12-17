import { useState } from 'react';
import ConfirmDialog from './ConfirmDialog';

export default function LockedPanel({ panel, isPaid, onUnlock }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <section className="card locked-panel" aria-label={panel.title}>
      <h3>{panel.title}</h3>

      <div className={isPaid ? 'panel-body' : 'panel-body blurred'} aria-hidden={!isPaid}>
        <ul>
          <li>Paithani: consider 10% off, 31 weeks of cover</li>
          <li>Lehengas: consider 15% off, 39 weeks of cover</li>
          <li>Everyday sarees: hold price</li>
        </ul>
      </div>

      {!isPaid && (
        <div className="lock-overlay">
          <span aria-hidden="true" className="lock">🔒</span>
          <button type="button" className="btn primary" onClick={() => setConfirming(true)}>
            Unlock for ₹{panel.priceInr}
          </button>
        </div>
      )}

      <ConfirmDialog
        open={confirming}
        title={`Unlock ${panel.title}?`}
        message={`This will unlock the panel for ₹${panel.priceInr}. (No real payment is taken.)`}
        confirmLabel="Confirm"
        onCancel={() => setConfirming(false)}
        onConfirm={() => { onUnlock(); setConfirming(false); }}
      />
    </section>
  );
}