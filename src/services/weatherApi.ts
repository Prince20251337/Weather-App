import axios from 'axios';

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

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

class WeatherApiService {
  private apiKey: string;

  constructor(apiKey: string = API_KEY) {
    this.apiKey = apiKey;
  }

  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    try {
      const response = await axios.get<WeatherData>(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching current weather:', error);
      throw error;
    }
  }

  async getCurrentWeatherByCity(city: string): Promise<WeatherData> {
    try {
      const response = await axios.get<WeatherData>(
        `${BASE_URL}/weather?q=${city}&appid=${this.apiKey}&units=metric`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching current weather by city:', error);
      throw error;
    }
  }

  async getForecast(lat: number, lon: number): Promise<ForecastData> {
    try {
      const response = await axios.get<ForecastData>(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching forecast:', error);
      throw error;
    }
  }

  async getForecastByCity(city: string): Promise<ForecastData> {
    try {
      const response = await axios.get<ForecastData>(
        `${BASE_URL}/forecast?q=${city}&appid=${this.apiKey}&units=metric`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching forecast by city:', error);
      throw error;
    }
  }

  async searchLocations(query: string): Promise<LocationData[]> {
    try {
      const response = await axios.get<LocationData[]>(
        `http://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${this.apiKey}`
      );
      return response.data;
    } catch (error) {
      console.error('Error searching locations:', error);
      throw error;
    }
  }

  async getLocationByCoords(lat: number, lon: number): Promise<LocationData[]> {
    try {
      const response = await axios.get<LocationData[]>(
        `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${this.apiKey}`
      );
      return response.data;
    } catch (error) {
      console.error('Error getting location by coords:', error);
      throw error;
    }
  }

  setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
  }

  getApiKey(): string {
    return this.apiKey;
  }
}

export const weatherApi = new WeatherApiService();

export const getWeatherIconUrl = (iconCode: string): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
};

export const getBackgroundGradient = (weatherMain: string): string => {
  switch (weatherMain.toLowerCase()) {
    case 'clear':
      return 'from-blue-400 via-blue-500 to-blue-600';
    case 'clouds':
      return 'from-gray-400 via-gray-500 to-gray-600';
    case 'rain':
    case 'drizzle':
      return 'from-gray-600 via-gray-700 to-gray-800';
    case 'thunderstorm':
      return 'from-gray-800 via-gray-900 to-black';
    case 'snow':
      return 'from-blue-100 via-blue-200 to-blue-300';
    case 'mist':
    case 'fog':
    case 'haze':
      return 'from-gray-300 via-gray-400 to-gray-500';
    default:
      return 'from-blue-400 via-blue-500 to-blue-600';
  }
};
