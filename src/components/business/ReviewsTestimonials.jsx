
import { useState } from "react";

function ReviewsTestimonials({ data, onChange }) {
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState("5");
  const [reviewText, setReviewText] = useState("");

  const addReview = () => {
    if (!customerName.trim() || !reviewText.trim()) {
      alert("Please enter customer name and review.");
      return;
    }

    const newReview = {
      id: Date.now(),
      customerName,
      rating: Number(rating),
      reviewText
    };

    onChange("reviews", [...data.reviews, newReview]);

    setCustomerName("");
    setRating("5");
    setReviewText("");
  };

  const removeReview = (id) => {
    onChange(
      "reviews",
      data.reviews.filter((review) => review.id !== id)
    );
  };

  return (
    <div className="reviews-section">

      <h4 className="mb-3">Customer Reviews</h4>

      <p className="text-muted">
        Add genuine feedback received from your customers.
      </p>

      <div className="mb-3">
        <label className="form-label">Customer Name</label>

        <input
          type="text"
          className="form-control"
          placeholder="Enter customer name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Rating</label>

        <select
          className="form-select"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">★★★★★ - Excellent</option>
          <option value="4">★★★★ - Very Good</option>
          <option value="3">★★★ - Good</option>
          <option value="2">★★ - Fair</option>
          <option value="1">★ - Poor</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Customer Review</label>

        <textarea
          className="form-control"
          rows="4"
          placeholder="Write the customer's feedback"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="btn btn-primary mb-4"
        onClick={addReview}
      >
        + Add Review
      </button>

      <hr />

      <h5 className="mb-3">Added Reviews</h5>

      {data.reviews.length === 0 ? (
        <p className="text-muted">
          No reviews added yet.
        </p>
      ) : (
        data.reviews.map((review) => (
          <div className="card p-3 mb-3" key={review.id}>

            <h6>{review.customerName}</h6>

            <p className="text-warning mb-2">
              {"★".repeat(review.rating)}
            </p>

            <p>{review.reviewText}</p>

            <button
              type="button"
              className="btn btn-danger btn-sm align-self-start"
              onClick={() => removeReview(review.id)}
            >
              Remove Review
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default ReviewsTestimonials;
