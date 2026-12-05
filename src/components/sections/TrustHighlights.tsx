import { Building2, Clock3, MapPinned, Wrench } from "lucide-react";

const highlights = [
  {
    title: "24/7 Emergency Service",
    description: "Ready when blocked drains or plumbing issues cannot wait.",
    icon: Clock3,
  },
  {
    title: "Residential & Commercial",
    description: "Practical plumbing support for homes, shops, and workplaces.",
    icon: Building2,
  },
  {
    title: "Professional Plumbing Solutions",
    description: "Drain clearing, repairs, jetting, and installation services.",
    icon: Wrench,
  },
  {
    title: "Kuala Lumpur & Selangor Coverage",
    description: "Serving KL and surrounding areas with reliable local response.",
    icon: MapPinned,
  },
];

export function TrustHighlights() {
  return (
    <section className="border-b border-border bg-white">
      <div className="section-shell grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border lg:py-0">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="flex gap-4 lg:px-6 lg:py-8 first:lg:pl-0 last:lg:pr-0"
          >
            <div className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-soft text-blue">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-bold text-navy">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
