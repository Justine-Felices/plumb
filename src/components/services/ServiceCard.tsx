import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import type { ServiceCategory } from "@/data/services";
import {
  buildWhatsAppUrl,
  serviceInquiryMessage,
} from "@/lib/whatsapp";

type ServiceCardProps = {
  service: ServiceCategory;
  showItems?: boolean;
};

export function ServiceCard({ service, showItems = false }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue/40 hover:shadow-[0_18px_40px_rgba(16,42,67,0.08)]">
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-soft text-blue transition group-hover:bg-blue group-hover:text-white">
        <ServiceIcon name={service.icon} className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold text-navy">{service.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {service.shortDescription}
      </p>

      {showItems ? (
        <ul className="mt-5 space-y-2 border-t border-border pt-5">
          {service.items.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-charcoal">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:text-navy"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
        <a
          href={buildWhatsAppUrl(serviceInquiryMessage(service.title))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm font-semibold text-navy transition hover:border-blue hover:text-blue"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Inquiry
        </a>
      </div>
    </article>
  );
}
