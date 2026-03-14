import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { business, processSteps, services, whatsappLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore APB services including banner printing, exam paper printing, document typing, wedding card printing, photocopy, lamination and book shop support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Professional print and book shop services for daily work and special occasions."
        description="APB combines everyday convenience with polished finishing so customers can handle academic, office, event and retail printing from one trusted shop."
      />

      <section className="section-space">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div key={service.slug} className="lift-card">
              <ServiceCard service={service} showDescription />
            </div>
          ))}
        </div>
      </section>

      <section className="section-space">
        <SectionHeading
          eyebrow="How it works"
          title="A clear process for schools, office teams and family customers."
          description="Simple steps reduce back and forth, speed up decisions and help customers send the right details the first time."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="surface-panel lift-card p-6">
              <div className="inline-flex rounded-full bg-[rgba(255,124,69,0.12)] px-3 py-1 text-sm font-semibold text-[var(--accent-strong)]">
                Step 0{index + 1}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space pb-20">
        <div className="surface-panel flex flex-col gap-6 px-8 py-10 md:px-12 md:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">Custom quote</p>
            <h2 className="mt-4 font-[family:var(--font-heading)] text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Need help choosing the right print option?
            </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
              Share your requirement, quantity and deadline. APB will recommend the best material, finish and turnaround for the job.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={whatsappLinks.general} target="_blank" rel="noreferrer" className="button-primary">
              Get a Service Quote
            </a>
            <Link href="/contact" className="button-secondary">
              Open Order Form
            </Link>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Service location: {business.address}
        </p>
      </section>
    </>
  );
}
