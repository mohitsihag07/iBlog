import React, { useEffect, useState } from "react";
import axios from "axios";
import "./css/UserBlogs.css";
import { Link, useNavigate } from "react-router-dom";

const UserBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:1122/app/myblogs/paginated?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBlogs(res.data.blogs);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.log("Failed to load blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:1122/app/deleteblog/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog deleted successfully");
      fetchBlogs();
    } catch (error) {
      console.log("Delete failed:", error);
      alert("Failed to delete blog");
    }
  };

  return (
    <>
      <div className="row g-4">
        {blogs.length === 0 ? (
          <p className="text-center text-muted">No blogs posted yet.</p>
        ) : (
          blogs.map((blog) => (
            <div className="col-md-4" key={blog.id}>
              <div className="post-card">
                <img
                  src={`http://localhost:1122/${blog.thumbnail.replace(/\\/g, "/")}`}
                  className="post-img"
                  alt={blog.title}
                />

                <div className="post-content">
                  <span className="post-category">
                    {blog.category?.name || "Unknown Category"}
                  </span>

                  <h3 className="post-title">{blog.title}</h3>

                  <blockquote className="post-excerpt">
                    {blog.content.slice(0, 100)}...
                  </blockquote>

                  <div className="post-footer">
                    <span className="post-date">
                      {blog.createdAt?.slice(0, 10)}
                    </span>

                    <Link
                      to={`/userfullblog/${blog.id}`}
                      state={{ blog }}
                      className="read-more"
                    >
                      See Full Blog →
                    </Link>
                  </div>

                  <div className="d-flex justify-content-between mt-3">
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() =>
                        navigate(`/editblog/${blog.id}`, { state: { blog } })
                      }
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(blog.id)}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination Buttons */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4 gap-3">
          <button
            className="btn btn-warning"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            ← Previous
          </button>

          <button
            className="btn btn-warning"
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
          >
            Next →
          </button>
        </div>
      )}
    </>
  );
};

export default UserBlogs;
