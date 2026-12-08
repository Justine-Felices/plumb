import { MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { business } from "@/data/business";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  buildWhatsAppUrl,
  defaultInquiryMessage,
} from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden">
      <Image
        src="/images/hero-plumbing.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(105deg,rgba(16,42,67,0.94)_0%,rgba(16,42,67,0.78)_46%,rgba(8,126,189,0.42)_100%)]"
        aria-hidden="true"
      />

      <div className="section-shell relative flex min-h-[calc(100svh-5rem)] flex-col justify-center py-16 sm:py-20">
        <div className="max-w-3xl">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.18em] text-orange">
            {business.name}
          </p>
          <h1 className="animate-fade-up-delay-1 mt-4 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Blocked Drains? We Get Your Flow Moving Again.
          </h1>
          <p className="animate-fade-up-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Professional drain unblocking, plumbing repairs, and high-pressure
            water jetting services across Kuala Lumpur and Selangor. Available
            24/7 for plumbing emergencies.
          </p>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href={`tel:${business.phoneTel}`}
              variant="orange"
              className="min-w-[10.5rem]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </ButtonLink>
            <ButtonLink
              href={buildWhatsAppUrl(defaultInquiryMessage())}
              variant="outline"
              external
              className="min-w-[10.5rem]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </ButtonLink>
          </div>

          <p className="animate-fade-up-delay-2 mt-8 text-sm font-medium text-white/75">
            24/7 emergency plumbing support for homes and businesses across
            Kuala Lumpur and Selangor.
          </p>
        </div>
      </div>
    </section>
  );
}
