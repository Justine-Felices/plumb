import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmergencyCTA } from "@/components/sections/EmergencyCTA";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Drain Blockage Specialist by phone, WhatsApp, email, or inquiry form for plumbing and drainage assistance in Kuala Lumpur and Selangor.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Need Plumbing Assistance? Get in Touch."
        description="Reach us anytime for drain unblocking, plumbing repairs, and emergency drainage support across Kuala Lumpur and Selangor."
      />
      <ContactSection />
      <EmergencyCTA />
    </>
  );
}
