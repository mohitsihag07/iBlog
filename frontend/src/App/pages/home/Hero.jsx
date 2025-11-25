import React from "react";
import "./css/Hero.css";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <section className="hero-section d-flex align-items-center">
      <div className="container text-center">

        <h1 className="hero-title">
          Welcome to <span>iBlog</span>
        </h1>

        <p className="hero-subtitle">
          Explore trending blogs, read amazing stories, and discover new ideas every day.
        </p>

        <Link to='/allCategories' className="btn btn-warning hero-btn">
          Explore Blogs
        </Link> <br /> <br />

         <Link to='/createblog' className="btn mt-3` btn-warning hero-btn">
          Create Blogs
        </Link>
      </div>
    </section>
  );
};

export default Hero;
