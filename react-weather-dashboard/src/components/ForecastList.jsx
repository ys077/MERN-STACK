import ForecastCard from './ForecastCard';

export default function ForecastList({ daily, units }) {
  if (!daily || !Array.isArray(daily.time) || daily.time.length === 0) {
    return null;
  }

  const unit = units?.temperature_2m_max ?? '°C';

  return (
    <section className="card forecast-section" aria-labelledby="forecast-heading">
      <h2 id="forecast-heading" className="section-title">
        7-Day Forecast
      </h2>
      <div className="forecast-grid">
        {daily.time.map((date, index) => (
          <ForecastCard
            key={date}
            date={date}
            maxTemp={daily.temperature_2m_max[index]}
            minTemp={daily.temperature_2m_min[index]}
            unit={unit}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
