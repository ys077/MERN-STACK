import { useCart } from '../hooks/useCart';
import { formatINR } from '../utils/formatCurrency';

export default function ProductCard({ product }) {
  const { items, addItem } = useCart();
  const inCartItem = items.find((item) => item.id === product.id);

  return (
    <article className="store-product-card">
      <img src={product.image} alt={product.name} className="store-product-img" loading="lazy" />
      <div className="store-product-body">
        <span className="store-product-category">{product.category}</span>
        <h3 className="store-product-name">{product.name}</h3>
        <p className="store-product-desc">{product.description}</p>

        <div className="store-product-footer">
          <span className="store-product-price">{formatINR(product.price)}</span>
          <button
            type="button"
            className="btn-add-cart"
            onClick={() => addItem(product)}
          >
            {inCartItem ? `Add to Cart (${inCartItem.quantity})` : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
