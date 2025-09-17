import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/auth.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [sending, setSending] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);

    // Simulate server request
    setTimeout(() => {
      setSending(false);
      login({ email: form.email }); // Save user
      navigate("/dashboard"); // Redirect to dashboard
    }, 1500);
  };

  return (
    <div className="auth-page animated-gradient">
      <div className="auth-card card-hover-effect">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className={`auth-btn gradient-tech-main ${sending ? "sending" : ""}`}
            disabled={sending}
          >
            {sending ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="auth-link">
          Don’t have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
}
