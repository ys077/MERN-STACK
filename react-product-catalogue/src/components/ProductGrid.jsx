import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  favouriteIds,
  onToggleFavourite,
  onSelectProduct,
  onResetFilters
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state" role="status">
        <h2>No products found</h2>
        <p>Try adjusting your search query, category filter, or favourites view.</p>
        <button type="button" className="btn-reset" onClick={onResetFilters}>
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavourite={favouriteIds.includes(product.id)}
          onToggleFavourite={onToggleFavourite}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  );
}
