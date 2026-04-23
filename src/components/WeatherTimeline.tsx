import React from 'react';
import { ForecastData } from '../services/weatherService';
import { weatherService } from '../services/weatherService';
import { Clock, Droplets, Wind, Eye } from 'lucide-react';
import '../styles/WeatherTimeline.css';

interface WeatherTimelineProps {
  forecast: ForecastData;
  unit: 'C' | 'F';
}

export const WeatherTimeline: React.FC<WeatherTimelineProps> = ({ forecast, unit }) => {
  // Process forecast data for timeline
  const timelineData = forecast.list.slice(0, 12).map(item => {
    const time = new Date(item.dt * 1000);
    const hour = time.getHours();
    const isNow = Math.abs(Date.now() / 1000 - item.dt) < 1800; // Within 30 minutes
    
    return {
      time: item.dt,
      hour,
      timeString: time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }),
      temperature: weatherService.formatTemperature(item.main.temp, unit),
      feelsLike: weatherService.formatTemperature(item.main.feels_like, unit),
      humidity: item.main.humidity,
      windSpeed: item.wind.speed,
      windDirection: weatherService.getWindDirection(item.wind.deg),
      visibility: (item.visibility / 1000).toFixed(1),
      pressure: item.main.pressure,
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      precipitation: Math.round(item.pop * 100),
      isNow,
      weatherMain: item.weather[0].main
    };
  });

  const formatHour = (hour: number) => {
    if (hour === 0) return '12 AM';
    if (hour < 12) return `${hour} AM`;
    if (hour === 12) return '12 PM';
    return `${hour - 12} PM`;
  };

  const getWeatherIcon = (iconCode: string, isNow: boolean) => {
    const iconUrl = weatherService.getWeatherIconUrl(iconCode);
    return (
      <div className={`timeline-icon ${isNow ? 'current-time' : ''}`}>
        <img src={iconUrl} alt="weather" />
        {isNow && <div className="current-indicator">NOW</div>}
      </div>
    );
  };

  return (
    <div className="weather-timeline">
      <div className="timeline-header">
        <h3>24-Hour Timeline</h3>
        <div className="timeline-legend">
          <div className="legend-item">
            <div className="legend-icon temp-icon">T</div>
            <span>Temperature</span>
          </div>
          <div className="legend-item">
            <div className="legend-icon humidity-icon">H</div>
            <span>Humidity</span>
          </div>
          <div className="legend-item">
            <div className="legend-icon wind-icon">W</div>
            <span>Wind</span>
          </div>
          <div className="legend-item">
            <div className="legend-icon precip-icon">%</div>
            <span>Precipitation</span>
          </div>
        </div>
      </div>

      <div className="timeline-container">
        <div className="timeline-track">
          {timelineData.map((item, index) => (
            <div key={item.time} className={`timeline-item ${item.isNow ? 'current' : ''}`}>
              <div className="timeline-time">
                <div className="hour">{formatHour(item.hour)}</div>
                <div className="time">{item.timeString}</div>
                {item.isNow && <div className="now-indicator">NOW</div>}
              </div>
              
              <div className="timeline-content">
                <div className="timeline-primary">
                  {getWeatherIcon(item.icon, item.isNow)}
                  <div className="temp-display">
                    <span className="main-temp">{item.temperature}</span>
                    <span className="feels-like">Feels like {item.feelsLike}</span>
                  </div>
                </div>
                
                <div className="timeline-details">
                  <div className="detail-row">
                    <div className="detail-item">
                      <Droplets size={14} />
                      <span>{item.humidity}%</span>
                    </div>
                    <div className="detail-item">
                      <Wind size={14} />
                      <span>{item.windSpeed} m/s {item.windDirection}</span>
                    </div>
                  </div>
                  
                  <div className="detail-row">
                    <div className="detail-item">
                      <Eye size={14} />
                      <span>{item.visibility} km</span>
                    </div>
                    <div className="detail-item">
                      <Clock size={14} />
                      <span>{item.pressure} hPa</span>
                    </div>
                  </div>
                  
                  <div className="precipitation-bar">
                    <div className="precipitation-label">Rain Chance</div>
                    <div className="precipitation-progress">
                      <div 
                        className="precipitation-fill"
                        style={{ width: `${item.precipitation}%` }}
                      ></div>
                    </div>
                    <span className="precipitation-value">{item.precipitation}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
