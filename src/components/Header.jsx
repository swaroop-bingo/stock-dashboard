export default function Header({ isPaid, onTogglePaid }) {
  return (
    <header className="header">
      <div className="header-row">
        <h1>Stock, price and supplier decisions</h1>
        <label className="toggle">
          <input type="checkbox" checked={isPaid} onChange={onTogglePaid} />
          isPaid (test)
        </label>
      </div>
      <p className="banner">This page uses sample data.</p>
    </header>
  );
}