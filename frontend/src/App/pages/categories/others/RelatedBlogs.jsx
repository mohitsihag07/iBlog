import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../css/LatestPosts.css";

const RelatedBlogs = ({ blog_id }) => {
  const [related, setRelated] = useState([]);

  // Pagination states
  const [page, setPage] = useState(1);
  const blogsPerPage = 4;

  // Load related blogs
  useEffect(() => {
    const loadRelated = async () => {
      try {
        const res = await axios.get(
          `http://localhost:1122/app/relatedblogs/${blog_id}`
        );
        setRelated(res.data.relatedBlogs);
        setPage(1); // reset to page 1 on blog change
      } catch (err) {
        console.log("Error loading related blogs:", err);
      }
    };

    loadRelated();
  }, [blog_id]);

  if (related.length === 0) return null;

  // Pagination logic
  const totalPages = Math.ceil(related.length / blogsPerPage);
  const startIndex = (page - 1) * blogsPerPage;
  const currentBlogs = related.slice(startIndex, startIndex + blogsPerPage);

  return (
    <div className="container py-5">
      <h3 className="mb-4 fw-bold">Related Posts</h3>

      <div className="row g-4">
        {currentBlogs.map((blog) => (
          <div className="col-md-3" key={blog.id}>
            <div className="post-card">
              <img
                src={`http://localhost:1122/${blog.thumbnail.replace(/\\/g, "/")}`}
                className="post-img"
                alt={blog.title}
              />

              <div className="post-content">
                <span className="post-category">{blog.category?.name}</span>

                <h4 className="post-title">{blog.title}</h4>

                <Link
                  to={`/fullblog/${blog.id}`}
                  state={{ blog }}
                  className="read-more"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4 gap-3">
          <button
            className="btn btn-warning"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            ← Previous
          </button>

          <button
            className="btn btn-warning"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default RelatedBlogs;
