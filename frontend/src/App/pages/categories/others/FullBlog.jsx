import React, { useEffect, useState } from "react";
import "../css/FullBlog.css";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { useLocation, useParams } from "react-router-dom";
import axios from "axios";
import RelatedBlogs from "./RelatedBlogs";

const FullBlog = () => {
  const location = useLocation();
  const params = useParams();

  const [blog, setBlog] = useState(location.state?.blog || null);

  // Fetch blog by ID if page refreshed
  useEffect(() => {
    fetchBlogById();
  }, [params.id]);


  const fetchBlogById = async () => {
    try {
      const res = await axios.get(
        `http://localhost:1122/app/blog/${params.id}`
      );
      setBlog(res.data.blog);
    } catch (err) {
      console.log("Error loading blog:", err);
    }
  };

  if (!blog) return <h2 className="text-center mt-5">Loading Blog...</h2>;

  return (
    <div>
      <Navbar />

      <div className="container py-5 blog-container">
        <h1 className="blog-title">{blog.title}</h1>

        <div className="blog-meta mb-4">
          <span className="post-category">{blog.category?.name}</span>
          <span className="text-muted ms-3">
            Published: {blog.createdAt?.slice(0, 10)}
          </span>
        </div>

        <img
          src={`http://localhost:1122/${blog.thumbnail.replace(/\\/g, "/")}`}
          alt="Blog"
          className="blog-img mb-4"
        />

        <blockquote
          className="blog-text"
          dangerouslySetInnerHTML={{
            __html: blog.content.replace(/\n/g, "<br>")
          }}
        ></blockquote>

      </div>

      <RelatedBlogs blog_id={blog.id} />

      <Footer />
    </div>
  );
};

export default FullBlog;
