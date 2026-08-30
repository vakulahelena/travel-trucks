import Image from "next/image";
import css from "./EmptyState.module.css";
import Link from "next/link";
import { IoClose } from "react-icons/io5";
type EmptyStateProps = {
  onClearFilters: () => void;
};

export default function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <section className={css.container}>
      <Image
        className={css.image}
        src="/images/no-campers-found.webp"
        alt=""
        width={488}
        height={463}
      />
      <h2 className={css.title}>No campers found</h2>
      <p className={css.text}>
        We couldn&apos;t find any campers that match your filters. <br />
        Try adjusting your search or clearing some filters.
      </p>
      <div className={css.actions}>
        <button type="button" className={css.clearBtn} onClick={onClearFilters}>
          <IoClose className={css.btnIcon} aria-hidden="true" />
          Clear filters
        </button>
        <Link href="/catalog" className={css.viewBtn}>
          View all campers
        </Link>
      </div>
    </section>
  );
}
