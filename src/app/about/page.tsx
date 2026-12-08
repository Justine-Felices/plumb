import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { EmergencyCTA } from "@/components/sections/EmergencyCTA";
import { PageHero } from "@/components/ui/PageHero";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${business.name}, a plumbing and drainage company serving Kuala Lumpur and Selangor with 24/7 emergency support.`,
};

const focusPoints = [
  "Drain unblocking and pipe clearing",
  "High-pressure water jetting",
  "Plumbing repairs and maintenance",
  "Toilet and bathroom plumbing",
  "Sewer and drainage services",
  "Plumbing installation and upgrades",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Your Trusted Plumbing & Drainage Specialists"
        description="Professional plumbing, drain unblocking, and drainage maintenance for residential and commercial customers across Kuala Lumpur and Selangor."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative min-h-[300px] overflow-hidden rounded-xl sm:min-h-[420px]">
            <Image
              src="/images/about-plumbing.jpg"
              alt={`${business.name} technician providing plumbing service`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(16,42,67,0.75))]" />
            <div className="absolute bottom-0 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
                {business.tagline}
              </p>
              <p className="mt-2 text-xl font-semibold">
                Restoring flow with practical plumbing support.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-navy">
              Reliable plumbing solutions focused on restoring flow
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {business.description}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              We help customers resolve blocked drains, clogged pipes, leaking
              plumbing systems, toilet problems, and drainage issues with
              reliable and efficient service. Whether the issue is urgent or
              part of ongoing maintenance, our goal is to restore proper water
              flow and drainage with clear communication and practical solutions.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {focusPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm font-medium text-charcoal"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
