"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { serviceOptions } from "@/data/services";
import {
  buildWhatsAppUrl,
  formInquiryMessage,
} from "@/lib/whatsapp";

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  location: string;
  description: string;
};

const initialState: FormState = {
  fullName: "",
  phone: "",
  email: "",
  serviceRequired: "",
  location: "",
  description: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [status, setStatus] = useState<string | null>(null);

  function validate(values: FormState) {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!values.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    }
    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.serviceRequired) {
      nextErrors.serviceRequired = "Please select a service.";
    }
    if (!values.location.trim()) {
      nextErrors.location = "Please enter your location or area.";
    }
    if (!values.description.trim()) {
      nextErrors.description = "Please describe the plumbing issue.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please correct the highlighted fields, then try again.");
      return;
    }

    const message = formInquiryMessage({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      serviceRequired: form.serviceRequired,
      location: form.location.trim(),
      description: form.description.trim(),
    });

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setStatus(
      "Opening WhatsApp with your inquiry details. Please send the message to complete your request.",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-border bg-white p-6 shadow-[0_12px_40px_rgba(16,42,67,0.06)] sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full Name"
          id="fullName"
          required
          error={errors.fullName}
        >
          <input
            id="fullName"
            name="fullName"
            value={form.fullName}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                fullName: event.target.value,
              }))
            }
            className={inputClass(Boolean(errors.fullName))}
            autoComplete="name"
          />
        </Field>

        <Field
          label="Phone Number"
          id="phone"
          required
          error={errors.phone}
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(event) =>
              setForm((current) => ({ ...current, phone: event.target.value }))
            }
            className={inputClass(Boolean(errors.phone))}
            autoComplete="tel"
          />
        </Field>
      </div>

      <Field
        label="Email Address"
        id="email"
        hint="Optional"
        error={errors.email}
      >
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={(event) =>
            setForm((current) => ({ ...current, email: event.target.value }))
          }
          className={inputClass(Boolean(errors.email))}
          autoComplete="email"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Service Required"
          id="serviceRequired"
          required
          error={errors.serviceRequired}
        >
          <select
            id="serviceRequired"
            name="serviceRequired"
            value={form.serviceRequired}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                serviceRequired: event.target.value,
              }))
            }
            className={inputClass(Boolean(errors.serviceRequired))}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
            <option value="Emergency Plumbing">Emergency Plumbing</option>
            <option value="Other Plumbing Issue">Other Plumbing Issue</option>
          </select>
        </Field>

        <Field
          label="Location / Area"
          id="location"
          required
          error={errors.location}
        >
          <input
            id="location"
            name="location"
            value={form.location}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                location: event.target.value,
              }))
            }
            className={inputClass(Boolean(errors.location))}
            placeholder="e.g. Petaling Jaya"
          />
        </Field>
      </div>

      <Field
        label="Description of Plumbing Issue"
        id="description"
        required
        error={errors.description}
      >
        <textarea
          id="description"
          name="description"
          rows={5}
          value={form.description}
          onChange={(event) =>
            setForm((current) => ({
              ...current,
              description: event.target.value,
            }))
          }
          className={`${inputClass(Boolean(errors.description))} resize-y`}
        />
      </Field>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-md bg-orange px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d9781b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 sm:w-auto"
      >
        Submit Inquiry via WhatsApp
      </button>

      {status ? (
        <p className="text-sm leading-relaxed text-muted" role="status">
          {status}
        </p>
      ) : (
        <p className="text-sm leading-relaxed text-muted">
          This form opens WhatsApp with your details pre-filled. No backend
          submission is used in this phase.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  id,
  children,
  required,
  hint,
  error,
}: {
  label: string;
  id: string;
  children: ReactNode;
  required?: boolean;
  hint?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-2 text-sm font-semibold text-navy">
        <span>{label}</span>
        {required ? <span className="text-orange">*</span> : null}
        {hint ? (
          <span className="font-normal text-muted">({hint})</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/20 ${
    hasError ? "border-red-400" : "border-border"
  }`;
}
