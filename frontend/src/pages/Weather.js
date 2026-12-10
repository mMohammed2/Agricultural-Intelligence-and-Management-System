
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CloudSun,
  Sprout,
  ArrowLeft,
  MapPin,
  Search,
  Loader2,
  RefreshCw,
  Wind,
  Droplets,
  ThermometerSun
} from "lucide-react";

// Get readable weather description
const getWeatherDescription = (code) => {
  const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",
    80: "Rain showers",
    81: "Moderate rain showers",
    82: "Heavy rain showers",
    95: "Thunderstorm"
  };

  return weatherCodes[code] || "Weather information";
};

function Weather() {
  const navigate = useNavigate();

  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);

  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  // 1. Authentication check
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // 2. Fetch weather using coordinates
  const fetchWeather = async (selectedLocation) => {
    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const params = new URLSearchParams({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        current:
          "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
        daily:
          "temperature_2m_max,temperature_2m_min,precipitation_probability_max",
        timezone: "auto",
        forecast_days: "5"
      });

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?${params}`
      );

      if (!response.ok) {
        throw new Error("Weather service is currently unavailable.");
      }

      const data = await response.json();

      if (!data.current) {
        throw new Error("Weather data is unavailable for this location.");
      }

      setWeather(data);

    } catch (err) {
      console.error("Weather API error:", err);
      setError(err.message || "Unable to fetch weather information.");
    } finally {
      setLoading(false);
    }
  };

  // 3. Detect location automatically using IP
  useEffect(() => {
    const detectLocation = async () => {
      if (!localStorage.getItem("token")) return;

      try {
        const response = await fetch("https://ipapi.co/json/");

        if (!response.ok) {
          throw new Error("Location detection failed");
        }

        const data = await response.json();

        if (
          data.error ||
          !data.city ||
          !data.country_code ||
          !Number.isFinite(Number(data.latitude)) ||
          !Number.isFinite(Number(data.longitude))
        ) {
          throw new Error("Invalid location information");
        }

        const detectedLocation = {
          name: data.city,
          country: data.country_name,
          countryCode: data.country_code,
          latitude: Number(data.latitude),
          longitude: Number(data.longitude)
        };

        setLocation(detectedLocation);

        // Automatically load weather without confirmation
        await fetchWeather(detectedLocation);

      } catch (err) {
        console.error("Location detection error:", err);

        setError(
          "Unable to detect your location. Please search for your city."
        );

        setLoading(false);
      }
    };

    detectLocation();
  }, []);

  // 4. Search cities worldwide
  useEffect(() => {
    if (search.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setSearching(true);

        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(search)}&count=8&language=en&format=json`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("City search failed");
        }

        const data = await response.json();

        setSuggestions(data.results || []);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearching(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  // 5. Select a manually searched city
  const selectCity = (city) => {
    const selectedLocation = {
      name: city.name,
      country: city.country,
      countryCode: city.country_code,
      latitude: city.latitude,
      longitude: city.longitude
    };

    setLocation(selectedLocation);
    setSearch("");
    setSuggestions([]);

    fetchWeather(selectedLocation);
  };

  return (
    <div className="module-page">

      <header className="module-header">
        <Link to="/dashboard">
          <ArrowLeft /> Dashboard
        </Link>

        <Link to="/" className="brand">
          <Sprout /> AIMS
        </Link>
      </header>

      <div className="module-content">

        <span className="form-tag">FARM WEATHER</span>

        <h1>Weather Monitoring</h1>

        <p>
          Weather insights to help you plan farming activities.
        </p>

        {/* Location */}
        <div className="location-info">
          <MapPin size={18} />

          {location ? (
            <span>
              {location.name}, {location.country}
            </span>
          ) : (
            <span>Detecting your location...</span>
          )}
        </div>

        {/* City search */}
        <div className="city-search">

          <div className="search-input">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search another city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {searching && (
              <Loader2 className="animate-spin" />
            )}
          </div>

          {suggestions.length > 0 && (
            <div className="city-suggestions">
              {suggestions.map((city) => (
                <button
                  type="button"
                  key={city.id}
                  onClick={() => selectCity(city)}
                >
                  <MapPin size={16} />

                  <span>
                    <strong>{city.name}</strong>
                    <small>
                      {city.admin1 ? `${city.admin1}, ` : ""}
                      {city.country}
                    </small>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="weather-card">
            <Loader2 className="animate-spin" size={35} />
            <h2>Loading Weather</h2>
            <p>Getting the latest weather information...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="weather-card">
            <CloudSun size={50} />

            <h2>Weather Unavailable</h2>

            <p>{error}</p>

            {location && (
              <button
                className="retry-button"
                onClick={() => fetchWeather(location)}
              >
                <RefreshCw size={16} />
                Retry
              </button>
            )}
          </div>
        )}

        {/* Weather dashboard */}
        {!loading && !error && weather && (
          <div className="weather-card">

            <CloudSun size={55} />

            <h2>{location?.name}</h2>

            <h1>
              {Math.round(weather.current.temperature_2m)}°C
            </h1>

            <p>
              {getWeatherDescription(
                weather.current.weather_code
              )}
            </p>

            <div className="weather-details">

              <div>
                <ThermometerSun />
                <strong>
                  {Math.round(
                    weather.current.apparent_temperature
                  )}°C
                </strong>
                <span>Feels like</span>
              </div>

              <div>
                <Droplets />
                <strong>
                  {weather.current.relative_humidity_2m}%
                </strong>
                <span>Humidity</span>
              </div>

              <div>
                <Wind />
                <strong>
                  {weather.current.wind_speed_10m} km/h
                </strong>
                <span>Wind speed</span>
              </div>

            </div>

            {/* Five-day forecast */}
            <div className="forecast-section">
              <h3>5-Day Forecast</h3>

              {weather.daily.time.map((date, index) => (
                <div className="forecast-row" key={date}>
                  <span>
                    {new Date(date + "T00:00:00").toLocaleDateString(
                      "en-US",
                      { weekday: "short" }
                    )}
                  </span>

                  <span>
                    {Math.round(
                      weather.daily.temperature_2m_min[index]
                    )}°C
                    {" / "}
                    {Math.round(
                      weather.daily.temperature_2m_max[index]
                    )}°C
                  </span>

                  <span>
                    {weather.daily.precipitation_probability_max[index]}%
                    <small> Rain</small>
                  </span>
                </div>
              ))}
            </div>

            <p className="market-note">
              Weather data provided by Open-Meteo.
              Last updated: {weather.current.time}
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

export default Weather;
