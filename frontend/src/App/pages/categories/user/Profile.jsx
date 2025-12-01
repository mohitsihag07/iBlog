import React, { useEffect } from "react";
import "./css/Profile.css";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Blogcard from "../others/Blogcard";
import { Link, useNavigate } from "react-router-dom";
import UserBlogs from "./UserBlogs";

const Profile = () => {

  const navigate = useNavigate();

  // SAFE JSON PARSE
  const storedUser = localStorage.getItem("user");
  let user = null;

  try {
    user = storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;
  } catch (err) {
    user = null;
  }

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  // stop rendering until check completes
  if (storedUser === null || storedUser === "undefined") return null;


  return (
    <div>
      <Navbar />

      <div className="container py-5">

        {/* Profile Header */}
        <div className="card shadow-sm p-4 mb-4 profile-header align-items-center text-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="User"
            className="profile-img"
          />

          <h3 className="mt-3">{user?.fname} {user?.lname}</h3>
          <p className="text-muted">{user?.email}</p>

          <Link to="/editprofile" className="btn btn-warning text-white px-4 mt-2">
            Edit Profile
          </Link>
        </div>

        {/* <div className="card shadow-sm p-4 mb-4">
          <Link to="/createblog" className="btn btn-warning text-white mb-3 ">
            Post a Blog
          </Link>
          <div className="row g-3">
          </div>
        </div> */}

        {/* Profile Details */}
        <div className="card shadow-sm p-4 mb-4">
          <h4 className="section-title mb-3">Personal Information</h4>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="text-muted">Full Name</label>
              <p className="fw-semibold">{user?.fname} {user?.lname}</p>
            </div>

            <div className="col-md-6 mb-3">
              <label className="text-muted">Email Address</label>
              <p className="fw-semibold">{user?.email}</p>
            </div>

            <div className="col-md-6 mb-3">
              <label className="text-muted">Phone</label>
              <p className="fw-semibold">{user?.phone || "Not Provided"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <label className="text-muted">Bio</label>
              <p className="fw-semibold">{user?.bio || "No bio added yet"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <label className="text-muted">Password</label>
              <p className="fw-semibold">***********</p>
            </div>

            <div className="col-md-6 mb-3">
              <label className="text-muted">D.O.B</label>
              <p className="fw-semibold">{user?.dob || "Not Provided"}</p>
            </div>

            <div className="col-md-6 mb-3">
              <label className="text-muted">Joined On</label>
              <p className="fw-semibold">
                {user?.createdAt?.slice(0, 10) || "2025"}
              </p>
            </div>

          </div>
        </div>



        {/* User Blog List */}
        <div className="card shadow-sm p-4 mb-4">
          <div>
  <div className="d-flex justify-content-between align-items-center mb-3">
    <h5 className="section-title ">Your Blogs</h5>

    <Link
      to="/createblog"
      className="btn btn-warning me-4 text-white"
    >
      + Create Blog
    </Link>
  </div>

  <div className="row g-3">
    {/* blogs here */}
  </div>
</div>

          <div className="row g-3">
            <UserBlogs />
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default Profile;
