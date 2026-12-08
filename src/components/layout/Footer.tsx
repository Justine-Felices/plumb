import { Mail, MapPin, Phone, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { business, navLinks } from "@/data/business";
import { serviceAreas } from "@/data/service-areas";
import { serviceCategories } from "@/data/services";
import {
  buildWhatsAppUrl,
  defaultInquiryMessage,
} from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Image
            src="/logo.png"
            alt={`${business.name} logo`}
            width={72}
            height={72}
            className="h-16 w-16 object-contain"
          />
          <p className="mt-4 text-lg font-bold">{business.name}</p>
          <p className="mt-1 text-sm font-medium text-orange">{business.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            {business.shortDescription}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">
            Quick Links
          </p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/80 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">
            Services
          </p>
          <ul className="mt-4 space-y-2">
            {serviceCategories.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-white/80 transition hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>
              <a
                href={`tel:${business.phoneTel}`}
                className="inline-flex items-start gap-2 transition hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppUrl(defaultInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 transition hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp / Viber
              </a>
            </li>
            <li>
              <a
                href={`mailto:${business.email}`}
                className="inline-flex items-start gap-2 transition hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {business.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {business.location}
            </li>
            <li>
              <a
                href={business.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                Facebook
              </a>
            </li>
          </ul>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-white/60">
            Service Areas
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {serviceAreas.slice(0, 6).join(" · ")} and more across Selangor.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-2 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {business.name}. All rights reserved.{" "}
            <Link href="/privacy" className="underline-offset-2 hover:text-white hover:underline">
              Privacy Notice
            </Link>
          </p>
          <p>{business.hours}</p>
        </div>
      </div>
    </footer>
  );
}
