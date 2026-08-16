import type { Metadata } from "next";
import { services, site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { RevealImage } from "@/components/RevealImage";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Services",
  description: `Construction services from ${site.businessName}: general contracting, commercial and residential construction, renovations, design-build, and concrete work.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Construction Services"
        description="Six core disciplines, one accountable team. Every service is delivered with a dedicated project manager, transparent pricing, and a guaranteed schedule."
      />

      {/* Quick index */}
      <section className="border-b border-line bg-white">
        <Reveal variant="fade-up">
          <nav aria-label="Service index" className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-8 gap-y-2 px-4 py-6 sm:px-6 lg:px-8">
            {services.map((service, i) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
              >
                <span className="font-display text-xs font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="nav-link">{service.title}</span>
              </a>
            ))}
          </nav>
        </Reveal>
      </section>

      <div className="mx-auto max-w-7xl space-y-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
        {services.map((service, index) => (
          <section
            key={service.slug}
            id={service.slug}
            className="grid scroll-mt-32 items-start gap-12 lg:grid-cols-2"
          >
            <Reveal
              variant={index % 2 === 1 ? "fade-left" : "fade-right"}
              className={index % 2 === 1 ? "lg:order-2" : ""}
            >
              <RevealImage
                src={service.image}
                alt={service.title}
                className="aspect-[4/3] rounded-2xl"
              />
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
                <Icon name="mapPin" size={14} className="text-accent" />
                Typical: {service.projectTypes[0]}
              </span>
            </Reveal>

            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <Reveal variant="fade-up">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">
                  <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
                  Service {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-charcoal sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                  {service.description}
                </p>
              </Reveal>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <Reveal variant="fade-up" delay={150}>
                  <div>
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                      What&apos;s Included
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-muted">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                            <Icon name="check" size={12} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
                <Reveal variant="fade-up" delay={250}>
                  <div>
                    <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                      Typical Project Types
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.projectTypes.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-muted">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                            <Icon name="wrench" size={12} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>

              <Reveal variant="fade-up" delay={350}>
                <Button href="/quote/" className="mt-9" icon="arrowRight">
                  Request a Quote
                </Button>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* Marquee */}
      <div className="border-y border-white/10 bg-coal text-white">
        <Marquee reverse speed={30} className="py-4">
          {services.map((s) => (
            <span
              key={s.slug}
              className="flex items-center gap-6 pr-6 font-display text-sm font-bold uppercase tracking-[0.25em] text-white/40"
            >
              {s.title}
              <Icon name="plus" size={14} className="text-accent" />
            </span>
          ))}
        </Marquee>
      </div>

      <CTASection />
    </>
  );
}
