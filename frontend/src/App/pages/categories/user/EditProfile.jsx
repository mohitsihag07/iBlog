import React, { useEffect, useState } from "react";
import "./css/EditProfile.css";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const EditProfile = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const savedUser = JSON.parse(localStorage.getItem("user"));

  const [user, setUser] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
    dob: "",
    bio: "",
  });

  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  // -------------------------------
  // 1️⃣ Redirect if not logged in
  // -------------------------------
  useEffect(() => {
    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    // Load user data into form
    setUser({
      fname: savedUser.fname || "",
      lname: savedUser.lname || "",
      email: savedUser.email || "",
      phone: savedUser.phone || "",
      dob: savedUser.dob || "",
      bio: savedUser.bio || "",
    });

    setLoading(false);
  }, []);

  // Prevent UI from flashing empty form
  if (loading) return <p className="text-center mt-5">Loading...</p>;

  // -------------------------------
  // 2️⃣ Handle input changes
  // -------------------------------
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // -------------------------------
  // 3️⃣ Submit updated user data to backend
  // -------------------------------
  const handleSave = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const res = await axios.post(
        "http://localhost:1122/app/updateuser",
        user,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Save updated user to local storage
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setMsg("Profile Updated Successfully!");

      setTimeout(() => navigate("/profile"), 1000);

    } catch (error) {
      console.log(error);
      setMsg("Update failed!");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="container py-5 edit-profile-container">

        <h2 className="text-center fw-bold mb-4">Edit Profile</h2>

        <div className="card shadow-sm p-4">

          {/* Profile Image */}
          <div className="text-center mb-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              className="edit-profile-img"
              alt="Profile"
            /> <br />
            {/* <button className="btn btn-outline-warning btn-sm mt-4">
              Change Photo
            </button> */}
          </div>

          {/* Form */}
          <form onSubmit={handleSave}>

            <div className="mb-3">
              <label className="form-label fw-semibold">First Name</label>
              <input
                type="text"
                className="form-control"
                name="fname"
                value={user.fname}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Last Name</label>
              <input
                type="text"
                className="form-control"
                name="lname"
                value={user.lname}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={user.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Phone</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                value={user.phone}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">D.O.B</label>
              <input
                type="date"
                className="form-control"
                name="dob"
                value={user.dob}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Bio</label>
              <textarea
                className="form-control"
                rows="4"
                name="bio"
                value={user.bio}
                onChange={handleChange}
              ></textarea>
            </div>

            <button className="btn btn-warning text-white w-100 mt-3">
              Save Changes
            </button>

            {msg && <p className="text-center mt-3 text-success">{msg}</p>}
          </form>

        </div>

      </div>

      <Footer />
    </div>
  );
};

export default EditProfile;
