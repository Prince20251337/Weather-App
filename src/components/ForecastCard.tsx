import React from 'react';
import { ForecastData } from '../services/weatherApi';
import { getWeatherIconUrl } from '../services/weatherApi';
import { Calendar, Droplets, Wind } from 'lucide-react';

interface ForecastCardProps {
  forecast: ForecastData;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({ forecast }) => {
  const formatTime = (dt: number) => {
    return new Date(dt * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  
  // Group forecast by day
  const groupedForecast = forecast.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {} as { [key: string]: typeof forecast.list });

  const dailyForecast = Object.entries(groupedForecast).slice(0, 5).map(([date, items]) => {
    const mainItem = items[Math.floor(items.length / 2)]; // Get midday forecast
    const temps = items.map(item => item.main.temp);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
    const avgHumidity = items.reduce((sum, item) => sum + item.main.humidity, 0) / items.length;
    const avgWindSpeed = items.reduce((sum, item) => sum + item.wind.speed, 0) / items.length;
    const precipitationChance = Math.max(...items.map(item => item.pop * 100));

    return {
      date: new Date(date),
      mainItem,
      minTemp,
      maxTemp,
      avgHumidity: Math.round(avgHumidity),
      avgWindSpeed: avgWindSpeed.toFixed(1),
      precipitationChance: Math.round(precipitationChance)
    };
  });

  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl">
      <div className="flex items-center mb-6">
        <Calendar className="w-6 h-6 text-white mr-2" />
        <h3 className="text-2xl font-bold text-white">5-Day Forecast</h3>
      </div>

      <div className="space-y-4">
        {dailyForecast.map((day, index) => (
          <div
            key={index}
            className="bg-white bg-opacity-10 rounded-2xl p-4 hover:bg-opacity-20 transition-all duration-200"
          >
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
              {/* Date */}
              <div className="text-white">
                <p className="font-semibold">
                  {day.date.toLocaleDateString('en-US', { weekday: 'short' })}
                </p>
                <p className="text-sm opacity-80">
                  {day.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>

              {/* Weather Icon */}
              <div className="flex items-center justify-center">
                <img
                  src={getWeatherIconUrl(day.mainItem.weather[0].icon)}
                  alt={day.mainItem.weather[0].description}
                  className="w-12 h-12"
                />
              </div>

              {/* Description */}
              <div className="text-white hidden md:block">
                <p className="text-sm capitalize">
                  {day.mainItem.weather[0].description}
                </p>
              </div>

              {/* Temperature */}
              <div className="text-white text-center">
                <p className="text-xl font-bold">
                  {Math.round(day.maxTemp)}°
                </p>
                <p className="text-sm opacity-80">
                  {Math.round(day.minTemp)}°
                </p>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-3 gap-2 text-white text-xs">
                <div className="text-center">
                  <Droplets className="w-4 h-4 mx-auto mb-1" />
                  <p>{day.avgHumidity}%</p>
                </div>
                <div className="text-center">
                  <Wind className="w-4 h-4 mx-auto mb-1" />
                  <p>{day.avgWindSpeed}m/s</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold">{day.precipitationChance}%</p>
                  <p className="opacity-80">rain</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hourly Forecast (Next 24 hours) */}
      <div className="mt-8">
        <h4 className="text-lg font-semibold text-white mb-4">Next 24 Hours</h4>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {forecast.list.slice(0, 8).map((item, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-10 rounded-xl p-3 min-w-[100px] text-center hover:bg-opacity-20 transition-all duration-200"
            >
              <p className="text-white text-xs mb-2">
                {formatTime(item.dt)}
              </p>
              <img
                src={getWeatherIconUrl(item.weather[0].icon)}
                alt={item.weather[0].description}
                className="w-8 h-8 mx-auto mb-2"
              />
              <p className="text-white font-semibold">
                {Math.round(item.main.temp)}°
              </p>
              <p className="text-white text-xs opacity-80">
                {Math.round(item.pop * 100)}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
