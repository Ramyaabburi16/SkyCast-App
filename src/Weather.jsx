import React, { useRef, useState } from "react";
import axios from "axios";
import "./App.css";   // ✅ Import CSS

function Weather() {
  const city = useRef();
  const [weather, setWeather] = useState(false);

  const handleChange = async () => {
    const cityName = city.current.value;
    const api_key = "f9d66350513b01d521fc010484c2e2e8";

    if (cityName === "") {
      window.alert("Enter city");
      return;
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${api_key}`
      );
      setWeather({ data: response.data });
    } catch (err) {
      console.error(err);
      alert("City not found. Please try again.");
    }
  };

  return (
<>
    <div className="weather-container">
      <h1>Weather App</h1>
      <input type="search" ref={city} placeholder="Enter city..." />
      <button onClick={handleChange}>Search</button>
      {weather && (
        <div className="weather-info">
          <h3>Name: {weather.data.name}</h3>
          <h3>Temp: {weather.data.main.temp} °C</h3>
          <h3>Humidity: {weather.data.main.humidity}%</h3>
          <h3>Description: {weather.data.weather[0].description}</h3>
          <h3>Wind: {weather.data.wind.speed} m/s</h3>
        </div>
      
      )}
    </div>
</>
  );
}

export default Weather;
