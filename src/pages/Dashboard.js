import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentWeather } from '../store/weatherSlice.js'; // Add .js
import WeatherCard from '../components/WeatherCard.js'; // Add .js
import SearchBar from '../components/SearchBar.js'; // Add .js

const Dashboard = () => {
  const dispatch = useDispatch();
  const { currentWeather, favorites } = useSelector((state) => state.weather);

  useEffect(() => {
    // Load default cities on first render
    const defaultCities = ['London', 'New York', 'Tokyo', 'Paris'];
    defaultCities.forEach(city => {
      dispatch(fetchCurrentWeather(city));
    });
  }, [dispatch]);

  const isFavorite = (cityId) => {
    return favorites.some(fav => fav.id === cityId);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Weather Analytics Dashboard</h1>
        <SearchBar />
      </header>

      <div className="favorites-section">
        <h2>Favorite Cities</h2>
        <div className="weather-grid">
          {favorites.map(fav => (
            <WeatherCard 
              key={fav.id} 
              weather={currentWeather} 
              isFavorite={isFavorite(fav.id)}
            />
          ))}
        </div>
      </div>

      <div className="cities-section">
        <h2>Popular Cities</h2>
        <div className="weather-grid">
          {Object.keys(currentWeather).map(key => (
            <WeatherCard 
              key={key}
              weather={currentWeather[key]}
              isFavorite={isFavorite(currentWeather[key]?.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;