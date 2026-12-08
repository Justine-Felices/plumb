import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  serviceAreaGroups,
  serviceAreasIntro,
} from "@/data/service-areas";

type ServiceAreasSectionProps = {
  showVisual?: boolean;
};

export function ServiceAreasSection({
  showVisual = true,
}: ServiceAreasSectionProps) {
  return (
    <section id="service-areas" className="bg-soft py-16 sm:py-20">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue">
            Service Areas
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Serving Kuala Lumpur & Selangor
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {serviceAreasIntro}
          </p>

          <div className="mt-8 space-y-6">
            {serviceAreaGroups.map((group) => (
              <div key={group.label}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">
                  {group.label}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-2.5">
                  {group.areas.map((area) => (
                    <li
                      key={area}
                      className="inline-flex items-center gap-2 rounded-md bg-white px-3.5 py-2 text-sm font-semibold text-navy shadow-[0_1px_0_rgba(16,42,67,0.04)] ring-1 ring-border"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue"
                        aria-hidden="true"
                      />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-muted">
            Not sure we cover your area?{" "}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-semibold text-blue transition hover:text-navy"
            >
              Contact us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>

        {showVisual ? (
          <div className="relative min-h-[300px] overflow-hidden rounded-xl sm:min-h-[420px]">
            <Image
              src="/images/service-areas-coverage.jpg"
              alt="Kuala Lumpur and surrounding Selangor service coverage"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,42,67,0.15)_0%,rgba(16,42,67,0.78)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
                Local coverage
              </p>
              <p className="mt-2 max-w-sm text-xl font-semibold leading-snug">
                Plumbing and drainage support across KL and nearby Selangor
                communities.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
