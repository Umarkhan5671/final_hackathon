import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api.js";
import { saveAuth } from "../utils/auth.js";
import "../styles/Login.css";

export default function UserSignup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      // Fixed: send exact field names backend expects
      const res = await API.post("/auth/register", {
  name: form.username, // ✅ backend expects name
  email: form.email,
  password: form.password,
});

      saveAuth({ token: res.data.token, role: "user", username: form.username });

    } catch (err) {
      console.log(err.response?.data); // Debug backend response
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Create Account</h2>
        <p className="login-subtitle">Sign up to get started</p>
        <form onSubmit={submit} className="login-form">
          <input
            className="login-input"
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />
          <input
            className="login-input"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            className="login-input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button className="login-btn" type="submit">Signup</button>
        </form>
        <p className="login-footer">
          Already have an account? <Link className="signup-link" to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}
