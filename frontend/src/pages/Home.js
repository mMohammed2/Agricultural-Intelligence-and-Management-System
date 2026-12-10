import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Leaf,
  Sprout,
  ScanSearch,
  CloudSun,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Menu
} from "lucide-react";

function Home() {
  const navigate = useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem("token");
    if(token!=null){
      navigate("/dashboard");
    }
  },[navigate]);
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="brand">
          <div className="brand-icon">
            <Sprout size={25} />
          </div>
          <span>AIMS </span>
        </Link>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-link">
            Login
          </Link>
          <Link to="/register" className="btn-primary nav-btn">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>

        <button className="mobile-menu">
          <Menu />
        </button>
      </nav>

      {/* Hero */}
      <section className="hero">

        <div className="hero-content">
          <div className="hero-tag">
            <Leaf size={15} />
            SMART FARMING. HEALTHIER CROPS.
          </div>

          <h1>
            Grow Better.
            <br />
            <span>Farm Smarter.</span>
          </h1>

          <p>
            Your intelligent farming companion. Detect crop diseases,
            get expert treatment recommendations, monitor weather,
            and make smarter agricultural decisions — all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="btn-primary">
              Start Your Journey <ArrowRight size={18} />
            </Link>

            <a href="#features" className="btn-secondary">
              Explore Features
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>AI Powered</h3>
              <span>Crop Analysis</span>
            </div>
            <div>
              <h3>24/7</h3>
              <span>Farm Assistance</span>
            </div>
            <div>
              <h3>All-in-One</h3>
              <span>Farm Platform</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-overlay">
            <div className="floating-card">
              <div className="floating-icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <strong>Crop Health</strong>
                <p>Monitor your crops</p>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Features */}
      <section className="features-section" id="features">

        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Everything Your Farm Needs</h2>
          <p>
            Powerful tools to help farmers make informed decisions
            and protect their crops.
          </p>
        </div>

        <div className="features-grid">

          <Feature
            icon={<ScanSearch />}
            title="AI Disease Detection"
            description="Upload crop images and identify potential plant diseases with AI-powered analysis."
          />

          <Feature
            icon={<Leaf />}
            title="Disease Library"
            description="Explore common crop diseases, their symptoms, causes, and treatment methods."
          />

          <Feature
            icon={<CloudSun />}
            title="Weather Monitoring"
            description="Stay updated with weather conditions and forecasts to plan farming activities."
          />

          <Feature
            icon={<TrendingUp />}
            title="Market Insights"
            description="Explore agricultural market prices and make informed selling decisions."
          />

          <Feature
            icon={<Sprout />}
            title="Crop Management"
            description="Organize crop information and monitor your farming activities."
          />

          <Feature
            icon={<ShieldCheck />}
            title="Smart Recommendations"
            description="Get actionable suggestions to improve crop health and farm productivity."
          />

        </div>
      </section>

      {/* Workflow */}
      <section className="workflow-section" id="how-it-works">
        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How AIMS Works</h2>
          <p>From planting to protecting your crops, everything is simple.</p>
        </div>

        <div className="workflow-grid">
          <Workflow
            number="01"
            title="Create Your Account"
            description="Register and add your farming details."
          />
          <Workflow
            number="02"
            title="Upload Crop Image"
            description="Submit a clear picture of your affected crop."
          />
          <Workflow
            number="03"
            title="Get AI Analysis"
            description="Receive disease predictions and possible symptoms."
          />
          <Workflow
            number="04"
            title="Take Action"
            description="Explore treatment recommendations and protect your crops."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="about">
        <div>
          <span>THE FUTURE OF FARMING STARTS HERE</span>
          <h2>Give Your Crops the Care They Deserve.</h2>
          <p>
            Join the smarter way of farming with AIMS.
          </p>
          <Link to="/register" className="btn-white">
            Get Started Today <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="footer">
        <Link to="/" className="brand footer-brand">
          <Sprout size={24} />
          <span>AIMS</span>
        </Link>
        <p>Empowering farmers through intelligent technology.</p>
        <span>© 2026 AIMS. All rights reserved.</span>
      </footer>

    </div>
  );
}

function Feature({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <ArrowRight size={18} className="feature-arrow" />
    </div>
  );
}

function Workflow({ number, title, description }) {
  return (
    <div className="workflow-card">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Home;