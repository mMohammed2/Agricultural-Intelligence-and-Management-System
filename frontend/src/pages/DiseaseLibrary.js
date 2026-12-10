import React from "react";
import { Link } from "react-router-dom";
import { Sprout, Leaf, ArrowLeft } from "lucide-react";

const diseases = [
  {
    name: "Early Blight",
    crop: "Tomato / Potato",
    symptoms: "Brown spots with concentric rings on leaves.",
    treatment: "Remove infected leaves and follow locally approved disease management recommendations."
  },
  {
    name: "Late Blight",
    crop: "Potato / Tomato",
    symptoms: "Dark water-soaked patches on leaves.",
    treatment: "Remove infected material and seek appropriate fungicide guidance."
  },
  {
    name: "Powdery Mildew",
    crop: "Multiple Crops",
    symptoms: "White powder-like patches on leaves.",
    treatment: "Improve airflow and use suitable crop-specific management practices."
  },
  {
    name: "Leaf Rust",
    crop: "Wheat",
    symptoms: "Orange or brown rust-colored pustules.",
    treatment: "Use resistant varieties and follow local agricultural recommendations."
  }
];

function DiseaseLibrary() {
  return (
    <div className="module-page">
      <header className="module-header">
        <Link to="/dashboard"><ArrowLeft /> Dashboard</Link>
        <Link to="/" className="brand"><Sprout /> AIMS</Link>
      </header>

      <div className="module-content">
        <span className="form-tag">CROP HEALTH KNOWLEDGE</span>
        <h1>Plant Disease Library</h1>
        <p>Understand common crop diseases and their symptoms.</p>

        <div className="disease-grid">
          {diseases.map((disease, index) => (
            <div className="disease-card" key={index}>
              <div className="feature-icon"><Leaf /></div>
              <span>{disease.crop}</span>
              <h3>{disease.name}</h3>
              <p><strong>Symptoms:</strong> {disease.symptoms}</p>
              <p><strong>Management:</strong> {disease.treatment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DiseaseLibrary;