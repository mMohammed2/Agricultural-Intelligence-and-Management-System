import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Sprout,
  Thermometer,
  Droplets,
  CloudRain,
  FlaskConical,
  ArrowLeft,
  Leaf,
  TrendingUp,
  Loader2
} from "lucide-react";
import CropResult from "./CropResult";
import "../App.css";

function CropRecommendation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph:"",
    temperature: "",
    humidity: "",
    rainfall: ""
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setError("");
  };

  // Predict suitable crop
  const handlePredict = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);

    // Get authentication token
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    // Validate all inputs
    const values = Object.values(formData);

    if (
      values.some(
        (value) =>
          value.trim() === "" ||
          !Number.isFinite(Number(value))
      )
    ) {
      setError("Please enter all seven valid values.");
      return;
    }

    // Validate numeric ranges
    if (
      Number(formData.nitrogen) < 0 ||
      Number(formData.phosphorus) < 0 ||
      Number(formData.potassium) < 0 ||
      Number(formData.rainfall) < 0 ||
      Number(formData.ph) < 0 ||
      Number(formData.ph) > 14 ||
      Number(formData.humidity) < 0 ||
      Number(formData.humidity) > 100 ||
      Number(formData.temperature) < -50 ||
      Number(formData.temperature) > 70
    ) {
      setError("Please enter values within the allowed ranges.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:8080/api/predict/crop",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },

          body: JSON.stringify({
            nitrogen: Number(formData.nitrogen),
            phosphorus: Number(formData.phosphorus),
            potassium: Number(formData.potassium),
            ph: Number(formData.ph),
            temperature: Number(formData.temperature),
            humidity: Number(formData.humidity),
            rainfall: Number(formData.rainfall)
          })
        }
      );

      // Handle expired or invalid token
      if (response.status === 401) {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Crop prediction failed."
        );
      }

      // Save prediction result
      setResult({
      crop: data.crop,
      confidence: data.confidence ?? "Not provided",
    });

    } catch (err) {
      console.error("Prediction error:", err);

      setError(
        err.message || "Unable to connect to the prediction server."
      );

    } finally {
      setLoading(false);
    }
  };

  // Form fields  
  const fields = [
    {
      name: "nitrogen",
      label: "Nitrogen (N)",
      placeholder: "Enter nitrogen value",
      icon: FlaskConical,
      unit: "kg/ha",
      description:
        "Represents the amount of nitrogen available in the soil, measured in kg/ha. Nitrogen is essential for plant growth, leaf development, and chlorophyll formation. Its deficiency or excess can affect crop growth and yield."
    },
    {
      name: "phosphorus",
      label: "Phosphorus (P)",
      placeholder: "Enter phosphorus value",
      icon: FlaskConical,
      unit: "kg/ha",
      description:
        "Represents the amount of phosphorus available in the soil, measured in kg/ha. Phosphorus supports root development, energy transfer, flowering, and seed formation. Adequate phosphorus is important for healthy crop growth."
    },
    {
      name: "potassium",
      label: "Potassium (K)",
      placeholder: "Enter potassium value",
      icon: FlaskConical,
      unit: "kg/ha",
      description:
        "Represents the amount of potassium available in the soil, measured in kg/ha. Potassium helps regulate water balance, supports enzyme activity, improves nutrient transport, and contributes to plant health and stress tolerance."
    },
    {
      name: "ph",
      label: "Soil pH",
      placeholder: "Enter soil pH value",
      icon: FlaskConical,
      unit: "pH",
      description:
        "Represents the pH level of the soil on a scale of 0 to 14. It indicates whether the soil is acidic, neutral, or alkaline. Soil pH affects nutrient availability and influences the suitability of soil for different crops."
    },
    {
      name: "temperature",
      label: "Temperature",
      placeholder: "Enter temperature",
      icon: Thermometer,
      unit: "°C",
      description:
        "Represents the average temperature, measured in degrees Celsius, during the crop-growing period. Temperature influences seed germination, photosynthesis, plant development, and overall crop growth."
    },
    {
      name: "humidity",
      label: "Humidity",
      placeholder: "Enter humidity",
      icon: Droplets,
      unit: "%",
      description:
        "Represents the average relative humidity in the air during the crop-growing period, expressed as a percentage. Humidity affects plant water loss, transpiration, and crop development. High humidity may also increase the risk of fungal diseases."
    },
    {
      name: "rainfall",
      label: "Rainfall",
      placeholder: "Enter rainfall",
      icon: CloudRain,
      unit: "mm",
      description:
        "Represents the total amount of rainfall received during the crop-growing period, measured in millimetres. Rainfall provides water needed for germination, nutrient absorption, and plant growth. Different crops require different amounts of rainfall."
    }
  ];


  return (
    <div className="crop-page">

      {/* Navbar */}
      <header className="crop-navbar">

        <Link to="/dashboard" className="crop-back">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <div className="brand">
          <div className="brand-icon">
            <Sprout size={23} />
          </div>
          AIMS
        </div>

      </header>

      <main className="crop-main">

        {/* Page heading */}
        <div className="crop-heading">

          <span className="form-tag">
            SMART AGRICULTURE
          </span>

          <h1>Find the Right Crop for Your Land</h1>

          <p>
            Enter your soil nutrient levels and current weather
            conditions to discover which crop may be suitable
            for cultivation.
          </p>

        </div>

        <div className="crop-layout">

          {/* Prediction form */}
          <form
            className="crop-form"
            onSubmit={handlePredict}
          >

            {/* Soil details */}
            <div className="crop-section-heading">

              <FlaskConical size={21} />

              <div>
                <h3>Soil Nutrient Details</h3>
                <p>Enter your soil test measurements.</p>
              </div>

            </div>

            <div className="crop-input-grid">

              {fields.slice(0, 4).map((field) => {
                const Icon = field.icon;

                return (
                  <div className="crop-field" key={field.name}>

                    <label htmlFor={field.name}>
                      {field.label}
                    </label>

                    <div className="crop-input-wrapper">

                      <Icon size={18} />

                      <input
                        id={field.name}
                        type="number"
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        min="0"
                        step="any"
                        required
                      />

                      <span>{field.unit}</span>

                    </div>
                    <p className="crop-field-description">
                      {field.description}
                    </p>

                  </div>
                );
              })}

            </div>

            <div className="crop-divider" />

            {/* Weather details */}
            <div className="crop-section-heading">

              <CloudRain size={21} />

              <div>
                <h3>Weather Conditions</h3>
                <p>Enter the current environmental conditions.</p>
              </div>

            </div>

            <div className="crop-input-grid">

              {fields.slice(4).map((field) => {
                const Icon = field.icon;

                return (
                  <div className="crop-field" key={field.name}>

                    <label htmlFor={field.name}>
                      {field.label}
                    </label>

                    <div className="crop-input-wrapper">

                      <Icon size={18} />

                      <input
                        id={field.name}
                        type="number"
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        min={
                          field.name === "temperature"
                            ? "-50"
                            : "0"
                        }
                        max={
                          field.name === "humidity"
                            ? "100"
                            : field.name === "temperature"
                              ? "70"
                              : undefined
                        }
                        step="any"
                        required
                      />

                      <span>{field.unit}</span>

                    </div>
                    <p className="crop-field-description">
                      {field.description}
                    </p>
                  </div>
                );
              })}

            </div>

            {/* Error message */}
            {error && (
              <div className="crop-error">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary crop-submit"
              disabled={loading}
            >

              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={19} />
                  Predicting...
                </>
              ) : (
                <>
                  <Sprout size={19} />
                  Predict Suitable Crop
                </>
              )}

            </button>

          </form>

          {/* Information panel */}
          <aside className="crop-info">

            <div className="crop-info-icon">
              <Leaf size={32} />
            </div>

            <h2>Grow Smarter, Not Harder</h2>

            <p>
              Make informed cultivation decisions using
              soil nutrients and environmental conditions.
            </p>

            <div className="crop-info-item">

              <FlaskConical size={20} />

              <div>
                <strong>Soil Analysis</strong>
                <p>Evaluate essential soil nutrients.</p>
              </div>

            </div>

            <div className="crop-info-item">

              <Thermometer size={20} />

              <div>
                <strong>Weather Analysis</strong>
                <p>Consider temperature and humidity.</p>
              </div>

            </div>

            <div className="crop-info-item">

              <TrendingUp size={20} />

              <div>
                <strong>Smart Recommendation</strong>
                <p>Identify potentially suitable crops.</p>
              </div>

            </div>

          </aside>

        </div>

        {/* Prediction result */}
        {result && (
          <div className="crop-result">

            <span className="form-tag">
              RECOMMENDATION
            </span>

            {result && (
              <CropResult result={result} />
            )}
            </div>
        )}

      </main>

    </div>
  );
}

export default CropRecommendation;