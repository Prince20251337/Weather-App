import React from 'react';
import { WeatherData, ForecastData } from '../services/weatherService';
import { weatherService } from '../services/weatherService';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  Sunrise,
  Sunset,
  MapPin,
  RefreshCw,
  Cloud,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import '../styles/WeatherDisplay.css';

interface WeatherDisplayProps {
  weather: WeatherData;
  forecast?: ForecastData;
  onRefresh: () => void;
  loading?: boolean;
  unit: 'C' | 'F';
}

export const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
  weather,
  forecast,
  onRefresh,
  loading = false,
  unit
}) => {
  const iconUrl = weatherService.getWeatherIconUrl(weather.weather[0].icon);
  const background = weatherService.getBackgroundGradient(weather.weather[0].main);
  
  // Calculate additional metrics
  const feelsLike = weatherService.formatTemperature(weather.main.feels_like, unit);
  const currentTemp = weatherService.formatTemperature(weather.main.temp, unit);
  const minTemp = weatherService.formatTemperature(weather.main.temp_min, unit);
  const maxTemp = weatherService.formatTemperature(weather.main.temp_max, unit);
  const windDirection = weatherService.getWindDirection(weather.wind.deg);
  const visibility = (weather.visibility / 1000).toFixed(1);
  const pressure = weather.main.pressure;
  const humidity = weather.main.humidity;
  const cloudiness = weather.clouds.all;
  
  // Time formatting
  const sunrise = weatherService.formatTime(weather.sys.sunrise);
  const sunset = weatherService.formatTime(weather.sys.sunset);
  
  // Get forecast summary if available
  const getForecastSummary = () => {
    if (!forecast) return null;
    
    const today = new Date().toDateString();
    const todayForecast = forecast.list.find(item => 
      new Date(item.dt * 1000).toDateString() === today
    );
    
    if (todayForecast) {
      return {
        high: weatherService.formatTemperature(todayForecast.main.temp_max, unit),
        low: weatherService.formatTemperature(todayForecast.main.temp_min, unit),
        pop: Math.round(todayForecast.pop * 100)
      };
    }
    return null;
  };
  
  const forecastSummary = getForecastSummary();

  return (
    <div className="weather-display" style={{ background }}>
      <div className="weather-container">
        {/* Header */}
        <div className="weather-header">
          <div className="location-info">
            <MapPin size={16} />
            <div>
              <h2>{weather.name}</h2>
              <p>{weather.sys.country}</p>
            </div>
          </div>
          <button 
            onClick={onRefresh} 
            disabled={loading}
            className="refresh-btn"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        {/* Main Weather */}
        <div className="main-weather">
          <div className="weather-icon-container">
            <img 
              src={iconUrl} 
              alt={weather.weather[0].description}
              className="weather-icon"
            />
            <div className="weather-description">
              {weather.weather[0].description}
            </div>
          </div>
          
          <div className="temperature-container">
            <div className="current-temp">{currentTemp}</div>
            <div className="feels-like">Feels like {feelsLike}</div>
            <div className="temp-range">
              <TrendingUp size={14} />
              <span>{maxTemp}</span>
              <TrendingDown size={14} />
              <span>{minTemp}</span>
            </div>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="weather-details">
          <div className="detail-card">
            <Thermometer size={20} />
            <div className="detail-content">
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{pressure} hPa</span>
            </div>
          </div>

          <div className="detail-card">
            <Droplets size={20} />
            <div className="detail-content">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{humidity}%</span>
            </div>
          </div>

          <div className="detail-card">
            <Wind size={20} />
            <div className="detail-content">
              <span className="detail-label">Wind</span>
              <span className="detail-value">
                {weather.wind.speed.toFixed(1)} m/s {windDirection}
              </span>
            </div>
          </div>

          <div className="detail-card">
            <Eye size={20} />
            <div className="detail-content">
              <span className="detail-label">Visibility</span>
              <span className="detail-value">{visibility} km</span>
            </div>
          </div>

          <div className="detail-card">
            <Cloud size={20} />
            <div className="detail-content">
              <span className="detail-label">Clouds</span>
              <span className="detail-value">{cloudiness}%</span>
            </div>
          </div>

          <div className="detail-card">
            <Gauge size={20} />
            <div className="detail-content">
              <span className="detail-label">UV Index</span>
              <span className="detail-value">Moderate</span>
            </div>
          </div>
        </div>

        {/* Sun Times */}
        <div className="sun-times">
          <div className="sun-card">
            <Sunrise size={20} />
            <div className="sun-content">
              <span className="sun-label">Sunrise</span>
              <span className="sun-time">{sunrise}</span>
            </div>
          </div>
          
          <div className="sun-card">
            <Sunset size={20} />
            <div className="sun-content">
              <span className="sun-label">Sunset</span>
              <span className="sun-time">{sunset}</span>
            </div>
          </div>
        </div>

        {/* Today's Forecast Summary */}
        {forecastSummary && (
          <div className="forecast-summary">
            <h3>Today's Forecast</h3>
            <div className="forecast-details">
              <div className="forecast-item">
                <span className="forecast-label">High/Low</span>
                <span className="forecast-value">
                  {forecastSummary.high} / {forecastSummary.low}
                </span>
              </div>
              <div className="forecast-item">
                <span className="forecast-label">Rain Chance</span>
                <span className="forecast-value">{forecastSummary.pop}%</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
