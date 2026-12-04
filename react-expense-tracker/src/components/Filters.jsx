function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
}

export default function Filters({
  months,
  categories,
  selectedMonth,
  selectedCategory,
  onMonthChange,
  onCategoryChange,
  onReset,
}) {
  const hasActiveFilters = selectedMonth !== 'all' || selectedCategory !== 'all';

  return (
    <section className="card filters-card" aria-labelledby="filters-heading">
      <div className="filters-header">
        <h2 id="filters-heading" className="section-title">
          Filter Transactions
        </h2>
        {hasActiveFilters && (
          <button type="button" className="btn-link" onClick={onReset}>
            Reset Filters
          </button>
        )}
      </div>

      <div className="filters-grid">
        <div className="form-field">
          <label htmlFor="filter-month">Month</label>
          <select
            id="filter-month"
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
          >
            <option value="all">All Months</option>
            {months.map((month) => (
              <option key={month} value={month}>
                {formatMonthLabel(month)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
