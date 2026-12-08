import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { EmergencyCTA } from "@/components/sections/EmergencyCTA";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { business } from "@/data/business";
import {
  getServiceBySlug,
  serviceCategories,
} from "@/data/services";
import {
  buildWhatsAppUrl,
  serviceInquiryMessage,
} from "@/lib/whatsapp";

export async function generateStaticParams() {
  return serviceCategories.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow="Service Details"
        title={service.title}
        description={service.description}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-md bg-soft text-blue">
              <ServiceIcon name={service.icon} className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-bold text-navy sm:text-3xl">
              What’s included
            </h2>
            <ul className="mt-6 space-y-3">
              {service.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border bg-soft px-4 py-3 text-sm font-medium text-charcoal"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit border border-border bg-soft p-6 sm:p-8">
            <h3 className="text-xl font-bold text-navy">Need this service?</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Contact Drain Blockage Specialist for {service.title.toLowerCase()}{" "}
              across Kuala Lumpur and Selangor. Available 24/7 for plumbing
              emergencies.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={`tel:${business.phoneTel}`} variant="orange">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </ButtonLink>
              <ButtonLink
                href={buildWhatsAppUrl(serviceInquiryMessage(service.title))}
                variant="secondary"
                external
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Inquiry
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
