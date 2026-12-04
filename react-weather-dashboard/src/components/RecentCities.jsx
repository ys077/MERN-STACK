export default function RecentCities({ cities, activeCityId, onSelectCity, onClear }) {
  if (!cities || cities.length === 0) {
    return null;
  }

  return (
    <section className="card recent-section" aria-labelledby="recent-cities-heading">
      <div className="recent-header">
        <h2 id="recent-cities-heading" className="section-title">
          Recent Cities
        </h2>
        <button
          type="button"
          className="clear-history-btn"
          onClick={onClear}
        >
          Clear
        </button>
      </div>
      <ul className="recent-list">
        {cities.map((city) => {
          const isActive = city.id === activeCityId;
          const label = city.country ? `${city.name}, ${city.country}` : city.name;
          return (
            <li key={`${city.id}-${city.latitude}-${city.longitude}`}>
              <button
                type="button"
                className={`recent-chip${isActive ? ' is-active' : ''}`}
                onClick={() => onSelectCity(city)}
                aria-pressed={isActive}
              >
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
