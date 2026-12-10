import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Apple,
  Banana,
  Bean,
  Cherry,
  Citrus,
  Coffee,
  Flower2,
  Grape,
  Leaf,
  Salad,
  Sprout,
  TreePalm,
  Wheat,
  Carrot,
  Map,
  Ruler,
  ArrowRight,
  CalendarDays
} from "lucide-react";

import "./CropResult.css";

const cropDetails = {
  apple: {
    name: "Apple",
    icon: Apple,
    color: "#DC4444",
    category: "Fruit Crop"
  },
  banana: {
    name: "Banana",
    icon: Banana,
    color: "#D9A900",
    category: "Fruit Crop"
  },
  blackgram: {
    name: "Black Gram",
    icon: Bean,
    color: "#72523D",
    category: "Pulse Crop"
  },
  chickpea: {
    name: "Chickpea",
    icon: Sprout,
    color: "#B68A47",
    category: "Pulse Crop"
  },
  coconut: {
    name: "Coconut",
    icon: TreePalm,
    color: "#29965C",
    category: "Plantation Crop"
  },
  coffee: {
    name: "Coffee",
    icon: Coffee,
    color: "#96613C",
    category: "Plantation Crop"
  },
  cotton: {
    name: "Cotton",
    icon: Flower2,
    color: "#8A8A8A",
    category: "Fibre Crop"
  },
  grapes: {
    name: "Grapes",
    icon: Grape,
    color: "#8655B5",
    category: "Fruit Crop"
  },
  jute: {
    name: "Jute",
    icon: Leaf,
    color: "#8B9B42",
    category: "Fibre Crop"
  },
  kidneybeans: {
    name: "Kidney Beans",
    icon: Bean,
    color: "#A34735",
    category: "Pulse Crop"
  },
  lentil: {
    name: "Lentil",
    icon: Bean,
    color: "#C58B46",
    category: "Pulse Crop"
  },
  maize: {
    name: "Maize",
    icon: Wheat,
    color: "#E1A62B",
    category: "Cereal Crop"
  },
  mango: {
    name: "Mango",
    icon: Cherry,
    color: "#E69A24",
    category: "Fruit Crop"
  },
  mothbeans: {
    name: "Moth Beans",
    icon: Bean,
    color: "#96734C",
    category: "Pulse Crop"
  },
  mungbean: {
    name: "Mung Bean",
    icon: Sprout,
    color: "#459B56",
    category: "Pulse Crop"
  },
  muskmelon: {
    name: "Muskmelon",
    icon: Salad,
    color: "#D9A34C",
    category: "Fruit Crop"
  },
  orange: {
    name: "Orange",
    icon: Citrus,
    color: "#EF922C",
    category: "Fruit Crop"
  },
  papaya: {
    name: "Papaya",
    icon: Carrot,
    color: "#E78B35",
    category: "Fruit Crop"
  },
  pigeonpeas: {
    name: "Pigeon Peas",
    icon: Sprout,
    color: "#8D9A44",
    category: "Pulse Crop"
  },
  pomegranate: {
    name: "Pomegranate",
    icon: Apple,
    color: "#C6374D",
    category: "Fruit Crop"
  },
  rice: {
    name: "Rice",
    icon: Wheat,
    color: "#B99B4C",
    category: "Cereal Crop"
  },
  watermelon: {
    name: "Watermelon",
    icon: Salad,
    color: "#3C9A5B",
    category: "Fruit Crop"
  }
};

function CropResult({ result }) {

  const navigate = useNavigate();

  const [area, setArea] = useState("");
  const [unit, setUnit] = useState("acres");
  const [plantingDate, setPlantingDate] = useState("");
  const [error, setError] = useState("");

  if (!result?.crop) return null;

  const cropKey = result.crop.toLowerCase().trim();

  const crop = cropDetails[cropKey] || {
    name: result.crop,
    icon: Sprout,
    color: "#39834B",
    category: "Recommended Crop"
  };

  const CropIcon = crop.icon;

  // Start farm tracking
  const handleStartTracking = (e) => {
    e.preventDefault();

    setError("");

    if (!area || !Number.isFinite(Number(area)) || Number(area) <= 0) {
      setError("Please enter a valid cultivation area.");
      return;
    }

    if (!plantingDate) {
      setError("Please select your planned planting date.");
      return;
    }

    const farmData = {
      crop: crop.name,
      confidence: result.confidence,
      category: crop.category,
      area: Number(area),
      unit: unit,
      plantingDate: plantingDate
    };

    navigate("/farm-tracking", {
      state: farmData
    });
  };

  return (
    <section className="crop-result-card">

      {/* Prediction result */}
      <div className="crop-result-header">
        <span className="crop-result-tag">
          RECOMMENDED CROP
        </span>
      </div>

      <div className="crop-result-body">

        <div
          className="crop-icon-container"
          style={{
            "--crop-color": crop.color
          }}
        >
          <CropIcon
            size={95}
            strokeWidth={1.5}
          />
        </div>

        <div className="crop-result-details">

          <span className="crop-category">
            {crop.category}
          </span>

          <h2>{crop.name}</h2>

          <p>
            Your soil and weather conditions indicate
            that this crop may be suitable for cultivation.
          </p>

          <div className="crop-confidence">
            <span>Prediction Confidence</span>
            <strong>{result.confidence}%</strong>
          </div>

        </div>

      </div>

      <div className="crop-result-footer">
        <Sprout size={18} />
        Smart Agriculture Recommendation
      </div>

      {/* Farm Area Tracking */}
      <div className="farm-tracking-form">

        <div className="farm-tracking-heading">

          <div className="farm-tracking-icon">
            <Map size={25} />
          </div>

          <div>
            <h3>Start Your Farm Tracking</h3>
            <p>
              Enter your field details to start monitoring
              your cultivation.
            </p>
          </div>

        </div>

        <form onSubmit={handleStartTracking}>

          {/* Farm Area */}
          <div className="farm-form-field">

            <label htmlFor="farm-area">
              Field Cultivation Area
            </label>

            <div className="farm-input-wrapper">

              <Ruler size={19} />

              <input
                id="farm-area"
                type="number"
                min="0.01"
                step="any"
                placeholder="Enter your field area"
                value={area}
                onChange={(e) => {
                  setArea(e.target.value);
                  setError("");
                }}
                required
              />

              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                aria-label="Area unit"
              >
                <option value="acres">Acres</option>
                <option value="hectares">Hectares</option>
              </select>

            </div>

          </div>

          {/* Planting Date */}
          <div className="farm-form-field">

            <label htmlFor="planting-date">
              Planned Planting Date
            </label>

            <div className="farm-input-wrapper">

              <CalendarDays size={19} />

              <input
                id="planting-date"
                type="date"
                value={plantingDate}
                onChange={(e) => {
                  setPlantingDate(e.target.value);
                  setError("");
                }}
                required
              />

            </div>

          </div>

          {/* Error */}
          {error && (
            <div className="crop-error">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="farm-tracking-button"
          >
            <Map size={19} />
            Start Tracking
            <ArrowRight size={19} />
          </button>

        </form>

      </div>

    </section>
  );
}

export default CropResult;