export default function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  showFavouritesOnly,
  onToggleFavourites,
  favouritesCount
}) {
  return (
    <div className="filters-bar" role="region" aria-label="Product filters">
      <div className="category-chips" role="group" aria-label="Filter by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`chip ${selectedCategory === category ? 'chip-active' : ''}`}
            onClick={() => onCategoryChange(category)}
            aria-pressed={selectedCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="filter-controls">
        <button
          type="button"
          className={`fav-toggle ${showFavouritesOnly ? 'fav-toggle-active' : ''}`}
          onClick={onToggleFavourites}
          aria-pressed={showFavouritesOnly}
        >
          <span aria-hidden="true">{showFavouritesOnly ? '★' : '☆'}</span>
          <span>Favourites ({favouritesCount})</span>
        </button>

        <div className="sort-group">
          <label htmlFor="sort-select" className="sort-label">
            Sort by
          </label>
          <select
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}
