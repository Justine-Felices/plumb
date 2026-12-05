import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";

export function FAQSection() {
  return (
    <section className="bg-soft py-16 sm:py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers about emergency support, drain clearing, service coverage, and how to request help."
        />
        <Accordion items={faqs} />
      </div>
    </section>
  );
}
