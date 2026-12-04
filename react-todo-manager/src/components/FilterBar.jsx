const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

function FilterBar({ currentFilter, onFilterChange }) {
  return (
    <div className="filter-bar">
      <div
        className="filter-buttons"
        role="group"
        aria-label="Filter tasks by status"
      >
        {FILTERS.map((filter) => {
          const isActive = currentFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn ${isActive ? 'active' : ''}`}
              onClick={() => onFilterChange(filter.id)}
              aria-pressed={isActive}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <p className="filter-hint">Double-click a task to edit</p>
    </div>
  );
}

export default FilterBar;
