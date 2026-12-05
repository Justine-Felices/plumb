import type { Metadata } from "next";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { EmergencyCTA } from "@/components/sections/EmergencyCTA";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Drain Blocking Specialist serves Kuala Lumpur and surrounding areas in Selangor, including Petaling Jaya, Damansara, Shah Alam, Cheras, Ampang, and more.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Serving Kuala Lumpur & Selangor"
        description="Professional plumbing and drainage support across key residential and commercial locations throughout Kuala Lumpur and Selangor."
      />
      <ServiceAreasSection showLink={false} />
      <EmergencyCTA />
    </>
  );
}
