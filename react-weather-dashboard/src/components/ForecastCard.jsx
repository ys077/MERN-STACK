function formatDay(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return {
    weekday: date.toLocaleDateString('en-US', { weekday: 'short' }),
    shortDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  };
}

export default function ForecastCard({ date, maxTemp, minTemp, unit, index }) {
  const { weekday, shortDate } = formatDay(date);
  const displayDay = index === 0 ? 'Today' : weekday;

  return (
    <article className="forecast-card" aria-label={`Forecast for ${displayDay}, ${shortDate}`}>
      <div className="forecast-date">
        <span className="forecast-day">{displayDay}</span>
        <span className="forecast-subdate">{shortDate}</span>
      </div>
      <div className="forecast-temps">
        <div className="temp-row">
          <span className="temp-label">High</span>
          <span className="temp-max">
            {Math.round(maxTemp)}
            {unit}
          </span>
        </div>
        <div className="temp-row">
          <span className="temp-label">Low</span>
          <span className="temp-min">
            {Math.round(minTemp)}
            {unit}
          </span>
        </div>
      </div>
    </article>
  );
}
