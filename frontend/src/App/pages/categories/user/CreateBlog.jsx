import React, { useState, useEffect } from "react";
import "./css/CreateBlog.css";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateBlog = () => {
  const [title, setTitle] = useState("");
  const [category_id, setCategoryId] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // 🔐 PROTECT PAGE
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!thumbnail) return alert("Thumbnail is required");

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("title", title);
      formData.append("category_id", category_id);
      formData.append("content", content);
      formData.append("thumbnail", thumbnail);

      const res = await axios.post(
        "http://localhost:1122/app/createblog",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Blog Published Successfully!");
      navigate("/profile");

    } catch (err) {
      console.log(err);
      setError("Failed to publish blog");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container py-5 create-blog-container">
        <h2 className="text-center fw-bold mb-4">Create New Blog</h2>

        <div className="card shadow-sm p-4">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Blog Title</label>
              <input
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-control"
                value={category_id}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">Select a category</option>
                <option value="1">Travel</option>
                <option value="2">Lifestyle</option>
                <option value="3">Food</option>
                <option value="4">Education</option>
                <option value="5">Fitness</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Blog Thumbnail</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) => setThumbnail(e.target.files[0])}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Blog Content</label>
              <textarea
                className="form-control"
                rows="7"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              ></textarea>
            </div>

            <button className="btn btn-warning text-white w-100 py-2">
              Publish Blog
            </button>

            {error && <p className="text-danger mt-3">{error}</p>}
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CreateBlog;
