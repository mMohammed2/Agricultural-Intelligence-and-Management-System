
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Sprout,
  ScanSearch,
  CloudSun,
  TrendingUp,
  Leaf,
  Activity,
  Bell,
  PlantPot,
  SearchX,
  LogOut
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Prevent dashboard from rendering without a token
  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <Link to="/" className="brand">
          <Sprout size={27} />
          AIMS
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <Link to="/dashboard" className="sidebar-link active">
          <Activity /> Dashboard
        </Link>
        <Link to="/crop-recommendation" className="sidebar-link">
          <PlantPot /> Crop Recommendation
        </Link>
        <Link to="/detect-disease" className="sidebar-link">
          <ScanSearch /> Disease Detection
        </Link>

        <Link to="/diseases" className="sidebar-link">
          <Leaf /> Disease Library
        </Link>

        <Link to="/weather" className="sidebar-link">
          <CloudSun /> Weather
        </Link>

        <Link to="/market" className="sidebar-link">
          <TrendingUp /> Market Prices
        </Link>
        <button onClick={()=>{localStorage.removeItem("token");navigate("/login")}} className="sidebar-link">
          <LogOut /> Logout
        </button>
        
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <span>FARM OVERVIEW</span>
            <h2>Welcome to AIMS </h2>
            <p>Here's what's happening with your farm today.</p>
          </div>

          <button className="notification-btn">
            <Bell />
          </button>
        </header>

        <section className="dashboard-stats">
          <Stat icon={<Sprout />} title="My Crops" value="0" />
          <Stat icon={<ScanSearch />} title="Disease Scans" value="0" />
          <Stat icon={<Activity />} title="Healthy Crops" value="0%" />
        </section>

        <section className="dashboard-content">

          <div className="dashboard-card scan-card">
            <div>
              <span className="form-tag">AI CROP ANALYSIS</span>
              <h2>Is your crop showing signs of disease?</h2>
              <p>
                Upload a crop image and let our disease detection
                system analyze its health.
              </p>
              <Link to="/detect-disease" className="btn-primary">
                Scan Your Crop <ScanSearch size={18} />
              </Link>
            </div>

            <div className="scan-decoration">
              <Leaf size={100} />
            </div>
          </div>

          <div className="dashboard-card">
            <h3>Quick Access</h3>
            <QuickLink to="/diseases" icon={<Leaf />} text="Explore Diseases" />
            <QuickLink to="/weather" icon={<CloudSun />} text="Check Weather" />
            <QuickLink to="/market" icon={<TrendingUp />} text="Market Prices" />
            <QuickLink to="/detect-disease" icon={<ScanSearch />} text="New Crop Scan" />
          </div>

        </section>

        <section className="dashboard-card">
          <h3>Recent Activity</h3>

          <div className="activity-row">
            <SearchX />
            <div>
              <strong>No recent activity</strong>
              <p>Start usign AIMs to track your activities.</p>
            </div>
            <span>Today</span>
          </div>
        </section>

      </main>
    </div>
  );
}

function Stat({ icon, title, value }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

function QuickLink({ to, icon, text }) {
  return (
    <Link to={to} className="quick-link">
      {icon}
      {text}
    </Link>
  );
}

export default Dashboard;
