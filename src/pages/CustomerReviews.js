import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const CustomerReviews = () => {

  const [reviews, setReviews] = useState([
    {
      name: "Rahul",
      rating: 5,
      comment: "Amazing pizza and super fast delivery!"
    },
    {
      name: "Priya",
      rating: 4,
      comment: "Burger was tasty and fresh. Loved it!"
    }
  ]);

  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newReview = {
      name,
      rating,
      comment
    };

    setReviews([...reviews, newReview]);

    setName("");
    setRating("");
    setComment("");
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Customer Reviews</h2>

      {/* Review Form */}
      <form onSubmit={handleSubmit} className="mb-5">
        <div className="row g-3">

          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="col-md-2">
            <select
              className="form-control"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            >
              <option value="">Rating</option>
              <option value="5">⭐ 5</option>
              <option value="4">⭐ 4</option>
              <option value="3">⭐ 3</option>
              <option value="2">⭐ 2</option>
              <option value="1">⭐ 1</option>
            </select>
          </div>

          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            />
          </div>

          <div className="col-md-2">
            <button className="btn btn-danger w-100">
              Submit
            </button>
          </div>

        </div>
      </form>

      {/* Review Cards */}
      <div className="row">
        {reviews.map((review, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{review.name}</h5>
                <p className="text-warning">{"⭐".repeat(review.rating)}</p>
                <p className="card-text">{review.comment}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default CustomerReviews;