import Link from "next/link";

import { services, whatsappLinks } from "@/data/site";

type Service = (typeof services)[number];

export function ServiceCard({
  service,
  showDescription = false,
}: {
  service: Service;
  showDescription?: boolean;
}) {
  const visibleFeatures = showDescription ? service.features : service.features.slice(0, 2);

  return (
    <article className="surface-panel feature-card animate-enter flex h-full flex-col p-6">
      <div className="mb-4 inline-flex w-fit rounded-full bg-[rgba(255,124,69,0.12)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
        {service.title}
      </div>
      <p className="text-lg font-semibold text-slate-950">{service.summary}</p>
      {showDescription ? (
        <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
      ) : null}
      <ul className="mt-5 space-y-3 text-sm text-slate-600">
        {visibleFeatures.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-2 h-2 w-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-teal))]" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <a
          href={whatsappLinks.services[service.slug]}
          target="_blank"
          rel="noreferrer"
          className="button-primary w-full sm:w-auto"
        >
          Order on WhatsApp
        </a>
        <p className="mt-3 text-xs leading-6 text-slate-500">
          Opens WhatsApp with a ready-made message for {service.title.toLowerCase()}.
        </p>
        {showDescription ? (
          <Link
            href="/contact"
            className="mt-4 inline-flex rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-white"
          >
            Open Order Form
          </Link>
        ) : null}
      </div>
    </article>
  );
}
