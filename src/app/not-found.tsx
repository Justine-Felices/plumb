import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="section-shell flex flex-1 flex-col items-start justify-center py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold text-navy">Page not found</h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
        The page you are looking for is unavailable. Return to the homepage or
        contact us for plumbing assistance.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="secondary">
          Back to Home
        </ButtonLink>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-md border border-border px-5 py-3 text-sm font-semibold text-navy transition hover:border-blue hover:text-blue"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
