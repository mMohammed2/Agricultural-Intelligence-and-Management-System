import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import DiseaseDetection from "./pages/DiseaseDetection";
import DiseaseLibrary from "./pages/DiseaseLibrary";
import Weather from "./pages/Weather";
import MarketPrices from "./pages/MarketPrices";
import CropRecommendation from "./pages/CropRecommendation";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Application Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/detect-disease" element={<DiseaseDetection />} />
        <Route path="/diseases" element={<DiseaseLibrary />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/market" element={<MarketPrices />} />
        <Route
          path="/crop-recommendation"
          element={<CropRecommendation />}
        />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
