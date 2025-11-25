import React from "react";
import "./css/AllCategories.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CategoriesBar from "./others/CategoriesBar";
import Blogcard from "./others/Blogcard";

const AllCategories = () => {
  return (
    <div>
      <Navbar />

      <div className="container py-4">
        <CategoriesBar />

        <h2 className="text-center category-heading mb-4">Latest Blogs</h2>

        {/* ENABLE PAGINATION */}
        <Blogcard pagination={true} />
      </div>

      <Footer />
    </div>
  );
};

export default AllCategories;
