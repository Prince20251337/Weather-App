import React from 'react';
import { WeatherData } from '../services/weatherApi';
import { getWeatherIconUrl, getBackgroundGradient } from '../services/weatherApi';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  Sunrise,
  Sunset,
  MapPin,
  RefreshCw
} from 'lucide-react';

interface WeatherDashboardProps {
  weather: WeatherData;
  onRefresh: () => void;
  loading?: boolean;
}

export const WeatherDashboard: React.FC<WeatherDashboardProps> = ({ 
  weather, 
  onRefresh, 
  loading = false 
}) => {
  const gradient = getBackgroundGradient(weather.weather[0].main);
  const iconUrl = getWeatherIconUrl(weather.weather[0].icon);
  
  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getWindDirection = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradient} transition-all duration-1000 ease-in-out`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-white">
            <h1 className="text-4xl font-bold mb-2">Weather Dashboard</h1>
            <p className="text-lg opacity-90">{formatDate(weather.dt)}</p>
          </div>
          <button
            onClick={onRefresh}
            disabled={loading}
            className="bg-white bg-opacity-20 backdrop-blur-md text-white p-3 rounded-full hover:bg-opacity-30 transition-all duration-200 disabled:opacity-50"
          >
            <RefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Location Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center text-white mb-2">
            <MapPin className="w-5 h-5 mr-2" />
            <h2 className="text-3xl font-semibold">
              {weather.name}, {weather.sys.country}
            </h2>
          </div>
          <p className="text-white text-opacity-80">
            {weather.coord.lat.toFixed(2)}°, {weather.coord.lon.toFixed(2)}°
          </p>
        </div>

        {/* Main Weather Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 mb-6 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left Side - Icon and Description */}
              <div className="text-center md:text-left">
                <img 
                  src={iconUrl} 
                  alt={weather.weather[0].description}
                  className="w-32 h-32 mx-auto md:mx-0 mb-4 animate-float"
                />
                <h3 className="text-2xl font-semibold text-white capitalize mb-2">
                  {weather.weather[0].description}
                </h3>
                <p className="text-white text-opacity-80">
                  Feels like {Math.round(weather.main.feels_like)}°C
                </p>
              </div>

              {/* Right Side - Temperature */}
              <div className="text-center md:text-right">
                <div className="text-6xl md:text-7xl font-bold text-white mb-2">
                  {Math.round(weather.main.temp)}°C
                </div>
                <div className="text-white text-opacity-80">
                  H: {Math.round(weather.main.temp_max)}° L: {Math.round(weather.main.temp_min)}°
                </div>
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4 text-center">
              <Thermometer className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white text-opacity-80 text-sm">Pressure</p>
              <p className="text-white font-semibold">{weather.main.pressure} hPa</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4 text-center">
              <Droplets className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white text-opacity-80 text-sm">Humidity</p>
              <p className="text-white font-semibold">{weather.main.humidity}%</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4 text-center">
              <Wind className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white text-opacity-80 text-sm">Wind</p>
              <p className="text-white font-semibold">
                {weather.wind.speed.toFixed(1)} m/s {getWindDirection(weather.wind.deg)}
              </p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4 text-center">
              <Eye className="w-8 h-8 text-white mx-auto mb-2" />
              <p className="text-white text-opacity-80 text-sm">Visibility</p>
              <p className="text-white font-semibold">{(weather.visibility / 1000).toFixed(1)} km</p>
            </div>
          </div>

          {/* Sun Times */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4 text-center">
              <Sunrise className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
              <p className="text-white text-opacity-80 text-sm">Sunrise</p>
              <p className="text-white font-semibold">{formatTime(weather.sys.sunrise)}</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4 text-center">
              <Sunset className="w-8 h-8 text-orange-400 mx-auto mb-2" />
              <p className="text-white text-opacity-80 text-sm">Sunset</p>
              <p className="text-white font-semibold">{formatTime(weather.sys.sunset)}</p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-4">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center">
                <Gauge className="w-5 h-5 mr-2" />
                <span className="text-sm">Cloud Coverage</span>
              </div>
              <span className="font-semibold">{weather.clouds.all}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
