
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sprout } from "lucide-react";  

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    middle_name:"",
    last_name: "",
    email: "",
    phone: "",
    location: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:8080/api/user/addUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || "Registration failed. Please try again."
        );
      }

      navigate("/dashboard");

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-box">

        <Link to="/" className="brand">
          <Sprout size={28} />
          AIMS
        </Link>

        <div className="auth-form">
          <span className="form-tag">JOIN AIMS</span>
          <h2>Create Your Account</h2>
          <p>Let's get your farming journey started.</p>

          <form onSubmit={handleRegister}>

            <label>First Name</label>
            <input
              className="form-input"
              type="text"
              name="first_name"
              placeholder="Enter your first name"
              value={formData.first_name}
              onChange={handleChange}
              required
            />

            <label>Middle Name</label>
            <input
              className="form-input"
              type="text"
              name="middle_name"
              placeholder="Enter your middle name"
              value={formData.middle_name}
              onChange={handleChange}
            />

            <label>Last Name</label>
            <input
              className="form-input"
              type="text"
              name="last_name"
              placeholder="Enter your last name"
              value={formData.last_name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              className="form-input"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Location</label>
            <input
              className="form-input"
              type="text"
              name="location"
              placeholder="Enter village / city"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <small className="location-info">
              Your provided location will be used to estimate
              local weather conditions and provide better,
              location-based farming recommendations to help
              you make informed decisions.
            </small>

            <label>Password</label>
            <input
              className="form-input"
              type="password"
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            {error && (
              <p style={{ color: "red" }}>{error}</p>
            )}

            <button
              className="btn-primary auth-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="auth-switch">
            Already registered?
            <Link to="/login"> Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Register;