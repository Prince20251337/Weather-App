import React, { useState, useEffect, useCallback } from 'react';
import './styles/global.css';
import { weatherService } from './services/weatherService';
import { AdvancedSearch } from './components/AdvancedSearch';
import { WeatherDisplay } from './components/WeatherDisplay';
import { CelestialDisplay } from './components/CelestialDisplay';
import { WeatherTimeline } from './components/WeatherTimeline';
import { ThemeToggle } from './components/ThemeToggle';
import { LocationData, WeatherData, ForecastData } from './services/weatherService';

const WeatherApp = () => {
  
  // State
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState<'C' | 'F'>(() => (localStorage.getItem('unit') as 'C' | 'F') || 'C');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  
  // Fetch weather data
  const fetchWeatherData = useCallback(async (location: LocationData) => {
    try {
      setLoading(true);
      setError('');

      const [weatherData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(location.lat, location.lon),
        weatherService.getForecast(location.lat, location.lon)
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      setLastUpdated(new Date());
    } catch (err: any) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle location selection
  const handleLocationSelect = useCallback((location: LocationData) => {
    fetchWeatherData(location);
  }, [fetchWeatherData]);

  // Handle current location
  const handleCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const locations = await weatherService.reverseGeocode(
            position.coords.latitude,
            position.coords.longitude
          );
          if (locations.length > 0) {
            fetchWeatherData(locations[0]);
          } else {
            setError('Unable to determine your location');
          }
        } catch (err: any) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError('Unable to retrieve your location. Please allow location access.');
        setLoading(false);
      }
    );
  }, [fetchWeatherData]);

  // Refresh current weather
  const handleRefresh = useCallback(() => {
    if (weather) {
      const location: LocationData = {
        name: weather.name,
        lat: weather.coord.lat,
        lon: weather.coord.lon,
        country: weather.sys.country
      };
      fetchWeatherData(location);
    }
  }, [weather, fetchWeatherData]);

  // Load default location on mount
  useEffect(() => {
    // Try to get user's location first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const locations = await weatherService.reverseGeocode(
              position.coords.latitude,
              position.coords.longitude
            );
            if (locations.length > 0) {
              fetchWeatherData(locations[0]);
            } else {
              // Fallback to London
              fetchWeatherData({ name: 'London', lat: 51.5074, lon: -0.1278, country: 'GB' });
            }
          } catch (err) {
            // Fallback to London
            fetchWeatherData({ name: 'London', lat: 51.5074, lon: -0.1278, country: 'GB' });
          }
        },
        () => {
          // Fallback to London if geolocation fails
          fetchWeatherData({ name: 'London', lat: 51.5074, lon: -0.1278, country: 'GB' });
        }
      );
    } else {
      // Fallback to London if geolocation not supported
      fetchWeatherData({ name: 'London', lat: 51.5074, lon: -0.1278, country: 'GB' });
    }
  }, [fetchWeatherData]);

  // Persist user preferences
  useEffect(() => {
    localStorage.setItem('unit', unit);
  }, [unit]);


  return (
    <div className="app" style={{ background: weather ? weatherService.getBackgroundGradient(weather.weather[0].main) : 'var(--weather-clear)' }}>
      {/* Header */}
      <div className="app-header">
        <h1>🌤️ Weather App</h1>
        <div className="header-controls">
          <ThemeToggle />
          <div className="unit-toggle">
            <button 
              className={unit === 'C' ? 'active' : ''} 
              onClick={() => setUnit('C')}
            >
              °C
            </button>
            <button 
              className={unit === 'F' ? 'active' : ''} 
              onClick={() => setUnit('F')}
            >
              °F
            </button>
          </div>
          {lastUpdated && (
            <div className="last-updated">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Search */}
        <div className="search-section">
          <AdvancedSearch
            onLocationSelect={handleLocationSelect}
            onCurrentLocation={handleCurrentLocation}
            loading={loading}
          />
        </div>

        {/* Error Display */}
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* Loading Display */}
        {loading && !weather && (
          <div className="loading-display">
            <div className="loading-spinner"></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {/* Weather Display */}
        {weather && !loading && (
        <>
          <div className="celestial-section">
            <CelestialDisplay
              sunrise={weather.sys.sunrise}
              sunset={weather.sys.sunset}
              currentTime={Math.floor(Date.now() / 1000)}
            />
          </div>
          {/* Weather Timeline */}
          {forecast && (
            <WeatherTimeline
              forecast={forecast}
              unit={unit}
            />
          )}
          <WeatherDisplay
            weather={weather}
            forecast={forecast || undefined}
            onRefresh={handleRefresh}
            loading={loading}
            unit={unit}
          />
        </>
      )}
        </div>
      </div>
  );
};

export default WeatherApp;
