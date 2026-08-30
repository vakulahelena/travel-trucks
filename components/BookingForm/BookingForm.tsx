"use client";

import { FormEvent, useState } from "react";

import { createBooking } from "@/lib/campers";

import css from "./BookingForm.module.css";

interface BookingFormProps {
  camperId: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

export default function BookingForm({ camperId }: BookingFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [message, setMessage] = useState("");

  const validate = () => {
    const nextErrors: FormErrors = {};

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.name = "Name is required.";
    } else if (!/[A-Za-zА-Яа-яІіЇїЄєҐґ]/.test(trimmedName)) {
      nextErrors.name = "Name cannot contain only numbers.";
    } else if (trimmedName.split(/\s+/).length < 2) {
      nextErrors.name = "Please enter your full name.";
    } else if (trimmedName.length > 64) {
      nextErrors.name = "Name must be no more than 64 characters.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Invalid email.";
    } else if (trimmedEmail.length > 64) {
      nextErrors.email = "Email must be no more than 64 characters.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setMessage("");

    if (!validate()) {
      return;
    }

    try {
      setIsSubmitting(true);

      const data = await createBooking(camperId, {
        name: name.trim(),
        email: email.trim(),
      });

      setMessage(data.message || "Booking request sent successfully.");

      setName("");
      setEmail("");
      setErrors({});
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={css.wrapper}>
      <h2 className={css.title}>Book your campervan now</h2>

      <p className={css.description}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={css.form} onSubmit={handleSubmit} noValidate>
        <div className={css.fieldWrapper}>
          <div className={`${css.field} ${errors.name ? css.fieldError : ""}`}>
            <input
              type="text"
              name="name"
              placeholder="Name*"
              value={name}
              onChange={(event) => {
                setName(event.target.value);

                if (errors.name) {
                  setErrors((prev) => ({
                    ...prev,
                    name: undefined,
                  }));
                }
              }}
              className={css.input}
            />

            {errors.name && <span className={css.error}>{errors.name}</span>}
          </div>

          <div className={`${css.field} ${errors.email ? css.fieldError : ""}`}>
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);

                if (errors.email) {
                  setErrors((prev) => ({
                    ...prev,
                    email: undefined,
                  }));
                }
              }}
              className={css.input}
            />

            {errors.email && <span className={css.error}>{errors.email}</span>}
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className={css.btnSubmit}>
          {isSubmitting ? "Sending..." : "Send"}
        </button>

        {message && <p className={css.message}>{message}</p>}
      </form>
    </section>
  );
}
