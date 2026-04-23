import React, { useState, useEffect, useRef } from 'react';
import { LocationData } from '../services/weatherService';
import { weatherService } from '../services/weatherService';
import { Search, MapPin, Clock, X, Loader } from 'lucide-react';
import '../styles/AdvancedSearch.css';

interface AdvancedSearchProps {
  onLocationSelect: (location: LocationData) => void;
  onCurrentLocation: () => void;
  loading?: boolean;
}

export const AdvancedSearch: React.FC<AdvancedSearchProps> = ({
  onLocationSelect,
  onCurrentLocation,
  loading = false
}) => {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<LocationData[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [searchError, setSearchError] = useState('');
  const searchRef = useRef<HTMLDivElement>(null);

  // Load search history from localStorage
  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('weatherSearchHistory') || '[]');
    setSearchHistory(history.slice(0, 5)); // Keep only last 5 searches
  }, []);

  // Handle click outside to close results
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search for locations
  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setSearchLoading(true);
    setSearchError('');
    
    try {
      const results = await weatherService.searchLocations(searchQuery);
      setSearchResults(results);
      setShowResults(true);
    } catch (error: any) {
      setSearchError(error.message);
      setSearchResults([]);
      setShowResults(true);
    } finally {
      setSearchLoading(false);
    }
  };

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query.length >= 2) {
        handleSearch(query);
      } else if (query.length === 0) {
        setSearchResults([]);
        setShowResults(false);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  // Handle location selection
  const handleLocationSelect = (location: LocationData) => {
    const locationString = `${location.name}${location.state ? `, ${location.state}` : ''}, ${location.country}`;
    
    // Add to search history
    const newHistory = [locationString, ...searchHistory.filter(item => item !== locationString)].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem('weatherSearchHistory', JSON.stringify(newHistory));
    
    setQuery(locationString);
    setShowResults(false);
    onLocationSelect(location);
  };

  // Handle history item click
  const handleHistoryClick = (historyItem: string) => {
    setQuery(historyItem);
    handleSearch(historyItem);
  };

  // Clear search
  const handleClear = () => {
    setQuery('');
    setSearchResults([]);
    setShowResults(false);
    setSearchError('');
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  // Handle key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchResults.length > 0) {
      handleLocationSelect(searchResults[0]);
    }
  };

  return (
    <div className="advanced-search" ref={searchRef}>
      <div className="search-input-container">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            onFocus={() => query && setShowResults(true)}
            placeholder="Search for a city, country, or zip code..."
            className="search-input"
          />
          {query && (
            <button onClick={handleClear} className="clear-button">
              <X size={16} />
            </button>
          )}
          {searchLoading && (
            <div className="search-loading">
              <Loader size={16} className="animate-spin" />
            </div>
          )}
        </div>
      </div>

      {/* Search Results Dropdown */}
      {showResults && (
        <div className="search-results">
          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="results-section">
              <div className="results-header">
                <MapPin size={16} />
                <span>Search Results</span>
              </div>
              {searchResults.map((location, index) => (
                <button
                  key={`${location.lat}-${location.lon}-${index}`}
                  onClick={() => handleLocationSelect(location)}
                  className="result-item"
                >
                  <div className="result-content">
                    <div className="result-primary">
                      {location.name}
                      {location.state && (
                        <span className="result-state">, {location.state}</span>
                      )}
                    </div>
                    <div className="result-secondary">
                      {location.country}
                    </div>
                  </div>
                  <div className="result-coords">
                    {location.lat.toFixed(2)}°, {location.lon.toFixed(2)}°
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Search History */}
          {searchResults.length === 0 && searchHistory.length > 0 && (
            <div className="history-section">
              <div className="results-header">
                <Clock size={16} />
                <span>Recent Searches</span>
              </div>
              {searchHistory.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleHistoryClick(item)}
                  className="history-item"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {/* Error Message */}
          {searchError && (
            <div className="error-message">
              {searchError}
            </div>
          )}

          {/* No Results */}
          {!searchLoading && query.length >= 2 && searchResults.length === 0 && !searchError && (
            <div className="no-results">
              <MapPin size={24} />
              <p>No locations found for "{query}"</p>
              <small>Try a different spelling or search for a major city</small>
            </div>
          )}
        </div>
      )}

      {/* Current Location Button */}
      <button
        onClick={onCurrentLocation}
        disabled={loading}
        className="current-location-btn"
      >
        <MapPin size={16} />
        <span>Use Current Location</span>
      </button>

          </div>
  );
};
