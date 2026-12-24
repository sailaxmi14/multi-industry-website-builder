import { useState } from "react";
import { toast } from "react-toastify";

const MAX_REVIEWS = 50;

function ReviewsTestimonials({ data, onChange }) {
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState("5");
  const [reviewText, setReviewText] = useState("");

  const reviews = data.reviews || [];

  // Add customer review
  const addReview = () => {
    if (!customerName.trim()) {
      toast.error("Please enter the customer name.");
      return;
    }

    if (!reviewText.trim()) {
      toast.error("Please enter the customer review.");
      return;
    }

    const numericRating = Number(rating);

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      toast.error("Please select a rating between 1 and 5.");
      return;
    }

    if (reviews.length >= MAX_REVIEWS) {
      toast.error("Maximum 50 reviews are allowed.");
      return;
    }

    const newReview = {
      id: crypto.randomUUID(),
      customerName: customerName.trim(),
      rating: numericRating,
      reviewText: reviewText.trim(),
      comment: reviewText.trim()
    };

    onChange("reviews", [...reviews, newReview]);

    // Reset input fields
    setCustomerName("");
    setRating("5");
    setReviewText("");
  };

  // Remove customer review
  const removeReview = (id) => {
    const updatedReviews = reviews.filter(
      (review) => review.id !== id
    );

    onChange("reviews", updatedReviews);
  };

  return (
    <div className="reviews-section">

      <h4 className="mb-3">
        Customer Reviews
      </h4>

      <p className="text-muted">
        Add genuine feedback received from your customers.
      </p>

      {/* Customer Name */}
      <div className="mb-3">

        <label
          htmlFor="customerName"
          className="form-label"
        >
          Customer Name
        </label>

        <input
          id="customerName"
          type="text"
          className="form-control"
          placeholder="Enter customer name"
          value={customerName}
          maxLength={100}
          onChange={(e) =>
            setCustomerName(e.target.value)
          }
        />

      </div>

      {/* Customer Rating */}
      <div className="mb-3">

        <label
          htmlFor="customerRating"
          className="form-label"
        >
          Rating
        </label>

        <select
          id="customerRating"
          className="form-select"
          value={rating}
          onChange={(e) =>
            setRating(e.target.value)
          }
        >
          <option value="5">
            ★★★★★ - Excellent
          </option>

          <option value="4">
            ★★★★ - Very Good
          </option>

          <option value="3">
            ★★★ - Good
          </option>

          <option value="2">
            ★★ - Fair
          </option>

          <option value="1">
            ★ - Poor
          </option>
        </select>

      </div>

      {/* Customer Review */}
      <div className="mb-3">

        <label
          htmlFor="reviewText"
          className="form-label"
        >
          Customer Review
        </label>

        <textarea
          id="reviewText"
          className="form-control"
          rows="4"
          placeholder="Write the customer's feedback"
          value={reviewText}
          maxLength={1000}
          onChange={(e) =>
            setReviewText(e.target.value)
          }
        />

        <small className="text-muted">
          {reviewText.length} / 1000 characters
        </small>

      </div>

      {/* Add Review Button */}
      <button
        type="button"
        className="btn btn-primary mb-4"
        onClick={addReview}
        disabled={reviews.length >= MAX_REVIEWS}
      >
        + Add Review
      </button>

      <hr />

      {/* Added Reviews */}
      <h5 className="mb-3">
        Added Reviews ({reviews.length} / 50)
      </h5>

      {reviews.length === 0 ? (
        <p className="text-muted">
          No reviews added yet.
        </p>
      ) : (
        reviews.map((review) => (
          <div
            className="card p-3 mb-3"
            key={review.id}
          >

            <h6 className="fw-bold">
              {review.customerName || review.name}
            </h6>

            {Number.isInteger(review.rating) &&
              review.rating >= 1 &&
              review.rating <= 5 && (
                <p
                  className="text-warning mb-2"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {"★".repeat(review.rating)}
                </p>
              )}

            <p>
              {review.reviewText || review.comment}
            </p>

            <button
              type="button"
              className="btn btn-danger btn-sm align-self-start"
              onClick={() =>
                removeReview(review.id)
              }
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