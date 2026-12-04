import { useEffect } from 'react';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);

export default function ProductDetails({
  product,
  isFavourite,
  onToggleFavourite,
  onClose
}) {
  useEffect(() => {
    if (!product) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          ×
        </button>

        <div className="modal-content">
          <img src={product.image} alt={product.name} className="modal-image" />

          <div className="modal-info">
            <div className="product-meta">
              <span className="product-category">{product.category}</span>
              <span className="product-rating">★ {product.rating.toFixed(1)} / 5.0</span>
            </div>

            <h2 id="modal-product-title" className="modal-title">
              {product.name}
            </h2>

            <p className="modal-price">{formatINR(product.price)}</p>
            <p className="modal-description">{product.description}</p>

            <div className="modal-actions">
              <button
                type="button"
                className={`btn-fav-modal ${isFavourite ? 'is-fav' : ''}`}
                onClick={() => onToggleFavourite(product.id)}
                aria-pressed={isFavourite}
              >
                {isFavourite ? '★ Saved in Favourites' : '☆ Add to Favourites'}
              </button>
              <button type="button" className="btn-close-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
