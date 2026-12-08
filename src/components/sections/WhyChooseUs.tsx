import {
  Building2,
  Clock3,
  MessageCircle,
  MapPinned,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    title: "Available 24 Hours, 7 Days a Week",
    description:
      "Emergency plumbing and drainage support when issues appear outside normal hours.",
    icon: Clock3,
  },
  {
    title: "Comprehensive Plumbing Services",
    description:
      "Drain unblocking, jetting, repairs, bathroom plumbing, sewer clearing, and installations.",
    icon: Wrench,
  },
  {
    title: "Residential & Commercial Solutions",
    description:
      "Practical support for houses, apartments, shops, offices, and other properties.",
    icon: Building2,
  },
  {
    title: "Coverage Across Kuala Lumpur and Selangor",
    description:
      "Serving key areas throughout KL and surrounding Selangor communities.",
    icon: MapPinned,
  },
  {
    title: "Easy Contact Through WhatsApp and Phone",
    description:
      "Reach us quickly by call, WhatsApp, email, or our online inquiry form.",
    icon: MessageCircle,
  },
  {
    title: "Focused on Reliable and Efficient Service",
    description:
      "Clear communication and practical solutions aimed at restoring proper flow.",
    icon: ShieldCheck,
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-soft py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeading
          align="center"
          eyebrow="Why Choose Us"
          title="Why Choose Drain Blockage Specialist?"
          description="A clear, customer-focused approach to plumbing and drainage support across Kuala Lumpur and Selangor."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="border border-border bg-white p-6 transition duration-300 hover:border-blue/35"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-navy text-white">
                <reason.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
