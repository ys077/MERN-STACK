import { useCart } from '../hooks/useCart';
import CartItem from './CartItem';

export default function Cart() {
  const { items, totalCount, clearCart } = useCart();

  return (
    <section className="cart-panel" aria-labelledby="cart-heading">
      <div className="cart-panel-header">
        <h2 id="cart-heading" className="section-heading">
          Your Cart ({totalCount})
        </h2>
        {items.length > 0 && (
          <button type="button" className="btn-clear-cart" onClick={clearCart}>
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="cart-empty" role="status">
          <p className="cart-empty-title">Your cart is empty</p>
          <p className="cart-empty-sub">Add products from the store to review them here.</p>
        </div>
      ) : (
        <ul className="cart-items-list">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
      )}
    </section>
  );
}
