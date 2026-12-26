import { useState } from "react";
import { PiQuotesFill, PiStarFill } from "react-icons/pi";

import Section from "./Section";
import ShowAll from "./ShowAll";
import { useSite } from "./siteContext";

const FIRST = 6;
const LONG = 360;

function Stars({ rating }) {
  return (
    <div
      className="site-stars"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <PiStarFill key={star} className={star > rating ? "is-empty" : ""} />
      ))}
    </div>
  );
}

function Review({ review }) {
  const [short, setShort] = useState(review.comment.length > LONG);

  return (
    <figure className={`review${short ? " is-short" : ""}`}>
      <PiQuotesFill className="review-mark" aria-hidden="true" />
      {review.rating > 0 && <Stars rating={review.rating} />}
      <blockquote>{review.comment}</blockquote>
      {short && (
        <button
          type="button"
          className="review-more"
          onClick={() => setShort(false)}
        >
          Read full review
        </button>
      )}
      <figcaption>
        <span aria-hidden="true">{review.name.trim()[0]}</span>
        {review.name}
      </figcaption>
    </figure>
  );
}

// showAverage (Premium): the average of the ratings the client entered
function Reviews({ showAverage = false }) {
  const { site, theme } = useSite();
  const [showAll, setShowAll] = useState(false);

  if (!site.reviews.length) return null;

  const reviews = showAll ? site.reviews : site.reviews.slice(0, FIRST);
  const { rating } = site;

  return (
    <Section
      id="reviews"
      title={theme.reviewsTitle}
      aside={showAverage && rating && (
        <div className="site-rating">
          <strong>{rating.average}</strong>
          <div>
            <Stars rating={Math.round(rating.average)} />
            <span>Average of {rating.count} reviews</span>
          </div>
        </div>
      )}
    >
      <div className="site-reviews" data-count={reviews.length}>
        {reviews.map((review, index) => (
          <Review key={index} review={review} />
        ))}
      </div>

      {reviews.length < site.reviews.length && (
        <ShowAll onClick={() => setShowAll(true)}>
          Show all {site.reviews.length} reviews
        </ShowAll>
      )}
    </Section>
  );
}

export default Reviews;
