type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy py-14 sm:py-16">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(8,126,189,0.35), transparent 35%), radial-gradient(circle at 10% 90%, rgba(242,140,40,0.22), transparent 30%)",
        }}
        aria-hidden="true"
      />
      <div className="section-shell relative max-w-3xl">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
