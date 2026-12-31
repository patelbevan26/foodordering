
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo Admin Login
    if (
      email === "admin@gmail.com" &&
      password === "Admin@123"
    ) {
      // Save admin login status
      localStorage.setItem("adminLoggedIn", "true");
      localStorage.setItem("adminEmail", email);

      setError("");

      // Navigate to dashboard
      navigate("/admin/dashboard");
    } else {
      setError("Invalid Admin Email or Password");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-box">

        <div className="admin-logo">🍔</div>

        <h1>Admin Login</h1>
        <p>Welcome to Food Admin Panel</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="admin-error">{error}</p>
          )}

          <button type="submit">
            Admin Login
          </button>

        </form>

        <p className="admin-footer">
          Authorized Admin Access Only
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;
