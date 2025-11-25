import React from "react";
import '../categories/css/AllCategories.css'

import Blogcard from "../categories/others/Blogcard";

const LatestPosts = () => {
  return (
    <div>

      <div className="container py-4">

        <h2 className="text-center category-heading mb-4">Latest Blogs</h2>

        {/* ENABLE PAGINATION */}
        <Blogcard pagination={true} />
      </div>

    </div>
  );
};

export default LatestPosts;
