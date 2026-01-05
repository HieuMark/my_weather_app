function WeatherCard({ weather }) {
  return (
    <div>
      <h2>
        {weather.location.name}, {weather.location.country}
      </h2>

      <img
        src={weather.current.condition.icon}
        alt={weather.current.condition.text}
      />

      <p>Temperature: {weather.current.temp_c}°C</p>
      <p>Condition: {weather.current.condition.text}</p>
      <p>Humidity: {weather.current.humidity}%</p>
      <p>Wind: {weather.current.wind_kph} kph</p>
    </div>
  );
}

export default WeatherCard;