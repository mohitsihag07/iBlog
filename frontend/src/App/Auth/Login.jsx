import React, { useState } from 'react';
import './Auth.css';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:1122/app/login", {
        email,
        password,
      });
      setMessage("✅ Login successful!");


      // --------- HERE IS THE FIX ----------
      const userData = res.data.user || res.data; // backend might return user: {}, OR flat object
      // ------------------------------------

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(userData));

        navigate("/profile");
      }
    } catch (err) {
      console.error("Login Error:", error);
      setMessage(error.response?.data?.message || "❌ Something went wrong");
    }
  };

  return (
    <div className="login-page1">
      <div className="card shadow login-card p-4">
        <h4 className="text-center mb-3 text-warning fw-semibold">Login</h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
              required
            />
          </div>
          <br />

          <button type="submit" className="btn login btn-warning w-100 fw-semibold">
            Login
          </button> <br /><br />
          <p className='text-center'>Don’t have an account? <Link to="/register">Register</Link></p>

        </form>

      </div>
    </div>
  );
}

export default Login;


