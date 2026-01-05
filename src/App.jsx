import { useState } from "react";
import SearchBar from "./components/Search_bar";
import WeatherCard from "./components/Weather_card";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  //const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      setError("");
      const response = await fetch(
        `/api/weather?city=${city}`
      );

      console.log(response);
      console.log(response.text);

      if (!response.ok) {
        throw new Error("City not found");
      }
      console.log("passed")

      const data = await response.json();
      console.log(data);

      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Weather App</h1>

      {/* SearchBar usage */}
      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={fetchWeather}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* WeatherCard usage */}
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;