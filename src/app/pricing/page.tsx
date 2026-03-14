import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { PricingCard } from "@/components/pricing-card";
import { SectionHeading } from "@/components/section-heading";
import { business, pricingHighlights, pricingNotes, whatsappLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    `See ${business.name} pricing highlights for photocopy, document printing, banner work and custom event printing.`,
};

const pricingFactors = [
  {
    title: "Paper and material",
    text: "A4, A3, legal, custom size, glossy paper, matte stock, flex material and card weight all change the final rate.",
  },
  {
    title: "Color coverage",
    text: "Black-and-white jobs cost less than full-color prints, especially for large-page documents and high-ink designs.",
  },
  {
    title: "Finishing options",
    text: "Binding, lamination, trimming, stapling and envelope sets are quoted based on the finishing required.",
  },
  {
    title: "Urgency and volume",
    text: "Same-day orders and large school or office batches are quoted based on time, quantity and handling needs.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Transparent starting prices with room for accurate custom quotes."
        description="APB keeps daily print work affordable while still offering custom pricing for premium materials, event stationery and bulk school or office orders."
      />

      <section className="section-space">
        <div className="grid gap-6 md:grid-cols-3">
          {pricingHighlights.map((plan, index) => (
            <div key={plan.name} className="lift-card">
              <PricingCard {...plan} featured={index === 1} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-space">
        <SectionHeading
          eyebrow="What affects price"
          title="Every print job is quoted with the right balance of size, finish and speed."
          description="This page helps customers understand why some jobs use starting rates and others need a custom quote."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {pricingFactors.map((factor) => (
            <article key={factor.title} className="surface-panel lift-card p-6">
              <h3 className="text-xl font-semibold text-slate-950">{factor.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{factor.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space pb-20">
        <div className="surface-panel p-8 md:p-10">
          <SectionHeading
            eyebrow="Pricing notes"
            title="Important notes before placing an order."
            description="These notes keep pricing clear, realistic and flexible for local business needs."
          />
          <ul className="mt-8 space-y-4 text-sm leading-7 text-slate-600">
            {pricingNotes.map((note) => (
              <li key={note} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-teal))]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={whatsappLinks.general} target="_blank" rel="noreferrer" className="button-primary">
              Ask for Exact Pricing
            </a>
            <a href="/contact" className="button-secondary">
              Submit Order Details
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
