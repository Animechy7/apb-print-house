import type { Metadata } from "next";

import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { SectionHeading } from "@/components/section-heading";
import { business } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    `Explore ${business.name} sample work including banners, exam paper batches, document packs, wedding invitations, lamination work and book shop presentation.`,
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work samples that show the quality, clarity and finish customers can expect."
        description="This gallery helps visitors trust the brand by showing polished, category-based examples of banners, school print, office documents and celebration stationery."
      />

      <section className="section-space">
        <PortfolioGrid />
      </section>

      <section className="section-space pb-20">
        <div className="surface-panel p-8 md:p-10">
          <SectionHeading
            eyebrow="Presentation first"
            title="Print should feel as good in person as it looks online."
            description="Each sample in this portfolio is arranged to highlight layout, readability, finishing and print confidence, whether the customer needs a daily copy job or a premium invitation suite."
          />
        </div>
      </section>
    </>
  );
}
