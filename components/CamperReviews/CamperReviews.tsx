"use client";

import type { Review } from "@/types/camper";

import css from "./CamperReviews.module.css";

interface CamperReviewsProps {
  reviews: Review[];
}

export default function CamperReviews({ reviews }: CamperReviewsProps) {
  if (!reviews.length) {
    return (
      <section className={css.reviews}>
        <p className={css.empty}>No reviews yet.</p>
      </section>
    );
  }

  return (
    <section className={css.reviews}>
      <div className={css.list}>
        {reviews.map((review) => (
          <article key={review.id} className={css.review}>
            <div className={css.header}>
              <div className={css.avatar}>
                {review.reviewer_name.charAt(0).toUpperCase()}
              </div>

              <div className={css.info}>
                <p className={css.name}>{review.reviewer_name}</p>

                <div
                  className={css.rating}
                  aria-label={`Rating: ${review.reviewer_rating} out of 5`}
                >
                  {Array.from({
                    length: 5,
                  }).map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < review.reviewer_rating
                          ? css.starActive
                          : css.star
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className={css.comment}>{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
