import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from './data/products';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import ProductDetails from './components/ProductDetails';
import './App.css';

const FAVOURITES_STORAGE_KEY = 'react-product-catalogue-favourites';

function loadFavourites() {
  try {
    const raw = localStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = useDeferredValue(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  const [favouriteIds, setFavouriteIds] = useState(loadFavourites);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favouriteIds));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [favouriteIds]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PRODUCTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = deferredSearch.trim().toLowerCase();

    const matched = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      const matchesFavourite =
        !showFavouritesOnly || favouriteIds.includes(product.id);

      const matchesSearch =
        normalizedQuery === '' ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesFavourite && matchesSearch;
    });

    if (sortBy === 'low-to-high') {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'high-to-low') {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    return matched;
  }, [deferredSearch, selectedCategory, showFavouritesOnly, favouriteIds, sortBy]);

  const handleToggleFavourite = (productId) => {
    setFavouriteIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('default');
    setShowFavouritesOnly(false);
  };

  return (
    <div className="catalogue-app">
      <header className="catalogue-header">
        <div className="header-inner">
          <div>
            <p className="eyebrow">Tech &amp; Workspace Store</p>
            <h1 className="page-title">Product Catalogue</h1>
          </div>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
      </header>

      <main className="catalogue-main">
        <Filters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          showFavouritesOnly={showFavouritesOnly}
          onToggleFavourites={() => setShowFavouritesOnly((prev) => !prev)}
          favouritesCount={favouriteIds.length}
        />

        <p className="results-count" aria-live="polite">
          Showing <strong>{filteredProducts.length}</strong> of{' '}
          <strong>{PRODUCTS.length}</strong> products
        </p>

        <ProductGrid
          products={filteredProducts}
          favouriteIds={favouriteIds}
          onToggleFavourite={handleToggleFavourite}
          onSelectProduct={setSelectedProduct}
          onResetFilters={handleResetFilters}
        />
      </main>

      <ProductDetails
        product={selectedProduct}
        isFavourite={selectedProduct ? favouriteIds.includes(selectedProduct.id) : false}
        onToggleFavourite={handleToggleFavourite}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
