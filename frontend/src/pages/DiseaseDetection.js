import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sprout, Upload, Image, ScanSearch, ArrowLeft } from "lucide-react";

function DiseaseDetection() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleAnalyze = () => {
    if (!image) {
      alert("Please upload a crop image first.");
      return;
    }

    alert("Connect your AI disease detection API here.");
  };

  return (
    <div className="module-page">
      <header className="module-header">
        <Link to="/dashboard"><ArrowLeft /> Dashboard</Link>
        <Link to="/" className="brand"><Sprout /> AIMS</Link>
      </header>

      <div className="module-content">
        <span className="form-tag">AI POWERED ANALYSIS</span>
        <h1>Crop Disease Detection</h1>
        <p>
          Upload an image of your crop to identify potential diseases
          and receive treatment recommendations.
        </p>

        <div className="upload-card">
          <div className="upload-area">
            {preview ? (
              <img src={preview} alt="Crop preview" className="image-preview" />
            ) : (
              <>
                <Upload size={45} />
                <h3>Upload Crop Image</h3>
                <p>Choose a clear image of the affected plant.</p>
                <span>PNG, JPG or JPEG</span>
              </>
            )}

            <label className="btn-primary upload-btn">
              <Image size={18} /> Choose Image
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                hidden
              />
            </label>
          </div>

          {image && (
            <p className="selected-file">{image.name}</p>
          )}

          <button
            className="btn-primary analyze-btn"
            onClick={handleAnalyze}
          >
            <ScanSearch size={18} />
            Analyze Crop
          </button>
        </div>
      </div>
    </div>
  );
}

export default DiseaseDetection;