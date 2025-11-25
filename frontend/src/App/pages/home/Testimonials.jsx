import React from "react";
import "./css/Testimonials.css";

const Testimonials = () => {
  const reviews = [
    {
      name: "Amit Sharma",
      text: "iBlog has become my daily source of knowledge. The blogs are so detailed and easy to read!",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Priya Mehta",
      text: "Amazing content quality! I love the travel and lifestyle categories the most.",
      img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Rohit Verma",
      text: "Clean design, great UI, and high-quality articles. iBlog is my favorite blog platform.",
      img: "https://randomuser.me/api/portraits/men/12.jpg"
    }
  ];

  return (
    <section className="testimonials-section container my-5 py-4">
      <h2 className="section-title text-center mb-4">What Readers Say</h2>

      <div className="row g-4">
        {reviews.map((review, i) => (
          <div className="col-md-4" key={i}>
            <div className="review-card text-center">
              <img src={review.img} className="review-img" alt={review.name} />

              <p className="review-text">"{review.text}"</p>
              <h5 className="review-name">{review.name}</h5>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Testimonials;
