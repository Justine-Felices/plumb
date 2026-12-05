import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/business";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  buildWhatsAppUrl,
  defaultInquiryMessage,
} from "@/lib/whatsapp";

export function EmergencyCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 sm:py-20">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(242,140,40,0.35), transparent 32%), radial-gradient(circle at 85% 80%, rgba(8,126,189,0.35), transparent 35%)",
        }}
        aria-hidden="true"
      />
      <div className="section-shell relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
            Emergency Support
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Having a Plumbing Emergency?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Don’t let a blocked drain or leaking pipe disrupt your day. Contact
            our team for plumbing and drainage assistance, available 24/7.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <ButtonLink
            href={`tel:${business.phoneTel}`}
            variant="orange"
            className="flex-1"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {business.phoneDisplay}
          </ButtonLink>
          <ButtonLink
            href={buildWhatsAppUrl(
              defaultInquiryMessage("____", "an emergency plumbing issue"),
            )}
            variant="outline"
            external
            className="flex-1"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Now
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
