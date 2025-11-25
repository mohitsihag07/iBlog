import React from "react";
import "./css/AllCata.css";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import CategoriesBar from "./others/CategoriesBar";
import Blogcard from "./others/Blogcard";

const Travel = () => {
    return (
        <div>
            <Navbar />
            <div className="container py-5">

                <CategoriesBar />

                <h2 className="text-center mb-4 tech-title">Travel Blogs</h2>

                {/* PASS CATEGORY ID = 1 */}
                <Blogcard pagination={true} category_id={1} />

            </div>
            <Footer />
        </div>
    );
};

export default Travel;
