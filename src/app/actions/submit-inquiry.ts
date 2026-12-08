"use server";

import { Resend } from "resend";
import { business } from "@/data/business";

export type InquiryPayload = {
  fullName: string;
  phone: string;
  email?: string;
  serviceRequired: string;
  location: string;
  description: string;
  website?: string; // honeypot
};

export type InquiryResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Partial<Record<keyof InquiryPayload, string>> };

function validate(payload: InquiryPayload): InquiryResult | null {
  const fieldErrors: Partial<Record<keyof InquiryPayload, string>> = {};

  if (!payload.fullName.trim()) {
    fieldErrors.fullName = "Please enter your full name.";
  }
  if (!payload.phone.trim()) {
    fieldErrors.phone = "Please enter your phone number.";
  }
  if (
    payload.email?.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())
  ) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!payload.serviceRequired.trim()) {
    fieldErrors.serviceRequired = "Please select a service.";
  }
  if (!payload.location.trim()) {
    fieldErrors.location = "Please enter your location or area.";
  }
  if (!payload.description.trim()) {
    fieldErrors.description = "Please describe the plumbing issue.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please correct the highlighted fields, then try again.",
      fieldErrors,
    };
  }

  return null;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function submitInquiry(
  payload: InquiryPayload,
): Promise<InquiryResult> {
  // Honeypot: bots fill hidden fields; humans leave this empty.
  if (payload.website?.trim()) {
    return {
      ok: true,
      message:
        "Thank you. Your inquiry has been received and our team will follow up shortly.",
    };
  }

  const validationError = validate(payload);
  if (validationError) {
    return validationError;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      message:
        "Email delivery is not configured yet. Please call or WhatsApp us directly, or add RESEND_API_KEY to your environment.",
    };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || business.email;
  const fromEmail =
    process.env.EMAIL_FROM ||
    `${business.name} <onboarding@resend.dev>`;

  const fullName = payload.fullName.trim();
  const phone = payload.phone.trim();
  const email = payload.email?.trim();
  const serviceRequired = payload.serviceRequired.trim();
  const location = payload.location.trim();
  const description = payload.description.trim();

  const text = [
    `New plumbing inquiry from ${business.name} website`,
    "",
    `Name: ${fullName}`,
    `Phone: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `Service Required: ${serviceRequired}`,
    `Location / Area: ${location}`,
    "",
    "Issue:",
    description,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #263238; line-height: 1.5;">
      <h2 style="color: #102A43; margin-bottom: 8px;">New Plumbing Inquiry</h2>
      <p style="margin-top: 0;">Submitted via the ${escapeHtml(business.name)} website.</p>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td style="padding: 6px 0; font-weight: bold;">Name</td><td>${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td>${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Email</td><td>${escapeHtml(email || "Not provided")}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Service</td><td>${escapeHtml(serviceRequired)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: bold;">Location</td><td>${escapeHtml(location)}</td></tr>
      </table>
      <p style="margin-top: 16px; font-weight: bold;">Issue</p>
      <p style="white-space: pre-wrap;">${escapeHtml(description)}</p>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email || undefined,
      subject: `New inquiry: ${serviceRequired} — ${fullName}`,
      text,
      html,
    });

    if (error) {
      return {
        ok: false,
        message:
          error.message ||
          "We could not send your inquiry right now. Please call or WhatsApp us instead.",
      };
    }

    return {
      ok: true,
      message:
        "Thank you. Your inquiry has been sent. Our team will follow up shortly.",
    };
  } catch {
    return {
      ok: false,
      message:
        "Something went wrong while sending your inquiry. Please call or WhatsApp us instead.",
    };
  }
}
