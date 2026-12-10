import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sprout,
  TrendingUp,
  ArrowLeft,
  MapPin,
  Search,
  Loader2,
  RefreshCw
} from "lucide-react";

const commodities = ["Wheat", "Rice", "Soybean", "Maize"];

function MarketPrices() {
  const navigate = useNavigate();

  const [location, setLocation] = useState(null);
  const [marketData, setMarketData] = useState([]);

  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [detecting, setDetecting] = useState(true);

  const [error, setError] = useState("");

  // 1. Authentication check
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // 2. Fetch market prices for selected location  
  const fetchPrices = async (selectedLocation) => {
    try {
      setLoading(true);
      setError("");
      setMarketData([]);
      setLocation(selectedLocation);

      let prices = [];

      // INDIA: Agmarknet public API
      if (selectedLocation.countryCode === "IN") {

        const requests = commodities.map(async (commodity) => {
          const params = new URLSearchParams({
            commodity,
            state: selectedLocation.state || "",
            district: selectedLocation.district || selectedLocation.name,
            limit: "100"
          });

          const response = await fetch(
            `https://api.dharun.dev/v1/mandi?${params}`
          );

          const result = await response.json();

          if (!response.ok) {
            throw new Error(
              result.error?.message || "Mandi API request failed"
            );
          }

          return (result.data || []).map((item) => ({
            id: item.id,
            crop: item.commodity || commodity,
            market: item.market,
            price: Number(item.modal_price),
            minPrice: Number(item.min_price),
            maxPrice: Number(item.max_price),
            currency: "₹",
            unit: "Quintal",
            date: item.date,
            source: "Agmarknet"
          }));
        });

        const results = await Promise.all(requests);
        prices = results.flat();
      }

      // INTERNATIONAL: FAO FPMA public API
      else {

        const iso3 = selectedLocation.countryCode3;

        if (!iso3) {
          throw new Error(
            "Country code is missing. Please select your location again."
          );
        }

        const seriesResponse = await fetch(
          `https://fpma.fao.org/giews/v4/global/price_module/api/v1/FpmaSerieDomestic/?iso3_country_codes=${iso3}&page_size=100`
        );

        if (!seriesResponse.ok) {
          throw new Error("FAO price series could not be loaded.");
        }

        const seriesData = await seriesResponse.json();

        const availableSeries = (seriesData.results || []).filter(
          (series) =>
            commodities.some(
              (crop) =>
                series.commodity?.toLowerCase().includes(crop.toLowerCase())
            )
        );

        if (availableSeries.length === 0) {
          throw new Error(
            "No matching agricultural price series found for this country."
          );
        }

        const selectedSeries = availableSeries.slice(0, 20);

        const seriesGroups = selectedSeries.filter(
          (series) => series.periodicity?.length
        );

        const requests = seriesGroups.map(async (series) => {

          const frequency = ["daily", "weekly", "monthly"].find(
            (period) =>
              series.periodicity.some(
                (item) => item.period === period
              )
          );

          if (!frequency) return [];

          const params = new URLSearchParams({
            uuid__in: series.uuid,
            periodicity: frequency
          });

          const response = await fetch(
            `https://fpma.fao.org/giews/v4/global/price_module/api/v1/FpmaSeriePrice/?${params}`
          );

          if (!response.ok) return [];

          const result = await response.json();

          const priceSeries = result.results?.[0];
          const datapoints = priceSeries?.datapoints || [];

          if (!datapoints.length) return [];

          const latest = datapoints.reduce((a, b) =>
            a.date > b.date ? a : b
          );

          return [{
            id: series.uuid,
            crop: series.commodity,
            market: series.market || selectedLocation.name,
            price: latest.price_value,
            currency: series.currency || "Local currency",
            unit: series.measure_unit_label || "As reported",
            date: latest.date,
            source: "FAO FPMA",
            priceType: series.price_type
          }];
        });

        const results = await Promise.all(requests);
        prices = results.flat();
      }

      setMarketData(prices);

      if (prices.length === 0) {
        setError(
          "No agricultural price records are available for this location."
        );
      }

    } catch (err) {
      console.error("Market price API error:", err);
      setError(err.message || "Unable to fetch market prices.");
    } finally {
      setLoading(false);
    }
  };


  // 3. Automatically detect location using IP
  useEffect(() => {
    const detectLocation = async () => {
      if (!localStorage.getItem("token")) {
        setDetecting(false);
        return;
      }

      try {
        const response = await fetch("https://ipapi.co/json/");

        if (!response.ok) {
          throw new Error("Location detection failed.");
        }

        const data = await response.json();

        if (
          data.error ||
          !data.city ||
          !data.country_code ||
          !Number.isFinite(Number(data.latitude)) ||
          !Number.isFinite(Number(data.longitude))
        ) {
          throw new Error("Invalid location information.");
        }

        const detectedLocation = {
          name: data.city,
          country: data.country_name,
          countryCode: data.country_code,
          latitude: Number(data.latitude),
          longitude: Number(data.longitude)
        };

        // Automatically select detected location
        setLocation(detectedLocation);

        // Fetch prices without asking for confirmation
        await fetchPrices(detectedLocation);

      } catch (err) {
        console.error("Location detection error:", err);

        setError(
          "Unable to detect your location. Please search for a city."
        );

      } finally {
        setDetecting(false);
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
          throw new Error("City search failed.");
        }

        const data = await response.json();

        setSuggestions(data.results || []);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("City search error:", err);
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

  // 5. Select manually searched city
  const selectCity = (city) => {
    const selectedLocation = {
      name: city.name,
      country: city.country,
      countryCode: city.country_code,
      latitude: city.latitude,
      longitude: city.longitude
    };

    setSearch("");
    setSuggestions([]);

    fetchPrices(selectedLocation);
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

        <span className="form-tag">
          AGRICULTURAL MARKET
        </span>

        <h1>Crop Market Prices</h1>

        <p>
          Explore agricultural commodity prices around the world.
        </p>

        {/* Detected location */}
        <div className="location-info">
          <MapPin size={18} />

          {detecting ? (
            <span>Detecting your location...</span>
          ) : location ? (
            <span>
              {location.name}, {location.country}
            </span>
          ) : (
            <span>Location not detected. Search for a city.</span>
          )}
        </div>

        {/* City search */}
        <div className="city-search">

          <div className="search-input">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search city or country..."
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
          <div className="market-loading">
            <Loader2 className="animate-spin" size={30} />

            <h3>Fetching Market Prices</h3>

            <p>
              Finding agricultural prices for your selected location...
            </p>
          </div>
        )}

        {/* Error and retry */}
        {!loading && error && (
          <div className="market-card">

            <h3>Market Prices Unavailable</h3>

            <p className="market-error">{error}</p>

            {location && (
              <button
                className="retry-button"
                onClick={() => fetchPrices(location)}
              >
                <RefreshCw size={16} />
                Retry
              </button>
            )}

          </div>
        )}

        {/* Market prices */}
        {!loading && !error && (
          <div className="market-card">

            {marketData.length > 0 ? (
              marketData.map((item, index) => (
                <div
                  className="market-row"
                  key={item.id || `${item.crop}-${index}`}
                >

                  <div>
                    <h3>{item.crop}</h3>

                    <span>
                      {item.market || location?.name}
                    </span>
                  </div>

                  <div>
                    <strong>
                      {item.currency || "₹"}{" "}
                      {Number(item.price).toLocaleString("en-IN")}
                    </strong>

                    <span>
                      Per {item.unit || "Quintal"}
                    </span>
                  </div>

                  <TrendingUp color="#269653" />

                </div>
              ))
            ) : (
              <p>
                Select a location to view available market prices.
              </p>
            )}

            <p className="market-note">
              Market prices may vary by location, commodity,
              market and reporting date.
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

export default MarketPrices;