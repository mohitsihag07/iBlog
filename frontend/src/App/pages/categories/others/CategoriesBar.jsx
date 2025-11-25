import React from 'react'
import { Link } from 'react-router-dom'
function CategoriesBar() {
  return (
      <div className="category-links mb-4 d-flex flex-wrap gap-3 justify-content-center">

                    <Link to="/travel" className="cat-btn btn btn-outline-warning">
                        Travel
                    </Link>

                    <Link to="/lifestyle" className="cat-btn btn btn-outline-warning">
                        Lifestyle
                    </Link>

                    <Link to="/food" className="cat-btn btn btn-outline-warning">
                        Food
                    </Link>

                    <Link to="/education" className="cat-btn btn btn-outline-warning">
                        Education
                    </Link>

                    <Link to="/fitness" className="cat-btn btn btn-outline-warning">
                        Fitness
                    </Link>

                </div>
  )
}

export default CategoriesBar
