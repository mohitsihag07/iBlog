import React from "react";
import "./css/AboutSection.css";

const AboutSection = () => {
  return (
    <section className="about-section container my-5 py-4">
      <div className="row align-items-center">

        {/* Image */}
        <div className="col-md-5 text-center mb-4 mb-md-0">
          <img
            src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg"
            alt="About"
            className="about-img"
          />
        </div>

        {/* Content */}
        <div className="col-md-7">
          <h2 className="about-title">About <span>iBlog</span></h2>
          <p className="about-text">
            iBlog is your destination to explore trending stories, tech guides,
            travel experiences, lifestyle tips and much more. Our mission is to
            provide high-quality, engaging, and reader-friendly content for
            everyone.
          </p>
          <p className="about-text">
            Whether you're here to learn, explore, or get inspired — iBlog has
            something valuable for you. Join our community and start discovering!
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
