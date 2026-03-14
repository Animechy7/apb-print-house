type PricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export function PricingCard({
  name,
  price,
  description,
  features,
  featured = false,
}: PricingCardProps) {
  return (
    <article
      className={`surface-panel feature-card animate-enter flex h-full flex-col p-6 ${featured ? "ring-1 ring-[rgba(255,124,69,0.35)]" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-950">{name}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
        </div>
        {featured ? (
          <span className="rounded-full bg-[rgba(255,124,69,0.12)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
            Popular
          </span>
        ) : null}
      </div>
      <p className="mt-6 font-[family:var(--font-heading)] text-4xl font-semibold tracking-tight text-slate-950">
        {price}
      </p>
      <ul className="mt-6 space-y-3 text-sm text-slate-600">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-teal))]" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
