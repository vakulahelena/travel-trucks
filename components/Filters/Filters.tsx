"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { GrMapLocation } from "react-icons/gr";
import { IoClose } from "react-icons/io5";

import { getFilters } from "@/lib/campers";
import type { CamperForm, Engine, Transmission } from "@/types/camper";

import css from "./Filters.module.css";

const formatLabel = (value: string) =>
  value.replace("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["camper-filters"],
    queryFn: getFilters,
    staleTime: 5 * 60 * 1000,
  });

  const [location, setLocation] = useState(searchParams.get("location") ?? "");

  const [form, setForm] = useState<CamperForm | undefined>(
    (searchParams.get("form") as CamperForm) || undefined,
  );

  const [engine, setEngine] = useState<Engine | undefined>(
    (searchParams.get("engine") as Engine) || undefined,
  );

  const [transmission, setTransmission] = useState<Transmission | undefined>(
    (searchParams.get("transmission") as Transmission) || undefined,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();

    const normalizedLocation = location.trim();

    if (normalizedLocation) {
      params.set("location", normalizedLocation);
    }

    if (form) {
      params.set("form", form);
    }

    if (engine) {
      params.set("engine", engine);
    }

    if (transmission) {
      params.set("transmission", transmission);
    }

    const queryString = params.toString();

    router.push(queryString ? `/catalog?${queryString}` : "/catalog");
  };

  const handleClear = () => {
    setLocation("");
    setForm(undefined);
    setEngine(undefined);
    setTransmission(undefined);

    router.push("/catalog");
  };

  if (isLoading) {
    return (
      <aside className={css.container}>
        <p>Loading filters...</p>
      </aside>
    );
  }

  if (isError || !data) {
    return (
      <aside className={css.container}>
        <p>Failed to load filters.</p>
      </aside>
    );
  }

  return (
    <aside className={css.container}>
      <form className={css.form} onSubmit={handleSubmit}>
        <div className={css.locationSection}>
          <label htmlFor="location" className={css.label}>
            Location
          </label>

          <div className={css.inputWrapper}>
            <GrMapLocation
              className={`${css.locationIcon} ${
                location ? css.locationIconActive : ""
              }`}
              aria-hidden="true"
            />

            <input
              id="location"
              name="location"
              type="text"
              placeholder="Kyiv"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className={css.input}
            />
          </div>
        </div>

        <p className={css.filtersTitle}>Filters</p>

        <div className={css.filterWrapper}>
          <fieldset className={css.group}>
            <legend className={css.legend}>Camper form</legend>

            {data.forms.map((item) => (
              <label key={item} className={css.option}>
                <input
                  type="radio"
                  name="form"
                  value={item}
                  checked={form === item}
                  onChange={() => setForm(item)}
                />
                <span>{formatLabel(item)}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className={css.group}>
            <legend className={css.legend}>Engine</legend>

            {data.engines.map((item) => (
              <label key={item} className={css.option}>
                <input
                  type="radio"
                  name="engine"
                  value={item}
                  checked={engine === item}
                  onChange={() => setEngine(item)}
                />
                <span>{formatLabel(item)}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className={css.group}>
            <legend className={css.legend}>Transmission</legend>

            {data.transmissions.map((item) => (
              <label key={item} className={css.option}>
                <input
                  type="radio"
                  name="transmission"
                  value={item}
                  checked={transmission === item}
                  onChange={() => setTransmission(item)}
                />
                <span>{formatLabel(item)}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.searchButton}>
            Search
          </button>

          <button
            type="button"
            className={css.clearButton}
            onClick={handleClear}
          >
            <IoClose className={css.btnIcon} aria-hidden="true" />
            Clear filters
          </button>
        </div>
      </form>
    </aside>
  );
}
