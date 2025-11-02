import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useSelector } from 'react-redux';

const WeatherCharts = ({ forecast }) => {
  const { unit } = useSelector((state) => state.weather);

  const convertTemp = (temp) => {
    return unit === 'fahrenheit' ? (temp * 9/5) + 32 : temp;
  };

  if (!forecast.list) return null;

  // Process data for temperature chart
  const tempData = forecast.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).getHours() + ':00',
    temperature: Math.round(convertTemp(item.main.temp)),
    feels_like: Math.round(convertTemp(item.main.feels_like))
  }));

  // Process data for daily forecast
  const dailyData = forecast.list.filter((item, index) => index % 8 === 0).slice(0, 5);
  const dailyChartData = dailyData.map(item => ({
    day: new Date(item.dt * 1000).toLocaleDateString('en', { weekday: 'short' }),
    max: Math.round(convertTemp(item.main.temp_max)),
    min: Math.round(convertTemp(item.main.temp_min)),
    humidity: item.main.humidity
  }));

  return (
    <div className="charts-container">
      <div className="chart-section">
        <h3>24-Hour Temperature Forecast</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={tempData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis label={{ value: `°${unit === 'celsius' ? 'C' : 'F'}`, angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temperature" stroke="#8884d8" name="Temperature" />
            <Line type="monotone" dataKey="feels_like" stroke="#82ca9d" name="Feels Like" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-section">
        <h3>5-Day Forecast</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis yAxisId="left" label={{ value: `°${unit === 'celsius' ? 'C' : 'F'}`, angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Humidity %', angle: -90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="max" fill="#8884d8" name="Max Temp" />
            <Bar yAxisId="left" dataKey="min" fill="#82ca9d" name="Min Temp" />
            <Line yAxisId="right" type="monotone" dataKey="humidity" stroke="#ff7300" name="Humidity" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeatherCharts;