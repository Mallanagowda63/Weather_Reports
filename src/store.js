import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_KEY = '8860f4d693811fbdd2dfcfccd8dd695f';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchCurrentWeather = createAsyncThunk(
  'weather/fetchCurrent',
  async (city) => {
    const res = await fetch(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
    return res.json();
  }
);

export const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (city) => {
    const res = await fetch(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`);
    return res.json();
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    currentWeather: {},
    forecastData: {},
    favorites: [],
    popularCities: ['London', 'New York', 'Tokyo', 'Paris', 'Sydney'],
    unit: 'celsius',
    theme: 'light',
    searchedCity: '',
  },
  reducers: {
    addFavorite: (state, action) => {
      if (!state.favorites.find(fav => fav.name === action.payload.name)) {
        state.favorites.push(action.payload);
      }
    },
    toggleUnit: (state) => {
      state.unit = state.unit === 'celsius' ? 'fahrenheit' : 'celsius';
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setSearchedCity: (state, action) => {
      state.searchedCity = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentWeather.fulfilled, (state, action) => {
        state.currentWeather = action.payload;
      })
      .addCase(fetchForecast.fulfilled, (state, action) => {
        const city = action.payload.city?.name;
        if (city) state.forecastData[city] = action.payload.list;
      });
  },
});

export const { addFavorite, toggleUnit, toggleTheme, setSearchedCity } = weatherSlice.actions;

const store = configureStore({
  reducer: { weather: weatherSlice.reducer },
});

export default store;
