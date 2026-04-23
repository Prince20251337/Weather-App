import React from 'react';
import { Sunrise, Sunset, Moon, Sun } from 'lucide-react';
import '../styles/CelestialDisplay.css';

interface CelestialDisplayProps {
  sunrise: number;
  sunset: number;
  currentTime: number;
}

export const CelestialDisplay: React.FC<CelestialDisplayProps> = ({
  sunrise,
  sunset,
  currentTime
}) => {
  const sunTime = new Date(sunrise * 1000);
  const moonTime = new Date(sunset * 1000);
  
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const isDaytime = currentTime >= sunrise && currentTime <= sunset;
  const isNearSunrise = Math.abs(currentTime - sunrise) < 3600; // Within 1 hour
  const isNearSunset = Math.abs(currentTime - sunset) < 3600; // Within 1 hour

  return (
    <div className="celestial-display">
      <div className={`celestial-card ${isNearSunrise ? 'near-sunrise' : ''}`}>
        <div className="celestial-icon sunrise-icon">
          <Sunrise size={24} />
        </div>
        <div className="celestial-info">
          <div className="celestial-label">Sunrise</div>
          <div className="celestial-time">{formatTime(sunTime)}</div>
        </div>
      </div>

      <div className={`celestial-card ${isNearSunset ? 'near-sunset' : ''}`}>
        <div className="celestial-icon sunset-icon">
          <Sunset size={24} />
        </div>
        <div className="celestial-info">
          <div className="celestial-label">Sunset</div>
          <div className="celestial-time">{formatTime(moonTime)}</div>
        </div>
      </div>

      <div className="day-night-indicator">
        <div className={`indicator ${isDaytime ? 'day' : 'night'}`}>
          {isDaytime ? (
            <Sun size={20} className="sun-icon" />
          ) : (
            <Moon size={20} className="moon-icon" />
          )}
          <span>{isDaytime ? 'Daytime' : 'Nighttime'}</span>
        </div>
      </div>
    </div>
  );
};
