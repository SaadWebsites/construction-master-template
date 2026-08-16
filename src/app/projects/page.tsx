import type { Metadata } from "next";
import { projects, site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ProjectFilter } from "@/components/ProjectFilter";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: `Project portfolio from ${site.businessName}: commercial, residential, renovation, and industrial construction work.`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our Projects"
        description="A selection of the commercial, residential, renovation, and industrial work we've delivered. Filter by category to explore."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal variant="fade-up">
            <ProjectFilter />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Reveal variant="fade-up">
            <p className="text-center text-sm text-muted">
              {projects.length} completed projects across{" "}
              {site.serviceAreas.length} service areas — and counting.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
