import React, { useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import store, { toggleTheme, toggleUnit, setSearchedCity } from './store.js';
import WeatherCard from './components/WeatherCard.js';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { favorites, popularCities, theme, unit, searchedCity } = useSelector((s) => s.weather);
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      dispatch(setSearchedCity(searchInput.trim()));
      setSearchInput('');
    }
  };

  const bgColor = theme === 'dark' ? '#0f172a' : '#f8fafc';
  const textColor = theme === 'dark' ? '#f8fafc' : '#0f172a';
  const cardBg = theme === 'dark' ? '#1e293b' : '#e2e8f0';

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        minHeight: '100vh',
        padding: '40px',
        textAlign: 'center',
        fontFamily: 'Poppins, sans-serif',
        transition: '0.3s ease',
      }}
    >
      {/* Header */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
        }}
      >
        <h2 style={{ fontSize: '2rem', fontWeight: '700' }}>🌤️ Weather Analytics</h2>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            onClick={() => dispatch(toggleUnit())}
            style={{
              fontSize: '1.2rem',
              padding: '10px 18px',
              borderRadius: '10px',
              border: 'none',
              background: cardBg,
              color: textColor,
              cursor: 'pointer',
              fontWeight: '600',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
          >
            {unit === 'celsius' ? '°F' : '°C'}
          </button>

          <button
            onClick={() => dispatch(toggleTheme())}
            style={{
              fontSize: '1.2rem',
              padding: '10px 18px',
              borderRadius: '10px',
              border: 'none',
              background: cardBg,
              color: textColor,
              cursor: 'pointer',
              fontWeight: '600',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '40px',
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search for a city..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{
            padding: '14px 20px',
            borderRadius: '12px',
            border: '1px solid #ccc',
            width: '350px',
            fontSize: '1.1rem',
            outline: 'none',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '14px 24px',
            fontSize: '1.1rem',
            borderRadius: '12px',
            border: 'none',
            background: '#3b82f6',
            color: 'white',
            cursor: 'pointer',
            fontWeight: '600',
            boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
          }}
        >
          Search
        </button>
      </form>

      {/* Favorites Section */}
      <h3 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>❤️ Favorite Cities</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {favorites.length > 0 ? (
          favorites.map((fav, idx) => <WeatherCard key={idx} cityName={fav.name} />)
        ) : (
          <p>No favorites yet</p>
        )}
      </div>

      {/* Popular Cities Section */}
      <h3 style={{ fontSize: '1.6rem', margin: '40px 0 20px' }}>🌍 Popular Cities</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {[searchedCity, ...popularCities.filter((c) => c !== searchedCity)]
          .filter(Boolean)
          .map((city, i) => (
            <WeatherCard key={i} cityName={city} />
          ))}
      </div>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Dashboard />
    </Provider>
  );
}

export default App;
