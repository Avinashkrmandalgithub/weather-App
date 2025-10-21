import React, { useState } from "react";
import { Search } from "lucide-react";
import {getWeatherByCity}  from "../api/weatherApi.js";

const SearchBar = ({ onWeatherData }) => {
  const [city, setCity] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    try {
      const data = await getWeatherByCity(city);
      onWeatherData(data);
    } catch (err) {
      alert("City not found. Please try again!");
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex justify-center w-full"
    >
      <div className="relative w-full max-w-xs sm:max-w-sm">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search location..."
          className="w-full pl-10 pr-4 py-2 bg-white/80 rounded-full 
                     backdrop-blur-sm placeholder-gray-500 text-gray-800 
                     shadow-md border border-gray-200 
                     focus:outline-none focus:ring-2 focus:ring-blue-400 
                     transition-all duration-300"
        />
      </div>
    </form>
  );
};

export default SearchBar;
