import React from "react";
import { Link } from "react-router-dom";

const CategoriesSection = () => {
  const categories = [

    {
      name: "Travel",
      img: "https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg",
      link: "/travel",
    },
    {
      name: "Lifestyle",
      img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
      link: "/lifestyle",
    },
    {
      name: "Food",
      img: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
      link: "/food",
    },
    {
      name: "Education",
      img: "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg",
      link: "/education",
    },
    {
      name: "Fitness",
      img: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg",
      link: "/fitness",
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Explore Categories</h2>

      <div className="row g-4">
        {categories.map((cat, index) => (
          <div className="col-6  col-md-4 col-lg-2" key={index}>
            <Link to={cat.link} className="text-decoration-none">
              <div className="card border-0 shadow-sm">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="card-img-top"
                  style={{ height: "140px", objectFit: "cover" }}
                />

                <div className="card-body text-center p-2">
                  <h6 className="fw-semibold text-dark">{cat.name}</h6>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesSection;
