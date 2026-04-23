import { useState, useEffect, useCallback } from 'react';
import { weatherApi, WeatherData, ForecastData, LocationData } from '../services/weatherApi';

interface UseWeatherReturn {
  currentWeather: WeatherData | null;
  forecast: ForecastData | null;
  loading: boolean;
  error: string | null;
  location: LocationData | null;
  searchResults: LocationData[];
  fetchWeatherByLocation: (lat: number, lon: number) => Promise<void>;
  fetchWeatherByCity: (city: string) => Promise<void>;
  searchLocations: (query: string) => Promise<void>;
  getCurrentLocation: () => Promise<void>;
  refreshWeather: () => Promise<void>;
  setApiKey: (apiKey: string) => void;
}

export const useWeather = (): UseWeatherReturn => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [searchResults, setSearchResults] = useState<LocationData[]>([]);

  const fetchWeatherByLocation = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherData, forecastData, locationData] = await Promise.all([
        weatherApi.getCurrentWeather(lat, lon),
        weatherApi.getForecast(lat, lon),
        weatherApi.getLocationByCoords(lat, lon)
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      if (locationData.length > 0) {
        setLocation(locationData[0]);
      }
    } catch (err) {
      setError('Failed to fetch weather data. Please check your API key and try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherByCity = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherApi.getCurrentWeatherByCity(city),
        weatherApi.getForecastByCity(city)
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      
      const locationData: LocationData = {
        name: weatherData.name,
        lat: weatherData.coord.lat,
        lon: weatherData.coord.lon,
        country: weatherData.sys.country
      };
      setLocation(locationData);
    } catch (err) {
      setError('Failed to fetch weather data. Please check the city name and try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchLocations = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await weatherApi.searchLocations(query);
      setSearchResults(results);
    } catch (err) {
      console.error('Location search error:', err);
      setSearchResults([]);
    }
  }, []);

  const getCurrentLocation = useCallback(() => {
    return new Promise<void>((resolve, reject) => {
      if (!navigator.geolocation) {
        setError('Geolocation is not supported by your browser');
        reject(new Error('Geolocation not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await fetchWeatherByLocation(latitude, longitude);
          resolve();
        },
        (error) => {
          setError('Unable to retrieve your location. Please search for a city manually.');
          reject(error);
        }
      );
    });
  }, [fetchWeatherByLocation]);

  const refreshWeather = useCallback(async () => {
    if (location) {
      await fetchWeatherByLocation(location.lat, location.lon);
    } else if (currentWeather) {
      await fetchWeatherByLocation(currentWeather.coord.lat, currentWeather.coord.lon);
    }
  }, [location, currentWeather, fetchWeatherByLocation]);

  const setApiKey = useCallback((apiKey: string) => {
    weatherApi.setApiKey(apiKey);
    localStorage.setItem('weatherApiKey', apiKey);
  }, []);

  useEffect(() => {
    const savedApiKey = localStorage.getItem('weatherApiKey');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }
  }, [setApiKey]);

  return {
    currentWeather,
    forecast,
    loading,
    error,
    location,
    searchResults,
    fetchWeatherByLocation,
    fetchWeatherByCity,
    searchLocations,
    getCurrentLocation,
    refreshWeather,
    setApiKey
  };
};
