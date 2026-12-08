import type { Metadata } from "next";
import { ServiceCard } from "@/components/services/ServiceCard";
import { EmergencyCTA } from "@/components/sections/EmergencyCTA";
import { PageHero } from "@/components/ui/PageHero";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore drain unblocking, high-pressure water jetting, plumbing repairs, bathroom plumbing, sewer services, and installation work from Drain Blockage Specialist.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete Plumbing & Drainage Services"
        description="Browse our six main service categories and contact us by phone or WhatsApp for residential and commercial plumbing support."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {serviceCategories.map((service) => (
            <ServiceCard key={service.slug} service={service} showItems />
          ))}
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
