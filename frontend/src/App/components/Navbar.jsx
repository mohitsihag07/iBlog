import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/Navbar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {

  // ✅ Initialize login state BEFORE UI renders
  const [loggedIn, setLoggedIn] = useState(() => {
    return !!localStorage.getItem("token");
  });

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoggedIn(!!token);
  }, [location]); // runs on index change

  // 🔥 Logout + Redirect
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm sticky-top">
      <div className="container">

        <Link className="navbar-brand fw-bold text-warning" to="/">
          iBlog
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">

          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>

            <li className="nav-item"><Link className="nav-link" to="/allcategories">Category</Link></li>

            <li className="nav-item"><Link className="nav-link" to="/contact">Contact Us</Link></li>

            <li className="nav-item"><Link className="nav-link" to="/privacy">Privacy Policy</Link></li>

          </ul>

          {/* 🔥 Dynamic Buttons */}
          {!loggedIn ? (
            <Link to="/login" className="btn btn-warning text-white px-3 py-1 ms-2">
              Login
            </Link>
          ) : (
            <>
              <Link to="/profile" className="btn btn-warning text-white px-3 py-1 ms-2">
                Profile
              </Link>

              <button onClick={logout} className="btn btn-danger ms-2 py-1 px-3">
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
