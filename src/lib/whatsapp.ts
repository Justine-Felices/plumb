import { business } from "@/data/business";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function defaultInquiryMessage(
  location = "____",
  need = "____",
): string {
  return `Hello Drain Blocking Specialist, I would like to inquire about your plumbing services. My location is ${location} and I need assistance with ${need}.`;
}

export function serviceInquiryMessage(serviceTitle: string): string {
  return defaultInquiryMessage("____", serviceTitle);
}

export function formInquiryMessage(input: {
  fullName: string;
  phone: string;
  email?: string;
  serviceRequired: string;
  location: string;
  description: string;
}): string {
  const emailLine = input.email?.trim()
    ? `\nEmail: ${input.email.trim()}`
    : "";

  return `Hello Drain Blocking Specialist, I would like to submit a plumbing inquiry.

Name: ${input.fullName}
Phone: ${input.phone}${emailLine}
Service Required: ${input.serviceRequired}
Location / Area: ${input.location}
Issue: ${input.description}`;
}
