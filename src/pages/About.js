import React from "react";
import aboutImg from "../images/about-food.jpg"; // add your food image
import { Link } from "react-router-dom";


const About = () => {
  return (
    <div className="container py-5">

      {/* Page Title */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-danger">About Our Fast Food</h1>
        <p className="text-muted">
          Fresh, Delicious & Delivered Fast
        </p>
      </div>

      {/* About Section */}
      <div className="row align-items-center">

        {/* Image */}
        <div className="col-md-6">
          <img
            src={aboutImg}
            alt="Fast Food"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Text */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">Welcome to Fast Food</h2>

          <p className="text-muted">
            We serve the most delicious and fresh fast food made with high
            quality ingredients. Our goal is to provide tasty food with
            fast delivery and excellent customer service.
          </p>

          <p className="text-muted">
            From crispy burgers and cheesy pizzas to hot fries and refreshing
            drinks, we bring happiness to your plate. Our chefs prepare every
            meal with love and care to ensure the best taste experience.
          </p>

          <button className="btn btn-danger px-4 mt-3">
            <Link className="text-decoration-none text-dark" to="/menu">
              <h5 className="mt-2">Explore Menu</h5>
            </Link>
          </button>
        </div>

      </div>

      {/* Features Section */}
      <div className="row text-center mt-5">

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4 className="text-danger">🍔 Fresh Food</h4>
            <p className="text-muted">
              We use fresh and high-quality ingredients to prepare our meals.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4 className="text-danger">🚚 Fast Delivery</h4>
            <p className="text-muted">
              Your favorite food delivered quickly to your doorstep.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4 className="text-danger">⭐ Best Taste</h4>
            <p className="text-muted">
              Experience the best taste with our delicious recipes.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default About;