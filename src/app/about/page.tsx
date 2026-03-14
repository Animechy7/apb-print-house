import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { business, faqs, stats, values, whatsappLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about APB, a local printing and book shop brand focused on professional presentation, reliable turnaround and neighborhood convenience.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About APB"
        title="A local brand built around reliable print quality and practical daily service."
        description="APB is designed to feel approachable, professional and ready for everything from school paperwork to business banners and wedding invitations."
      />

      <section className="section-space">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="surface-panel p-8 md:p-10">
            <p className="eyebrow">Our story</p>
            <h2 className="mt-4 font-[family:var(--font-heading)] text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Built for the real print needs of the neighborhood.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-slate-600">
              <p>
                APB serves students, schools, offices, shop owners and families who need fast
                print support without compromising on clean presentation.
              </p>
              <p>
                The business brings together modern printing, document preparation and book shop
                convenience in one local location at {business.address}.
              </p>
              <p>
                Whether the job is a single laminated certificate or a full event print package,
                the goal is the same: make the work look polished and keep ordering simple.
              </p>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => (
              <article key={stat.value} className="surface-panel lift-card p-6">
                <p className="font-[family:var(--font-heading)] text-3xl font-semibold text-slate-950">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <SectionHeading
          eyebrow="Values"
          title="What guides the experience at APB."
          description="These values shape the visual quality, customer support and convenience across every order type."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <article key={value.title} className="surface-panel lift-card p-6">
              <h3 className="text-xl font-semibold text-slate-950">{value.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space pb-20">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface-panel p-8 md:p-10">
            <SectionHeading
              eyebrow="FAQs"
              title="Common questions customers ask before ordering."
              description="Simple answers help reduce uncertainty and move people toward a quote or order request."
            />
          </div>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details key={item.question} className="surface-panel group p-6">
                <summary className="cursor-pointer list-none text-lg font-semibold text-slate-950">
                  {item.question}
                </summary>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
            <div className="surface-panel flex flex-wrap gap-4 p-6">
              <a href={whatsappLinks.general} target="_blank" rel="noreferrer" className="button-primary">
                Ask on WhatsApp
              </a>
              <Link href="/contact" className="button-secondary">
                Contact APB
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
