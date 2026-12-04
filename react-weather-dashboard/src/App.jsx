import { useEffect, useRef, useState } from 'react';
import SearchForm from './components/SearchForm';
import StatusMessage from './components/StatusMessage';
import RecentCities from './components/RecentCities';
import CurrentWeather from './components/CurrentWeather';
import ForecastList from './components/ForecastList';
import './App.css';

const RECENT_CITIES_KEY = 'weather_dashboard_recent_cities';
const MAX_RECENT_CITIES = 5;

function loadRecentCities() {
  try {
    const raw = localStorage.getItem(RECENT_CITIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_RECENT_CITIES) : [];
  } catch {
    return [];
  }
}

function saveRecentCities(cities) {
  try {
    localStorage.setItem(RECENT_CITIES_KEY, JSON.stringify(cities));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export default function App() {
  const [recentCities, setRecentCities] = useState(loadRecentCities);
  const [matches, setMatches] = useState([]);
  const [activeCity, setActiveCity] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | not-found | error
  const [statusMessage, setStatusMessage] = useState('');

  const abortControllerRef = useRef(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const addRecentCity = (city) => {
    const summary = {
      id: city.id,
      name: city.name,
      admin1: city.admin1 || '',
      country: city.country || '',
      latitude: city.latitude,
      longitude: city.longitude,
    };

    setRecentCities((prev) => {
      const filtered = prev.filter(
        (item) =>
          !(
            item.id === summary.id ||
            (item.latitude === summary.latitude && item.longitude === summary.longitude)
          )
      );
      const updated = [summary, ...filtered].slice(0, MAX_RECENT_CITIES);
      saveRecentCities(updated);
      return updated;
    });
  };

  const fetchForecastForCity = async (city, signal) => {
    const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    const response = await fetch(forecastUrl, { signal });
    if (!response.ok) {
      throw new Error(`Weather service error (${response.status})`);
    }
    const data = await response.json();
    if (!data.current || !data.daily) {
      throw new Error('Incomplete weather data received.');
    }

    setActiveCity(city);
    setWeatherData(data);
    setStatus('success');
    setStatusMessage('');
    addRecentCity(city);
  };

  const handleSearch = async (cityQuery) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus('loading');
    setStatusMessage(`Searching for "${cityQuery}"...`);

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=5`;
      const geoResponse = await fetch(geoUrl, { signal: controller.signal });

      if (!geoResponse.ok) {
        throw new Error(`Geocoding service error (${geoResponse.status})`);
      }

      const geoData = await geoResponse.json();
      const results = geoData.results || [];

      if (results.length === 0) {
        setMatches([]);
        setActiveCity(null);
        setWeatherData(null);
        setStatus('not-found');
        setStatusMessage(`City not found: "${cityQuery}". Try another spelling or nearby city.`);
        return;
      }

      setMatches(results);
      setStatusMessage(`Loading weather for ${results[0].name}...`);
      await fetchForecastForCity(results[0], controller.signal);
    } catch (error) {
      if (error.name === 'AbortError') {
        return;
      }
      setStatus('error');
      setStatusMessage(
        error.message || 'Network error while fetching weather data. Please try again.'
      );
    }
  };

  const handleSelectCity = async (city, clearMatches = false) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    if (clearMatches) {
      setMatches([]);
    }

    setStatus('loading');
    setStatusMessage(`Loading weather for ${city.name}...`);

    try {
      await fetchForecastForCity(city, controller.signal);
    } catch (error) {
      if (error.name === 'AbortError') {
        return;
      }
      setStatus('error');
      setStatusMessage(
        error.message || 'Network error while fetching weather data. Please try again.'
      );
    }
  };

  const handleClearRecent = () => {
    setRecentCities([]);
    saveRecentCities([]);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Weather Dashboard</h1>
        <p className="app-subtitle">
          Live conditions and 7-day forecast powered by Open-Meteo
        </p>
      </header>

      <main className="app-main">
        <SearchForm
          onSearch={handleSearch}
          isLoading={status === 'loading'}
          matches={matches}
          selectedCityId={activeCity?.id}
          onSelectMatch={(city) => handleSelectCity(city, false)}
        />

        <RecentCities
          cities={recentCities}
          activeCityId={activeCity?.id}
          onSelectCity={(city) => handleSelectCity(city, true)}
          onClear={handleClearRecent}
        />

        <StatusMessage status={status} message={statusMessage} />

        {status === 'idle' && !weatherData && (
          <section className="card empty-state">
            <p>Search for any city above to view current weather and a 7-day forecast.</p>
          </section>
        )}

        {weatherData && activeCity && (
          <>
            <CurrentWeather
              city={activeCity}
              current={weatherData.current}
              units={weatherData.current_units}
              timezone={weatherData.timezone}
            />
            <ForecastList
              daily={weatherData.daily}
              units={weatherData.daily_units}
            />
          </>
        )}
      </main>
    </div>
  );
}
