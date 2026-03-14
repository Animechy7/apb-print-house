import Image from "next/image";

import { portfolioItems } from "@/data/site";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? portfolioItems.slice(0, limit) : portfolioItems;

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <figure key={item.title} className="surface-panel feature-card animate-enter overflow-hidden">
          <div className="relative aspect-[4/3] overflow-hidden border-b border-slate-200/80">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover"
              unoptimized
            />
          </div>
          <figcaption className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
              {item.category}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
