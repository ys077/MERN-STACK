import { useCart } from '../hooks/useCart';
import { formatINR } from '../utils/formatCurrency';

export default function CartItem({ item }) {
  const { addItem, decreaseItem, removeItem } = useCart();

  return (
    <li className="cart-item">
      <div className="cart-item-info">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-unit">{formatINR(item.price)} each</p>
      </div>

      <div className="cart-item-controls">
        <div className="qty-stepper" role="group" aria-label={`Quantity for ${item.name}`}>
          <button
            type="button"
            className="qty-btn"
            onClick={() => decreaseItem(item.id)}
            aria-label={`Decrease quantity of ${item.name}`}
          >
            -
          </button>
          <span className="qty-value" aria-live="polite">
            {item.quantity}
          </span>
          <button
            type="button"
            className="qty-btn"
            onClick={() => addItem(item)}
            aria-label={`Increase quantity of ${item.name}`}
          >
            +
          </button>
        </div>

        <span className="cart-item-total">{formatINR(item.price * item.quantity)}</span>

        <button
          type="button"
          className="btn-remove-item"
          onClick={() => removeItem(item.id)}
          aria-label={`Remove ${item.name} from cart`}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
