import React, { useEffect, useState } from "react";

import "./css/CreateBlog.css"; 
import { useNavigate, useLocation, useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const EditBlog = () => {
  const { id } = useParams();             // blog id from URL
  const location = useLocation();         // blog passed via state
  const navigate = useNavigate();

  const oldBlog = location.state?.blog;   // blog object

  const [title, setTitle] = useState("");
  const [category_id, setCategoryId] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [preview, setPreview] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  // Load blog into form
  useEffect(() => {
    if (!oldBlog) {
      alert("Blog not found!");
      navigate("/profile");
      return;
    }

    setTitle(oldBlog.title);
    setCategoryId(oldBlog.category_id);
    setContent(oldBlog.content);
    setPreview(`http://localhost:1122/${oldBlog.thumbnail}`);
  }, [oldBlog, navigate]);

  // Submit updated data
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("title", title);
      formData.append("category_id", category_id);
      formData.append("content", content);

      if (thumbnail) {
        formData.append("thumbnail", thumbnail); // only add if updated
      }

      const res = await axios.put(
        `http://localhost:1122/app/updateblog/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Blog Updated Successfully!");
      navigate("/profile");

    } catch (err) {
      console.log(err);
      setError("Failed to update blog");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="container py-5 create-blog-container">
        <h2 className="text-center fw-bold mb-4">Edit Blog</h2>

        <div className="card shadow-sm p-4">
          <form onSubmit={handleSubmit}>

            {/* Blog Title */}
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

            {/* Category */}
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

            {/* Thumbnail Preview */}
            {preview && (
              <img
                src={preview}
                alt="Preview"
                style={{ width: "100%", borderRadius: "10px", marginBottom: "10px" }}
              />
            )}

            {/* Thumbnail Upload */}
            <div className="mb-3">
              <label className="form-label">Update Thumbnail (Optional)</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) => {
                  setThumbnail(e.target.files[0]);
                  setPreview(URL.createObjectURL(e.target.files[0]));
                }}
              />
            </div>

            {/* Blog Content */}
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
              Update Blog
            </button>

            {error && <p className="text-danger mt-3">{error}</p>}
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default EditBlog;
