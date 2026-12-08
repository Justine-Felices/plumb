import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";
import {
  buildWhatsAppUrl,
  defaultInquiryMessage,
} from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Need Plumbing Assistance? Get in Touch."
            description="Call, WhatsApp, email, or send an inquiry. Share your location and the issue so we can help restore proper flow."
          />

          <ul className="mt-8 space-y-4">
            <ContactItem
              icon={Phone}
              label="Phone"
              value={business.phoneDisplay}
              href={`tel:${business.phoneTel}`}
            />
            <ContactItem
              icon={MessageCircle}
              label="WhatsApp / Viber"
              value={business.phoneDisplay}
              href={buildWhatsAppUrl(defaultInquiryMessage())}
              external
            />
            <ContactItem
              icon={Mail}
              label="Email"
              value={business.email}
              href={`mailto:${business.email}`}
            />
            <ContactItem
              icon={Share2}
              label="Facebook"
              value="Drain Blockage Specialist"
              href={business.facebook}
              external
            />
            <ContactItem
              icon={MapPin}
              label="Location"
              value={business.location}
            />
            <li className="rounded-xl border border-border bg-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue">
                Operating Hours
              </p>
              <p className="mt-2 text-sm font-semibold text-navy">
                {business.hoursShort}
              </p>
              <p className="mt-1 text-sm text-muted">
                Emergency plumbing assistance available every day.
              </p>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-soft text-blue">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {label}
        </span>
        <span className="mt-1 block text-sm font-semibold text-navy">{value}</span>
      </span>
    </>
  );

  if (!href) {
    return (
      <li className="flex items-start gap-3 rounded-xl border border-border p-4">
        {content}
      </li>
    );
  }

  return (
    <li>
      <a
        href={href}
        className="flex items-start gap-3 rounded-xl border border-border p-4 transition hover:border-blue/40 hover:bg-soft"
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
      </a>
    </li>
  );
}
