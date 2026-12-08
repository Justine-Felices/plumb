import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${business.name} collects and uses contact details submitted through inquiries.`,
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy Notice"
        description="A short explanation of how we handle personal details shared when you contact us."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell max-w-3xl space-y-8 text-base leading-relaxed text-muted">
          <div>
            <h2 className="text-xl font-bold text-navy">Who we are</h2>
            <p className="mt-3">
              {business.name} (“we”, “us”) provides plumbing and drainage
              services in Kuala Lumpur and Selangor. You can contact us at{" "}
              <a
                href={`mailto:${business.email}`}
                className="font-semibold text-blue hover:text-navy"
              >
                {business.email}
              </a>{" "}
              or {business.phoneDisplay}.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">
              What information we collect
            </h2>
            <p className="mt-3">
              When you submit an inquiry through our website form, WhatsApp,
              phone, or email, you may share details such as your name, phone
              number, email address (optional), location/area, service needed,
              and a description of your plumbing issue.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">
              How we use your information
            </h2>
            <p className="mt-3">
              We use this information only to respond to your inquiry, arrange
              plumbing assistance, and communicate about your request. We do not
              sell your personal details.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">How inquiries are sent</h2>
            <p className="mt-3">
              Website form submissions may be delivered to us by email. WhatsApp
              and phone contacts are handled through those channels directly.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">How long we keep it</h2>
            <p className="mt-3">
              We keep inquiry details only as long as needed to handle your
              request and for ordinary business follow-up, unless a longer period
              is required for legal or operational reasons.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">Your choices</h2>
            <p className="mt-3">
              If you want us to update or remove inquiry details we hold about
              you, contact us using the details above and we will help where
              reasonably possible.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy">Updates</h2>
            <p className="mt-3">
              We may update this notice from time to time. The latest version
              will be posted on this page.
            </p>
          </div>

          <p>
            Need plumbing help now?{" "}
            <Link
              href="/contact"
              className="font-semibold text-blue hover:text-navy"
            >
              Go to Contact
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
