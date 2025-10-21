import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar.jsx";
import { Sun, CloudRain, Wind, Droplets } from "lucide-react";
import {getWeatherByCoords} from "../api/weatherApi.js";

const Home = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    // Ask for user's location when app opens
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const data = await getWeatherByCoords(latitude, longitude);
            setWeather(data);
          } catch (err) {
            console.error("Failed to fetch weather by location:", err);
          }
        },
        (error) => {
          console.warn("Location permission denied:", error);
        }
      );
    } else {
      console.warn("Geolocation is not supported by this browser.");
    }
  }, []);

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gradient-to-br from-sky-500 via-blue-400 to-indigo-500 text-white">
      <main className="flex flex-col justify-start items-center w-11/12 sm:w-1/2 md:w-1/3 
        bg-white/15 backdrop-blur-md rounded-3xl shadow-2xl p-6 space-y-5 
        max-h-[85vh] overflow-hidden">
        
        <h1 className="text-2xl sm:text-3xl font-bold tracking-wide text-white drop-shadow-md">
          Weather App 🌤️
        </h1>

        <div className="w-full flex justify-center">
          <SearchBar onWeatherData={setWeather} />
        </div>

        {weather && (
          <>
            <section className="text-center space-y-2 mt-4">
              <Sun size={55} className="mx-auto text-yellow-300 drop-shadow-md" />
              <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
                {Math.round(weather.main.temp)}°C
              </h2>
              <p className="text-lg font-medium">{weather.name}, {weather.sys.country}</p>
              <p className="text-sm text-blue-100 italic">{weather.weather[0].description}</p>
            </section>

            <div className="w-3/4 border-t border-white/20 my-2" />

            <section className="grid grid-cols-2 gap-4 text-center w-full text-gray-100">
              <div className="flex flex-col items-center justify-center bg-white/10 rounded-xl py-2">
                <Wind size={22} className="text-blue-200" />
                <p className="text-sm mt-1">Wind</p>
                <span className="font-semibold">{weather.wind.speed} km/h</span>
              </div>

              <div className="flex flex-col items-center justify-center bg-white/10 rounded-xl py-2">
                <Droplets size={22} className="text-blue-200" />
                <p className="text-sm mt-1">Humidity</p>
                <span className="font-semibold">{weather.main.humidity}%</span>
              </div>

              <div className="flex flex-col items-center justify-center bg-white/10 rounded-xl py-2">
                <CloudRain size={22} className="text-blue-200" />
                <p className="text-sm mt-1">Pressure</p>
                <span className="font-semibold">{weather.main.pressure} hPa</span>
              </div>

              <div className="flex flex-col items-center justify-center bg-white/10 rounded-xl py-2">
                <Sun size={22} className="text-yellow-200" />
                <p className="text-sm mt-1">Feels Like</p>
                <span className="font-semibold">{Math.round(weather.main.feels_like)}°C</span>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Home;
