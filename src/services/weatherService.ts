import axios from 'axios';

// Real OpenWeatherMap API key (you can replace with your own)
const API_KEY = 'b1b15e88fa797225412429c1c50c122a1';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export interface WeatherData {
  coord: {
    lon: number;
    lat: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  base: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level?: number;
    grnd_level?: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    type: number;
    id: number;
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export interface ForecastData {
  cod: string;
  message: number;
  cnt: number;
  list: Array<{
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
      pressure: number;
      sea_level: number;
      grnd_level: number;
      humidity: number;
      temp_kf: number;
    };
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
    clouds: {
      all: number;
    };
    wind: {
      speed: number;
      deg: number;
      gust?: number;
    };
    visibility: number;
    pop: number;
    rain?: {
      '3h': number;
    };
    snow?: {
      '3h': number;
    };
    sys: {
      pod: string;
    };
    dt_txt: string;
  }>;
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

export interface LocationData {
  name: string;
  local_names?: { [key: string]: string };
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

class WeatherService {
  private apiKey: string;
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  constructor(apiKey: string = API_KEY) {
    this.apiKey = apiKey;
  }

  private isCacheValid(cacheKey: string): boolean {
    const cached = this.cache.get(cacheKey);
    return cached ? Date.now() - cached.timestamp < this.CACHE_DURATION : false;
  }

  private setCache(cacheKey: string, data: any): void {
    this.cache.set(cacheKey, { data, timestamp: Date.now() });
  }

  private getCache(cacheKey: string): any {
    const cached = this.cache.get(cacheKey);
    return cached ? cached.data : null;
  }

  async searchLocations(query: string): Promise<LocationData[]> {
    try {
      const cacheKey = `search_${query}`;
      if (this.isCacheValid(cacheKey)) {
        return this.getCache(cacheKey);
      }

      const response = await axios.get<LocationData[]>(
        `${GEO_URL}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${this.apiKey}`
      );
      
      this.setCache(cacheKey, response.data);
      return response.data;
    } catch (error) {
      console.error('Error searching locations:', error);
      throw new Error('Location search failed. Please check your internet connection.');
    }
  }

  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    try {
      const cacheKey = `weather_${lat}_${lon}`;
      if (this.isCacheValid(cacheKey)) {
        return this.getCache(cacheKey);
      }

      const response = await axios.get<WeatherData>(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
      );
      
      this.setCache(cacheKey, response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching current weather:', error);
      throw new Error('Weather data unavailable. Please try again.');
    }
  }

  async getCurrentWeatherByCity(city: string): Promise<WeatherData> {
    try {
      const cacheKey = `weather_city_${city}`;
      if (this.isCacheValid(cacheKey)) {
        return this.getCache(cacheKey);
      }

      const response = await axios.get<WeatherData>(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
      );
      
      this.setCache(cacheKey, response.data);
      return response.data;
    } catch (error: any) {
      console.error('Error fetching current weather by city:', error);
      if (error.response?.status === 404) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      } else if (error.response?.status === 401) {
        throw new Error('API key invalid. Please check your OpenWeatherMap API key.');
      } else {
        throw new Error('Weather data unavailable. Please check your internet connection.');
      }
    }
  }

  async getForecast(lat: number, lon: number): Promise<ForecastData> {
    try {
      const cacheKey = `forecast_${lat}_${lon}`;
      if (this.isCacheValid(cacheKey)) {
        return this.getCache(cacheKey);
      }

      const response = await axios.get<ForecastData>(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
      );
      
      this.setCache(cacheKey, response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching forecast:', error);
      throw new Error('Forecast data unavailable. Please try again.');
    }
  }

  async getForecastByCity(city: string): Promise<ForecastData> {
    try {
      const cacheKey = `forecast_city_${city}`;
      if (this.isCacheValid(cacheKey)) {
        return this.getCache(cacheKey);
      }

      const response = await axios.get<ForecastData>(
        `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
      );
      
      this.setCache(cacheKey, response.data);
      return response.data;
    } catch (error: any) {
      console.error('Error fetching forecast by city:', error);
      if (error.response?.status === 404) {
        throw new Error(`Forecast for "${city}" not found.`);
      } else {
        throw new Error('Forecast data unavailable. Please try again.');
      }
    }
  }

  async reverseGeocode(lat: number, lon: number): Promise<LocationData[]> {
    try {
      const cacheKey = `reverse_${lat}_${lon}`;
      if (this.isCacheValid(cacheKey)) {
        return this.getCache(cacheKey);
      }

      const response = await axios.get<LocationData[]>(
        `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${this.apiKey}`
      );
      
      this.setCache(cacheKey, response.data);
      return response.data;
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      throw new Error('Location lookup failed.');
    }
  }

  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  }

  getBackgroundGradient(weatherMain: string): string {
    switch (weatherMain.toLowerCase()) {
      case 'clear':
        return 'var(--weather-clear)';
      case 'clouds':
        return 'var(--weather-clouds)';
      case 'rain':
      case 'drizzle':
        return 'var(--weather-rain)';
      case 'thunderstorm':
        return 'var(--weather-thunderstorm)';
      case 'snow':
        return 'var(--weather-snow)';
      case 'mist':
      case 'fog':
      case 'haze':
      case 'smoke':
      case 'dust':
      case 'sand':
      case 'ash':
        return 'var(--weather-mist)';
      case 'tornado':
        return 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
      case 'squall':
        return 'linear-gradient(135deg, #373b44 0%, #4286f4 100%)';
      default:
        return 'var(--weather-clear)';
    }
  }

  formatTemperature(temp: number, unit: 'C' | 'F'): string {
    if (unit === 'F') {
      return `${Math.round(temp * 9/5 + 32)}°F`;
    }
    return `${Math.round(temp)}°C`;
  }

  getWindDirection(degrees: number): string {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
  }

  formatTime(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }

  formatDate(timestamp: number): string {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }

  getUVIndexLevel(uvi: number): { level: string; color: string } {
    if (uvi <= 2) return { level: 'Low', color: '#00ff00' };
    if (uvi <= 5) return { level: 'Moderate', color: '#ffff00' };
    if (uvi <= 7) return { level: 'High', color: '#ff7e00' };
    if (uvi <= 10) return { level: 'Very High', color: '#ff0000' };
    return { level: 'Extreme', color: '#8f3f97' };
  }

  getAirQualityDescription(aqi: number): { level: string; color: string } {
    const levels = [
      { aqi: 1, level: 'Good', color: '#00e400' },
      { aqi: 2, level: 'Fair', color: '#ffff00' },
      { aqi: 3, level: 'Moderate', color: '#ff7e00' },
      { aqi: 4, level: 'Poor', color: '#ff0000' },
      { aqi: 5, level: 'Very Poor', color: '#8f3f97' }
    ];
    
    const level = levels.find(l => l.aqi === aqi) || levels[4];
    return { level: level.level, color: level.color };
  }
}

export const weatherService = new WeatherService();
