type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="section-space pt-14">
      <div className="surface-panel hero-banner animate-enter relative overflow-hidden px-8 py-12 md:px-12 md:py-16">
        <div className="hero-glow hero-glow-left" aria-hidden="true" />
        <div className="hero-glow hero-glow-right" aria-hidden="true" />
        <div className="orbital-ring" aria-hidden="true" />
        <div className="orbital-ring orbital-ring-delayed" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-balance font-[family:var(--font-heading)] text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-slate-600 md:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
