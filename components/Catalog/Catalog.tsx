"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "@/components/Loader/Loader";
import { getCampers } from "@/lib/campers";

import Filters from "@/components/Filters/Filters";
import CamperList from "@/components/CamperList/CamperList";
import EmptyState from "@/components/EmptyState/EmptyState";

import type { CamperFilter } from "@/types/camper";

import css from "./Catalog.module.css";

export default function Catalog() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleClearFilters = () => {
    router.push("/catalog");
  };
  const location = searchParams.get("location") || undefined;
  const form = searchParams.get("form") || undefined;
  const engine = searchParams.get("engine") || undefined;
  const transmission = searchParams.get("transmission") || undefined;

  const filters: CamperFilter = {
    ...(location && { location }),
    ...(form && { form: form as CamperFilter["form"] }),
    ...(engine && { engine: engine as CamperFilter["engine"] }),
    ...(transmission && {
      transmission: transmission as CamperFilter["transmission"],
    }),
  };

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["campers", filters],
    initialPageParam: 1,

    queryFn: ({ pageParam }) => getCampers(pageParam, filters),

    getNextPageParam: (lastPage) => {
      if (lastPage.page >= lastPage.totalPages) {
        return undefined;
      }

      return lastPage.page + 1;
    },
  });

  const campers =
    data?.pages
      .flatMap((page) => page.campers)
      .filter(
        (camper, index, array) =>
          array.findIndex((item) => item.id === camper.id) === index,
      ) ?? [];

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className={css.page}>
      <Filters key={searchParams.toString()} />

      <section className={css.catalog}>
        {isError && <p>Something went wrong.</p>}

        {!isError && campers.length === 0 && (
          <EmptyState onClearFilters={handleClearFilters} />
        )}

        {campers.length > 0 && (
          <>
            <CamperList campers={campers} />

            {hasNextPage && (
              <button
                type="button"
                className={css.loadMore}
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? "Loading..." : "Load more"}
              </button>
            )}
          </>
        )}
      </section>
    </div>
  );
}
