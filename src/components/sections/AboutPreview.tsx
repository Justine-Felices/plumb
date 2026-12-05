import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutPreview() {
  return (
    <section id="about" className="bg-soft py-16 sm:py-20">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div
          className="image-placeholder relative min-h-[280px] overflow-hidden rounded-xl sm:min-h-[360px]"
          role="img"
          aria-label="Placeholder for Drain Blocking Specialist plumbing work photo"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(16,42,67,0.72))]" />
          <div className="absolute bottom-0 left-0 p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
              Plumbing & Drainage
            </p>
            <p className="mt-2 max-w-xs text-lg font-semibold">
              Restoring flow for homes and businesses across KL and Selangor.
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="About Us"
            title="Your Trusted Plumbing & Drainage Specialists"
            description="Drain Blocking Specialist helps residential and commercial customers resolve blocked drains, clogged pipes, leaking plumbing systems, toilet problems, and drainage issues with reliable and efficient service."
          />
          <p className="mt-5 text-base leading-relaxed text-muted">
            From everyday unblocking to high-pressure water jetting and plumbing
            repairs, our focus is clear: restore proper water flow and drainage
            so your property can get back to normal quickly and confidently.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue transition hover:text-navy"
          >
            Learn more about us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
