import { useState } from 'react';

function formatMatchLabel(place) {
  const parts = [place.name];
  if (place.admin1 && place.admin1 !== place.name) {
    parts.push(place.admin1);
  }
  if (place.country) {
    parts.push(place.country);
  }
  return parts.join(', ');
}

export default function SearchForm({
  onSearch,
  isLoading,
  matches,
  selectedCityId,
  onSelectMatch,
}) {
  const [query, setQuery] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }
    onSearch(trimmed);
  };

  return (
    <section className="search-section" aria-label="City weather search">
      <form className="search-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="city-search-input" className="visually-hidden">
          City name
        </label>
        <div className="search-input-group">
          <input
            id="city-search-input"
            type="search"
            className="search-input"
            placeholder="Search city (e.g., London, Tokyo, New York)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
          <button
            type="submit"
            className="search-button"
            disabled={!query.trim()}
            aria-busy={isLoading}
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {matches.length > 1 && (
        <div className="matches-container" role="region" aria-label="Matching cities">
          <p className="matches-label">Multiple matches found. Select a location:</p>
          <ul className="matches-list">
            {matches.map((place) => {
              const isSelected = place.id === selectedCityId;
              return (
                <li key={`${place.id}-${place.latitude}-${place.longitude}`}>
                  <button
                    type="button"
                    className={`match-chip${isSelected ? ' is-active' : ''}`}
                    onClick={() => onSelectMatch(place)}
                    aria-pressed={isSelected}
                  >
                    {formatMatchLabel(place)}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
