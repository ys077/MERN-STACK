const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);

export default function ProductCard({
  product,
  isFavourite,
  onToggleFavourite,
  onSelectProduct
}) {
  return (
    <article className="product-card">
      <div className="product-media">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <button
          type="button"
          className={`fav-icon-btn ${isFavourite ? 'is-fav' : ''}`}
          onClick={() => onToggleFavourite(product.id)}
          aria-label={isFavourite ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}
          aria-pressed={isFavourite}
        >
          {isFavourite ? '★' : '☆'}
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <span className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            ★ {product.rating.toFixed(1)}
          </span>
        </div>

        <h2 className="product-title">{product.name}</h2>
        <p className="product-desc">{product.description}</p>

        <div className="product-footer">
          <span className="product-price">{formatINR(product.price)}</span>
          <button
            type="button"
            className="btn-details"
            onClick={() => onSelectProduct(product)}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
