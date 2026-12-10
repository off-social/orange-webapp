"use client";

import { submitForm, type FormKind } from "@/lib/forms";
import { useCallback, useState } from "react";

/** Loose on purpose: catches a missing "@" or domain, not every RFC edge. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

/**
 * Owns the state every sheet-backed form needs: field values, per-field
 * errors, the in-flight flag, and the success and error outcomes.
 *
 * The forms across the site look nothing alike, so this deliberately holds no
 * markup — each page keeps its own layout and only borrows the behaviour.
 *
 * Pass module-level constants as `initial` and `required`; they are
 * dependencies of the submit path, so literals defined in the component would
 * change identity on every render.
 *
 * Fields named in `required` must not be blank, and a field named `email` must
 * look like an address whenever it is filled in. A form that fails either
 * check is not sent: the errors come back in `fieldErrors` instead.
 */
export function useFormSubmit<T extends Record<string, string>>(
  kind: FormKind,
  initial: T,
  required: readonly (keyof T)[] = [],
) {
  const [form, setForm] = useState<T>(initial);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<T>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = event.target;
      // Typing again means a new entry is being written, so the previous
      // outcome no longer applies and its message goes away, as does the
      // error on the field being corrected.
      setSubmitted(false);
      setError("");
      setFieldErrors((previous) =>
        previous[name as keyof T] ? { ...previous, [name]: undefined } : previous,
      );
      setForm((previous) => ({ ...previous, [name]: value }));
    },
    [],
  );

  const handleSubmit = useCallback(
    async (event?: React.FormEvent) => {
      event?.preventDefault();
      if (submitting) return;

      const errors: FieldErrors<T> = {};
      for (const key of required) {
        if (!form[key]?.trim()) errors[key] = "This field is required";
      }
      const email = form.email?.trim();
      if (email && !EMAIL_PATTERN.test(email)) {
        errors["email" as keyof T] = "Enter a valid email address";
      }
      setFieldErrors(errors);
      if (Object.keys(errors).length > 0) {
        setSubmitted(false);
        return;
      }

      setSubmitting(true);
      setError("");
      try {
        await submitForm(kind, form);
        // The form stays on screen; only the fields are cleared, so a visitor
        // can send another enquiry without reloading.
        setForm(initial);
        setSubmitted(true);
      } catch {
        // The underlying reason is only useful to us, not to the visitor. The
        // fields are left as they are so nothing they typed is lost.
        setError("Something went wrong. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [form, initial, kind, required, submitting],
  );

  return {
    form,
    fieldErrors,
    submitting,
    submitted,
    error,
    handleChange,
    handleSubmit,
  };
}
