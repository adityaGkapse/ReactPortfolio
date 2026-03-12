import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useNavigate, Link } from "react-router-dom";
import "../Style/Landing.css";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", form);
    // Add your login logic here (e.g., API call)
    navigate("/"); // Redirect to homepage
  };

  const handleGoogleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    console.log("Google login success:", decoded);
    localStorage.setItem("user", JSON.stringify(decoded));
    navigate("/"); // Redirect to homepage
  };

  return (
    <div className="signup-container">
      <h2>Log In</h2>
      <p>Welcome back! Log in to your account</p>

      <form onSubmit={handleSubmit} className="signup-form">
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
          Log In
        </button>
      </form>

      <p className="login-link">
        Don’t have an account? <Link to="/signup">Sign Up</Link>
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
        By logging in, you agree to our<br />
        Terms of Use and Privacy Policy.
      </p>
    </div>
  );
};

export default Login;
