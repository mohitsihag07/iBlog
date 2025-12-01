import React, { useState } from "react";
import "./Auth.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:1122/app/signup", {
        fname,
        lname,
        dob,
        email,
        phone,
        password,
      });
      alert("Registered successfully!");


      // Expecting backend to return:
      // { success: true, token: "...", user: {...} }

      if (res.data.token) {

        // Save token
        localStorage.setItem("token", res.data.token);

        // Save entire user object
        localStorage.setItem("user", JSON.stringify(res.data));

        navigate("/profile");
      }

    } catch (err) {
      if (err.response) setError(err.response.data);
      else setError("Something went wrong");
    }
  };

  return (
    <div className="login-page1">
      <div className="card shadow login-card p-4">
        <h4 className="text-center mb-3 text-warning fw-semibold">Register</h4>

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="First Name"
              value={fname}
              onChange={(e) => setFname(e.target.value)}
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Last Name"
              value={lname}
              onChange={(e) => setLname(e.target.value)}
              required
            />

            <input
              type="date"
              className="form-control mb-3"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter your phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>
          <br />


          <button type="submit" className="btn btn-warning w-100 fw-semibold">
            Register
          </button>
          <br /><br />
          <p className="text-center"> Already have an account? <Link to="/login">Login</Link></p>
          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        </form>

      </div>
    </div>
  );
}

export default Register;


