import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { OrderRequestForm } from "@/components/order-request-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { business, whatsappLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact APB for printing quotes, order requests, file preparation help and local shop information in Gauriganga-9, Masuriya, Kailali.",
};

const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  business.mapQuery,
)}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Send your print requirement, ask for pricing or start an order today."
        description="This page combines direct contact details, a Google Maps location, an inquiry form and a practical order request flow that opens straight into WhatsApp."
      />

      <section className="section-space">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="surface-panel p-6">
            <p className="eyebrow">Visit</p>
            <h2 className="mt-4 text-xl font-semibold text-slate-950">{business.address}</h2>
            <div className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
              {business.hours.map((slot) => (
                <p key={slot}>{slot}</p>
              ))}
            </div>
          </article>
          <article className="surface-panel p-6">
            <p className="eyebrow">Call</p>
            <a href={`tel:${business.phone}`} className="mt-4 block text-xl font-semibold text-slate-950">
              {business.phoneDisplay}
            </a>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              For urgent print jobs, order timing, school work and quick pricing.
            </p>
          </article>
          <article className="surface-panel p-6">
            <p className="eyebrow">Email / WhatsApp</p>
            <a href={`mailto:${business.email}`} className="mt-4 block text-xl font-semibold text-slate-950">
              {business.email}
            </a>
            <a
              href={whatsappLinks.general}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex text-sm font-semibold text-[var(--accent-strong)]"
            >
              Chat on WhatsApp
            </a>
          </article>
        </div>
      </section>

      <section className="section-space">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Google Maps"
              title="Make it easy for local customers to find APB."
              description="The embedded map gives visitors instant confidence about where the shop is located and how to reach it."
            />
            <div className="surface-panel overflow-hidden p-2">
              <iframe
                title="APB location map"
                src={mapEmbedUrl}
                className="h-[360px] w-full rounded-[1.5rem] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow="Contact form"
              title="Send an inquiry by email or WhatsApp."
              description="Use the form below to send a clear message with your topic, details and deadline."
            />
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section-space pb-20">
        <SectionHeading
          eyebrow="Order request"
          title="A practical order form for print settings and file selection."
          description="Customers can choose paper size, print mode, copies and finishing, then open a ready-made WhatsApp order message with those details."
        />
        <div className="mt-10">
          <OrderRequestForm />
        </div>
      </section>
    </>
  );
}
