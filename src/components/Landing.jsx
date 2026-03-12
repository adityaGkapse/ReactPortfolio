// Landing.jsx
import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useNavigate, Link } from "react-router-dom"; // ✅ Important!
import "../Style/Landing.css";

export function Landing() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    navigate("/"); // Redirect to homepage after signup
  };

  const handleGoogleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    console.log("Google user:", decoded);
    localStorage.setItem("user", JSON.stringify(decoded));
    navigate("/"); // Redirect to homepage
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <p>Let's get started with your 30 days free trial</p>

      <form onSubmit={handleSubmit} className="signup-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit" className="signup-button">
          Sign Up
        </button>
      </form>

      {/* ✅ Correct navigation */}
      <p className="login-link">
        Already have an account? <Link to="/Login">Log In</Link>
      </p>

      <div className="divider">
        <span>or</span>
      </div>

      <div className="GoogleLogin">
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => alert("Google Login Failed")}
        />
      </div>

      <p className="terms-text">
        By signing up to create an account I accept<br />
        Company's Terms of Use and Privacy Policy.
      </p>
    </div>
  );
}
