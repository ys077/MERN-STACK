import { STORE_PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductList() {
  return (
    <section className="products-section" aria-labelledby="products-heading">
      <h2 id="products-heading" className="section-heading">
        Available Products
      </h2>
      <div className="products-grid">
        {STORE_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
