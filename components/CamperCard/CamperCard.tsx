import { Camper } from "@/types/camper";
import Image from "next/image";
import css from "./CamperCard.module.css";
import Link from "next/link";
import { FaCog, FaGasPump, FaStar, FaTruck } from "react-icons/fa";
import { GrMapLocation } from "react-icons/gr";

interface CamperCardProps {
  camper: Camper;
}

export default function CamperCard({ camper }: CamperCardProps) {
  return (
    <article className={css.card}>
      <Image
        className={css.image}
        src={camper.coverImage}
        alt={camper.name}
        width={219}
        height={240}
      />

      <div className={css.content}>
        <div className={css.info}>
          <div className={css.header}>
            <h2 className={css.name}>{camper.name}</h2>
            <p className={css.price}>€{camper.price.toFixed(0)}</p>
          </div>

          <div className={css.meta}>
            <span className={css.rating}>
              <FaStar className={css.ratingIcon} aria-hidden="true" />
              {camper.rating} ({camper.totalReviews} Reviews)
            </span>

            <span className={css.location}>
              <GrMapLocation className={css.locationIcon} aria-hidden="true" />
              {camper.location}
            </span>
          </div>

          <p className={css.description}>{camper.description}</p>
          <div className={css.badges}>
            <span>
              <FaGasPump className={css.icon} />
              {camper.engine}
            </span>

            <span>
              <FaCog className={css.icon} aria-hidden="true" />
              {camper.transmission}
            </span>

            <span>
              <FaTruck className={css.icon} aria-hidden="true" />
              {camper.form}
            </span>
          </div>
        </div>
        <Link
          href={`/catalog/${camper.id}`}
          target="_blank"
          className={css.button}
          rel="noopener noreferrer"
        >
          Show more
        </Link>
      </div>
    </article>
  );
}
