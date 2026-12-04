import { useCart } from '../hooks/useCart';

export default function CartBadge() {
  const { totalCount } = useCart();

  return (
    <div className="cart-badge" aria-label={`Shopping cart with ${totalCount} items`}>
      <span className="cart-badge-label">Cart</span>
      <span className="cart-badge-count">{totalCount}</span>
    </div>
  );
}
