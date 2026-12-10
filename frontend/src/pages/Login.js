import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sprout, Mail, Lock } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("moron.me@us");
  const [password, setPassword] = useState("password");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8080/api/user/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        // Receive JWT token
        const token = data.token;

        // Store token in localStorage
        localStorage.setItem("token", token);

        alert(data.message);

        navigate("/dashboard");

      } else {
        alert("Login failed: " + (data.message || "Invalid credentials"));
      }

    } catch (error) {
      console.error("Login error:", error);
      alert("Unable to connect to the server");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-image">
        <div>
          <Sprout size={45} />
          <h1>Growing a Better Tomorrow.</h1>
          <p>Technology and agriculture working together.</p>
        </div>
      </div>

      <div className="auth-form-container">
        <Link to="/" className="brand">
          <Sprout size={28} />
          AIMS
        </Link>

        <div className="auth-form">
          <span className="form-tag">WELCOME BACK</span>
          <h2>Login to your account</h2>
          <p>Continue your smart farming journey.</p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary auth-btn">
              Login
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;