import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Pages.css";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setMessage("Please fill in all the fields.");
      return;
    }

    setMessage("Account created successfully!");
    navigate("/menu");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create account</h2>
        {/* <p>Join BrandPage to save favorites and check out faster.</p> */}
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Full name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
          />

          <button type="submit" className="btn-primary">Sign Up</button>
          {message && <p className="auth-message">{message}</p>}
        </form>
        <div className="auth-switch">
          <span>Already have an account?</span>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
