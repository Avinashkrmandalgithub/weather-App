import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const API_URI = import.meta.env.VITE_API_URI;

// Fetch weather by city name
export const getWeatherByCity = async (city) => {
  try {
    const response = await axios.get(`${API_URI}/weather`, {
      params: {
        q: city,
        units: "metric",
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching weather by city:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch weather");
  }
};

// Fetch weather by coordinates
export const getWeatherByCoords = async (lat, lon) => {
  try {
    const response = await axios.get(`${API_URI}/weather`, {
      params: {
        lat,
        lon,
        units: "metric",
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching weather by coordinates:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch weather by coordinates");
  }
};
