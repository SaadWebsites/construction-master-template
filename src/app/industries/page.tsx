import type { Metadata } from "next";
import { industries, projects, site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { RevealImage } from "@/components/RevealImage";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Industries",
  description: `Industries served by ${site.businessName}: commercial, residential, healthcare, retail, hospitality, and industrial construction.`,
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industries We Serve"
        description="Sector-specific experience means codes are met the first time, timelines hold, and your operations keep running through construction."
      />

      <div className="mx-auto max-w-7xl space-y-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
        {industries.map((industry, index) => {
          const relatedProjects = projects.filter((p) =>
            industry.projectSlugs.includes(p.slug),
          );
          const relatedServices = industry.services;

          return (
            <section
              key={industry.slug}
              id={industry.slug}
              className="grid scroll-mt-32 items-start gap-12 lg:grid-cols-2"
            >
              <Reveal
                variant={index % 2 === 1 ? "fade-left" : "fade-right"}
                className={index % 2 === 1 ? "lg:order-2" : ""}
              >
                <RevealImage
                  src={industry.image}
                  alt={industry.title}
                  className="aspect-[4/3] rounded-2xl"
                />
              </Reveal>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <Reveal variant="fade-up">
                  <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">
                    <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
                    Industry {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-charcoal sm:text-4xl">
                    {industry.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                    {industry.description}
                  </p>
                </Reveal>

                <Reveal variant="fade-up" delay={150}>
                  <div className="mt-7">
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                      Relevant Services
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {relatedServices.map((service) => (
                        <li key={service}>
                          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            {service}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                {relatedProjects.length > 0 ? (
                  <Reveal variant="fade-up" delay={250}>
                    <div className="mt-7">
                      <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                        Related Projects
                      </h3>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        {relatedProjects.map((p) => (
                          <a
                            key={p.slug}
                            href={`/projects/${p.slug}/`}
                            className="group block overflow-hidden rounded-xl bg-coal transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={p.image}
                              alt={p.title}
                              loading="lazy"
                              className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                            />
                            <div className="border border-t-0 border-line bg-white p-4 transition-colors duration-300 group-hover:border-accent/60">
                              <h4 className="font-display text-base font-extrabold uppercase tracking-tight text-charcoal transition-colors group-hover:text-accent-strong">
                                {p.title}
                              </h4>
                              <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                                <Icon name="mapPin" size={13} className="text-accent" />
                                {p.location}
                              </p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ) : null}

                <Reveal variant="fade-up" delay={350}>
                  <Button href="/quote/" className="mt-8" icon="arrowRight">
                    Request a Quote
                  </Button>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <div className="border-y border-white/10 bg-coal text-white">
        <Marquee speed={30} className="py-4">
          {industries.map((ind) => (
            <span
              key={ind.slug}
              className="flex items-center gap-6 pr-6 font-display text-sm font-bold uppercase tracking-[0.25em] text-white/40"
            >
              {ind.title}
              <Icon name="plus" size={14} className="text-accent" />
            </span>
          ))}
        </Marquee>
      </div>

      <CTASection />
    </>
  );
}
