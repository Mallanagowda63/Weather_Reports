import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentWeather, fetchForecast } from '../store/weatherSlice.js'; // Add .js
import WeatherCharts from '../components/WeatherCharts.js'; // Add .js

const CityDetail = () => {
  const { cityName } = useParams();
  const dispatch = useDispatch();
  const { currentWeather, forecast, unit } = useSelector((state) => state.weather);

  useEffect(() => {
    if (cityName) {
      dispatch(fetchCurrentWeather(cityName));
      dispatch(fetchForecast(cityName));
    }
  }, [cityName, dispatch]);

  const convertTemp = (temp) => {
    return unit === 'fahrenheit' ? (temp * 9/5) + 32 : temp;
  };

  if (!currentWeather || !forecast.list) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="city-detail">
      <div className="city-header">
        <h1>{currentWeather.name}, {currentWeather.sys?.country}</h1>
        <div className="current-weather">
          <div className="main-temp">
            {Math.round(convertTemp(currentWeather.main.temp))}°{unit === 'celsius' ? 'C' : 'F'}
          </div>
          <div className="weather-condition">
            {currentWeather.weather?.[0]?.description}
          </div>
        </div>
      </div>

      <div className="weather-stats">
        <div className="stat-card">
          <h4>Feels Like</h4>
          <p>{Math.round(convertTemp(currentWeather.main.feels_like))}°</p>
        </div>
        <div className="stat-card">
          <h4>Humidity</h4>
          <p>{currentWeather.main.humidity}%</p>
        </div>
        <div className="stat-card">
          <h4>Wind Speed</h4>
          <p>{currentWeather.wind.speed} m/s</p>
        </div>
        <div className="stat-card">
          <h4>Pressure</h4>
          <p>{currentWeather.main.pressure} hPa</p>
        </div>
        <div className="stat-card">
          <h4>Visibility</h4>
          <p>{(currentWeather.visibility / 1000).toFixed(1)} km</p>
        </div>
      </div>

      <WeatherCharts forecast={forecast} />

      <div className="hourly-forecast">
        <h3>24-Hour Forecast</h3>
        <div className="hourly-list">
          {forecast.list.slice(0, 8).map((hour, index) => (
            <div key={index} className="hour-item">
              <div className="hour-time">
                {new Date(hour.dt * 1000).getHours()}:00
              </div>
              <div className="hour-temp">
                {Math.round(convertTemp(hour.main.temp))}°
              </div>
              <div className="hour-desc">
                {hour.weather[0].main}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CityDetail;