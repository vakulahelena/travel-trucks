"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { FaStar } from "react-icons/fa";

import { GrMapLocation } from "react-icons/gr";

import { getCamperById, getCamperReviews } from "@/lib/campers";

import CamperGallery from "@/components/CamperGallery/CamperGallery";
import CamperReviews from "@/components/CamperReviews/CamperReviews";
import BookingForm from "@/components/BookingForm/BookingForm";

import css from "./CamperDetails.module.css";

const formatLabel = (value: string) =>
  value.replace("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

export default function CamperDetails() {
  const { camperId } = useParams<{
    camperId: string;
  }>();

  const {
    data: camper,
    isLoading: isCamperLoading,
    isError: isCamperError,
  } = useQuery({
    queryKey: ["camper", camperId],
    queryFn: () => getCamperById(camperId),
    enabled: Boolean(camperId),
  });

  const {
    data: reviews = [],
    isLoading: isReviewsLoading,
    isError: isReviewsError,
  } = useQuery({
    queryKey: ["reviews", camperId],
    queryFn: () => getCamperReviews(camperId),
    enabled: Boolean(camperId),
  });

  if (isCamperLoading || isReviewsLoading) {
    return (
      <section className={css.page}>
        <p className={css.message}>Loading...</p>
      </section>
    );
  }

  if (isCamperError || isReviewsError || !camper) {
    return (
      <section className={css.page}>
        <p className={css.error}>Something went wrong...</p>
      </section>
    );
  }

  const formattedLocation = camper.location
    .split(",")
    .map((part) => part.trim())
    .reverse()
    .join(", ");

  return (
    <section className={css.page}>
      <div className={css.container}>
        <div className={css.topSection}>
          <div className={css.galleryColumn}>
            <CamperGallery gallery={camper.gallery} />
          </div>

          <div className={css.infoColumn}>
            <div className={css.infoCard}>
              <h1 className={css.title}>{camper.name}</h1>

              <div className={css.meta}>
                <span className={css.rating}>
                  <FaStar className={css.ratingIcon} aria-hidden="true" />
                  {camper.rating.toFixed(1)} ({camper.totalReviews} Reviews)
                </span>

                <span className={css.location}>
                  <GrMapLocation
                    className={css.locationIcon}
                    aria-hidden="true"
                  />

                  {formattedLocation}
                </span>
              </div>

              <p className={css.price}>€{camper.price.toFixed(0)}</p>

              <p className={css.description}>{camper.description}</p>
            </div>

            <div className={css.detailsCard}>
              <h2 className={css.detailsTitle}>Vehicle details</h2>

              <div className={css.amenities}>
                <span className={css.amenity}>
                  {formatLabel(camper.transmission)}
                </span>

                <span className={css.amenity}>
                  {formatLabel(camper.engine)}
                </span>

                <span className={css.amenity}>{formatLabel(camper.form)}</span>

                {camper.amenities.map((amenity) => (
                  <span key={amenity} className={css.amenity}>
                    {formatLabel(amenity)}
                  </span>
                ))}
              </div>

              <div className={css.divider} />

              <div className={css.specifications}>
                <div className={css.specification}>
                  <span>Form</span>
                  <span>{formatLabel(camper.form)}</span>
                </div>

                <div className={css.specification}>
                  <span>Length</span>
                  <span>{camper.length}</span>
                </div>

                <div className={css.specification}>
                  <span>Width</span>
                  <span>{camper.width}</span>
                </div>

                <div className={css.specification}>
                  <span>Height</span>
                  <span>{camper.height}</span>
                </div>

                <div className={css.specification}>
                  <span>Tank</span>
                  <span>{camper.tank}</span>
                </div>

                <div className={css.specification}>
                  <span>Consumption</span>
                  <span>{camper.consumption}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={css.bottomSection}>
          <h2 className={css.reviewsTitle}>Reviews</h2>

          <div className={css.reviewBlocksContainer}>
            <CamperReviews reviews={reviews} />

            <BookingForm camperId={camper.id} />
          </div>
        </div>
      </div>
    </section>
  );
}
