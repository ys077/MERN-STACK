export default function CurrentWeather({ city, current, units, timezone }) {
  if (!city || !current) {
    return null;
  }

  const locationParts = [city.admin1, city.country].filter(Boolean);
  const tempUnit = units?.temperature_2m ?? '°C';
  const humidityUnit = units?.relative_humidity_2m ?? '%';
  const windUnit = units?.wind_speed_10m ?? 'km/h';

  return (
    <section className="card current-weather" aria-labelledby="current-weather-heading">
      <div className="current-header">
        <div>
          <h2 id="current-weather-heading" className="city-name">
            {city.name}
          </h2>
          {locationParts.length > 0 && (
            <p className="city-region">{locationParts.join(', ')}</p>
          )}
        </div>
        <div className="city-meta">
          <span>
            {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
          </span>
          {timezone && <span>{timezone}</span>}
        </div>
      </div>

      <div className="current-metrics">
        <div className="metric-primary">
          <span className="metric-value-lg">
            {Math.round(current.temperature_2m)}
            <span className="metric-unit-lg">{tempUnit}</span>
          </span>
          <span className="metric-label">Current Temperature</span>
        </div>

        <div className="metric-grid">
          <div className="metric-box">
            <span className="metric-label">Humidity</span>
            <span className="metric-value">
              {current.relative_humidity_2m} {humidityUnit}
            </span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Wind Speed</span>
            <span className="metric-value">
              {current.wind_speed_10m} {windUnit}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
