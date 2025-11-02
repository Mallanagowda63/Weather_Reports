import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentWeather, fetchForecast, addFavorite } from '../store.js';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';

const WeatherCard = ({ cityName }) => {
  const dispatch = useDispatch();
  const { unit, theme, forecastData } = useSelector((state) => state.weather);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await dispatch(fetchCurrentWeather(cityName));
      if (res.payload && res.payload.main) setWeather(res.payload);
      dispatch(fetchForecast(cityName));
    };
    fetchData();
  }, [cityName, dispatch]);

  const handleAddFavorite = () => {
    if (weather && weather.name) dispatch(addFavorite(weather));
  };

  const temperature = weather
    ? unit === 'celsius'
      ? `${weather.main.temp.toFixed(1)}°C`
      : `${(((weather.main.temp * 9) / 5) + 32).toFixed(1)}°F`
    : null;

  const cityForecast = forecastData[cityName] || [];
  const dailyData = cityForecast.filter((_, i) => i % 8 === 0).map((item) => ({
    date: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
    temp:
      unit === 'celsius'
        ? item.main.temp.toFixed(1)
        : (((item.main.temp * 9) / 5) + 32).toFixed(1),
  }));

  return (
    <div
      style={{
        width: '320px',
        margin: '20px',
        padding: '20px',
        borderRadius: '15px',
        background: theme === 'dark' ? '#1e293b' : '#f1f5f9',
        color: theme === 'dark' ? '#f8fafc' : '#0f172a',
        textAlign: 'center',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      }}
    >
      {weather && weather.main && (
        <>
          <h3>{weather.name}</h3>
          <p> {temperature}</p>
          <p>{weather.weather[0].description}</p>
          <p> {weather.wind.speed} m/s</p>
          <button onClick={handleAddFavorite}>❤️ Add to Favorites</button>

          {dailyData.length > 0 && (
            <div style={{ height: '150px', marginTop: '10px' }}>
              <h4>5-Day Report</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="temp"
                    stroke={theme === 'dark' ? '#60a5fa' : '#2563eb'}
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default WeatherCard;
