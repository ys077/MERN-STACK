import CartBadge from './CartBadge';

export default function Header() {
  return (
    <header className="store-header">
      <div className="store-header-inner">
        <div>
          <p className="store-eyebrow">Tech Essentials</p>
          <h1 className="store-title">Desk &amp; Audio Store</h1>
        </div>
        <CartBadge />
      </div>
    </header>
  );
}
