import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentWeather, clearError } from '../store/weatherSlice.js'; // Add .js

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (query.length > 2) {
      const fetchSuggestions = async () => {
        try {
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=8860f4d693811fbdd2dfcfccd8dd695f`
          );
          const data = await response.json();
          setSuggestions(data);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
        }
      };
      fetchSuggestions();
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleSearch = (city) => {
    if (city) {
      dispatch(fetchCurrentWeather(city));
      setQuery('');
      setSuggestions([]);
    }
  };

  return (
    <div className="search-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch(query)}
        />
        <button onClick={() => handleSearch(query)}>Search</button>
      </div>
      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((suggestion) => (
            <div
              key={`${suggestion.lat}-${suggestion.lon}`}
              className="suggestion-item"
              onClick={() => handleSearch(`${suggestion.name},${suggestion.country}`)}
            >
              {suggestion.name}, {suggestion.country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;