import React from "react";
import "../css/FullBlog.css"
import { useLocation } from "react-router-dom";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

const UserFullBlog = () => {
  const location = useLocation();
  const blog = location.state?.blog;

  if (!blog) {
    return <h2 className="text-center mt-5">Blog not found</h2>;
  }

  return (
    <div>
      <Navbar />

      <div className="container py-5 blog-container">
        <h1 className="blog-title">{blog.title}</h1>

        <div className="blog-meta mb-4">
          <span className="post-category">
            {blog.category?.name || "Unknown Category"}
          </span>
          <span className="text-muted ms-3">Published: {blog.createdAt.slice(0, 10)}</span>
        </div>

        <img
          src={`http://localhost:1122/${blog.thumbnail.replace(/\\/g, "/")}`}
          alt="Blog"
          className="blog-img mb-4"
          style={{ width: "100%", borderRadius: "10px" }}
        />

        <blockquote
          className="blog-text"
          dangerouslySetInnerHTML={{
            __html: blog.content.replace(/\n/g, "<br>")
          }}
        ></blockquote>
      </div>


      <Footer />
    </div>
  );
};

export default UserFullBlog;
