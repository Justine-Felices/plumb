import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  serviceAreas,
  serviceAreasIntro,
} from "@/data/service-areas";

type ServiceAreasSectionProps = {
  showLink?: boolean;
};

export function ServiceAreasSection({
  showLink = true,
}: ServiceAreasSectionProps) {
  return (
    <section id="service-areas" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Service Areas"
            title="Serving Kuala Lumpur & Selangor"
            description={serviceAreasIntro}
          />
          {showLink ? (
            <Link
              href="/service-areas"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue transition hover:text-navy"
            >
              View service areas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {serviceAreas.map((area) => (
            <li
              key={area}
              className="inline-flex items-center gap-2 border border-border bg-soft px-4 py-3 text-sm font-semibold text-navy transition hover:border-blue/40 hover:bg-white"
            >
              <MapPin className="h-4 w-4 text-blue" aria-hidden="true" />
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
