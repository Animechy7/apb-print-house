import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PortfolioGrid } from "@/components/portfolio-grid";
import { PricingCard } from "@/components/pricing-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import {
  business,
  pricingHighlights,
  processSteps,
  services,
  stats,
  testimonials,
  whatsappLinks,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Home",
  description:
    `Professional banner printing, exam paper printing, document typing, wedding card printing and book shop services from ${business.name} in Kailali.`,
};

export default function HomePage() {
  const featuredServices = services.slice(0, 4);

  return (
    <>
      <section className="section-space pt-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8 animate-enter">
            <div>
              <p className="eyebrow">Modern print studio</p>
              <h1 className="mt-5 max-w-4xl text-balance font-[family:var(--font-heading)] text-5xl font-semibold tracking-tight text-slate-950 md:text-7xl">
                Professional printing, typing and book shop support for schools, offices and events.
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-9 text-slate-600">
                APB is built for real customer orders, from banner printing and exam paper batches
                to document typing, wedding cards, photocopy, lamination and daily stationery.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href={whatsappLinks.general} target="_blank" rel="noreferrer" className="button-primary">
                Order on WhatsApp
              </a>
              <Link href="/contact" className="button-secondary">
                Upload Files / Order Form
              </Link>
            </div>

            <p className="text-sm leading-7 text-slate-500">
              Fast local service, WhatsApp ordering and a file upload request form for custom print jobs.
            </p>

            <div className="surface-panel animate-enter grid gap-4 p-5 md:grid-cols-3" style={{ animationDelay: "90ms" }}>
              {stats.map((stat, index) => (
                <div
                  key={stat.value}
                  className={`min-w-0 ${index < stats.length - 1 ? "md:border-r md:border-slate-200/70 md:pr-4" : ""}`}
                >
                  <p className="font-[family:var(--font-heading)] text-xl font-semibold text-slate-950">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="surface-panel hero-banner animate-enter relative overflow-hidden p-6 md:p-8"
            style={{ animationDelay: "120ms" }}
          >
            <div className="hero-glow hero-glow-left" aria-hidden="true" />
            <div className="hero-glow hero-glow-right" aria-hidden="true" />
            <div className="orbital-ring" aria-hidden="true" />
            <div className="relative">
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.8rem] border border-white/70 bg-[linear-gradient(155deg,#fff7ef,#edf9f8)] shadow-[0_22px_45px_rgba(15,23,42,0.08)]">
                <Image
                  src="/images/hero-print-studio.svg"
                  alt="APB printing studio illustration"
                  fill
                  priority
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-x-4 bottom-4 z-10 rounded-[1.4rem] border border-white/75 bg-white/82 p-4 shadow-[0_18px_32px_rgba(15,23,42,0.1)] backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                    Everyday production flow
                  </p>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Upload, approve and collect</p>
                      <p className="mt-1 text-xs leading-6 text-slate-600">
                        Built for urgent document jobs, event print and repeat school orders.
                      </p>
                    </div>
                    <span className="rounded-full bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white">
                      Fast turnaround
                    </span>
                  </div>
                </div>
              </div>

              <div className="animated-float absolute bottom-5 left-5 rounded-[1.2rem] border border-white/60 bg-white/88 px-4 py-3 shadow-[0_18px_30px_rgba(15,23,42,0.08)]">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                  Same-day support
                </p>
                <p className="mt-1 text-sm text-slate-600">Quick help for urgent print and typing jobs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Services overview"
            title="The most requested APB services at a glance."
            description="Each service card includes a direct WhatsApp order button with an automated message so customers can start quickly."
          />
          <Link href="/services" className="button-secondary w-fit">
            View All Services
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="section-space">
        <SectionHeading
          eyebrow="Process"
          title="A simple printing workflow that feels clear for customers."
          description="Four clear steps help customers know what happens next without extra back and forth."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <article
              key={step.title}
              className="surface-panel feature-card animate-enter p-6"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="inline-flex rounded-full bg-slate-950 px-4 py-1.5 text-sm font-semibold text-white">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Work samples"
            title="A gallery that makes the print quality feel real."
            description="A quick look at the print quality and presentation customers can expect from APB."
          />
          <Link href="/portfolio" className="button-secondary w-fit">
            View Full Portfolio
          </Link>
        </div>
        <div className="mt-10">
          <PortfolioGrid limit={3} />
        </div>
      </section>

      <section className="section-space">
        <SectionHeading
          eyebrow="Testimonials"
          title="Social proof for schools, business owners and family customers."
          description="Short feedback that reinforces quality, speed and presentation."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} name={item.name} quote={item.quote} />
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Pricing highlights"
            title="Clear starting rates with room for custom quoting."
            description="Starting prices help customers understand the range before requesting a custom quote."
          />
          <Link href="/pricing" className="button-secondary w-fit">
            See Pricing Page
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pricingHighlights.map((plan, index) => (
            <PricingCard key={plan.name} {...plan} featured={index === 1} />
          ))}
        </div>
      </section>

      <section className="section-space pb-20">
        <div className="surface-panel hero-banner animate-enter relative overflow-hidden px-8 py-10 md:px-12 md:py-12">
          <div className="hero-glow hero-glow-left" aria-hidden="true" />
          <div className="hero-glow hero-glow-right" aria-hidden="true" />
          <div className="orbital-ring" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow">Ready to order?</p>
              <h2 className="mt-4 font-[family:var(--font-heading)] text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
                Send your next print job to APB and keep the process simple.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Visit us at {business.address}, call {business.phoneDisplay}, chat on WhatsApp or use the file upload order form for custom jobs.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="button-primary">
                Open Order Form
              </Link>
              <a href={whatsappLinks.general} target="_blank" rel="noreferrer" className="button-secondary">
                WhatsApp Contact
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
