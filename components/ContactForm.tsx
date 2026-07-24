"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { budgetOptions } from "@/lib/data";
import { ArrowUpRight } from "./icons";

type Fields = {
  name: string;
  email: string;
  budget: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", budget: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Fields): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.budget) errors.budget = "Please choose an inquiry type.";
  if (values.message.trim().length < 10) {
    errors.message = "Tell me a little more (10+ characters).";
  }
  return errors;
}

const fieldBase =
  "w-full rounded-2xl border border-line bg-bg/60 px-4 py-3.5 text-base text-ink placeholder:text-faint outline-none transition-colors duration-300 focus:border-accent/60 focus:bg-bg";

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [sent, setSent] = useState(false);

  const update =
    (key: keyof Fields) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const next = { ...values, [key]: e.target.value };
      setValues(next);
      if (touched[key]) setErrors(validate(next));
    };

  const blur = (key: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, budget: true, message: true });
    if (Object.keys(found).length === 0) {
      setSent(true);
      setValues(empty);
      setTouched({});
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" error={touched.name ? errors.name : undefined}>
          <input
            type="text"
            placeholder="Your name"
            className={fieldBase}
            value={values.name}
            onChange={update("name")}
            onBlur={blur("name")}
            aria-invalid={Boolean(touched.name && errors.name)}
            autoComplete="name"
          />
        </Field>

        <Field label="Email" error={touched.email ? errors.email : undefined}>
          <input
            type="email"
            placeholder="you@email.com"
            className={fieldBase}
            value={values.email}
            onChange={update("email")}
            onBlur={blur("email")}
            aria-invalid={Boolean(touched.email && errors.email)}
            autoComplete="email"
          />
        </Field>
      </div>

      <Field label="Inquiry" error={touched.budget ? errors.budget : undefined}>
        <div className="relative">
          <select
            className={`${fieldBase} appearance-none pr-10 ${
              values.budget ? "text-ink" : "text-faint"
            }`}
            value={values.budget}
            onChange={update("budget")}
            onBlur={blur("budget")}
            aria-invalid={Boolean(touched.budget && errors.budget)}
          >
            <option value="" disabled>
              Select a type
            </option>
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-surface text-ink">
                {opt}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-faint">
            v
          </span>
        </div>
      </Field>

      <Field label="Message" error={touched.message ? errors.message : undefined}>
        <textarea
          rows={5}
          placeholder="Tell me about your project or role..."
          className={`${fieldBase} resize-none`}
          value={values.message}
          onChange={update("message")}
          onBlur={blur("message")}
          aria-invalid={Boolean(touched.message && errors.message)}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03]"
        >
          Send message
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <AnimatePresence>
          {sent && (
            <motion.p
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2 font-mono text-sm text-accent"
              aria-live="polite"
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
              Thanks - your message looks great. I&apos;ll be in touch!
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-[#ff7a6b]"
            role="alert"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
