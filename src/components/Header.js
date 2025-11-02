import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit, toggleTheme } from '../store/weatherSlice.js'; // Add .js
import { useNavigate } from 'react-router-dom';

// ... rest of the code
const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { unit, theme } = useSelector((state) => state.weather);

  return (
    <header className={`app-header ${theme}`}>
      <div className="header-content">
        <h1 onClick={() => navigate('/')}>🌤️ Weather Analytics</h1>
        <div className="header-controls">
          <button 
            className="unit-toggle"
            onClick={() => dispatch(toggleUnit())}
          >
            °{unit === 'celsius' ? 'C' : 'F'}
          </button>
          <button 
            className="theme-toggle"
            onClick={() => dispatch(toggleTheme())}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;