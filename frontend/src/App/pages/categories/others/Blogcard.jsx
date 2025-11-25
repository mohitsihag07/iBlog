import React, { useEffect, useState } from "react";
import "../css/LatestPosts.css";
import { Link } from "react-router-dom";
import axios from "axios";

const Blogcard = ({ category_id, pagination }) => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchBlogs = async () => {
    try {
      let url = "";

      if (pagination) {
        url = `http://localhost:1122/app/blogs/paginated?page=${page}`;
        if (category_id) url += `&category_id=${category_id}`;
      } else {
        url = `http://localhost:1122/app/getblogsbycategory/${category_id}`;
      }

      const res = await axios.get(url);

      if (pagination) {
        setBlogs(res.data.blogs);
        setTotalPages(res.data.totalPages);
      } else {
        setBlogs(res.data.blogs);
      }
    } catch (error) {
      console.log("Error loading blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [page, category_id]);

  return (
    <>
      <div className="row g-4">
        {blogs.length === 0 ? (
          <p className="text-center text-muted">No blogs available.</p>
        ) : (
          blogs.map((blog) => (
            <div className="col-md-4" key={blog.id}>
              <div className="post-card">
                <img
                  src={`http://localhost:1122/${blog.thumbnail}`}
                  className="post-img"
                  alt={blog.title}
                />

                <div className="post-content">
                  <span className="post-category">
                    {blog.category?.name}
                  </span>

                  <h3 className="post-title">{blog.title}</h3>
                  <div
                    className="post-excerpt"
                    dangerouslySetInnerHTML={{ __html: blog.content.slice(0, 200) }}
                  ></div>

                  <div className="post-footer">
                    <span className="post-date">
                      {blog.createdAt?.slice(0, 10)}
                    </span>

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
            </div>
          ))
        )}
      </div>

      {pagination && totalPages > 1 && (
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

export default Blogcard;
