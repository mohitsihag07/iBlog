import React, { useState } from 'react';
import './Auth.css';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
      alert("Logged in successfully!");


      // --------- HERE IS THE FIX ----------
      const userData = res.data.user || res.data; // backend might return user: {}, OR flat object
      // ------------------------------------

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(userData));

        navigate("/profile");
      }
    } catch (err) {
      if (err.response) setError(err.response.data);
      else setError("Something went wrong");
    }
  };

  return (
    <div className='login-page'>
      <form className='login' onSubmit={handleSubmit}>
        <span className='admin'>Login</span>

        <input
          type="email"
          placeholder='Enter your email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p>Don’t have an account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}

export default Login;
