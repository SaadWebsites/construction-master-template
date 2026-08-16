import type { Metadata } from "next";
import { site, teamMembers, certifications, img } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Stats } from "@/components/Stats";
import { SectionHeading } from "@/components/SectionHeading";
import { TeamCard } from "@/components/TeamCard";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { RevealImage } from "@/components/RevealImage";
import { CountUp } from "@/components/CountUp";
import { Icon, type IconName } from "@/components/Icon";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.businessName}: ${site.yearsExperience} years of construction experience, our team, safety program, and what clients choose us for.`,
};

const values = [
  {
    icon: "target" as IconName,
    title: "Precision",
    text: "Clear scope, exacting standards, and detailed schedules on every project — no exceptions.",
  },
  {
    icon: "shield" as IconName,
    title: "Safety",
    text: "A documented safety program and zero-tolerance policy for shortcuts on our job sites.",
  },
  {
    icon: "check" as IconName,
    title: "Transparency",
    text: "Open books, weekly updates, and honest answers — including when the news isn't perfect.",
  },
  {
    icon: "users" as IconName,
    title: "Accountability",
    text: "One dedicated project manager owns your build from day one to final walkthrough.",
  },
];

const safetyItems = [
  "Daily pre-task safety planning",
  "Weekly site safety audits",
  "Certified safety manager on staff",
  "Zero-lost-time incident targets",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built on Trust, Delivered by People"
        description={`${site.businessName} was founded on a simple idea: construction should be accountable, transparent, and well-crafted. ${site.yearsExperience} years later, that's still the standard.`}
      />

      {/* Story */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal variant="fade-right" className="relative">
              <RevealImage
                src={img("1541888946425-d81bb19240f5", 1200, 900, "center")}
                alt="Northgate Build Co. team reviewing plans"
                className="aspect-[4/3] rounded-2xl"
              />
              <div className="animate-float-slow absolute -bottom-6 -right-4 hidden rounded-xl border border-line bg-white px-5 py-4 shadow-xl sm:block">
                <p className="font-display text-3xl font-black text-charcoal">
                  <CountUp value={site.yearsExperience} suffix="+" />
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted">
                  Years building
                </p>
              </div>
            </Reveal>
            <div>
              <SectionHeading eyebrow="Our Story" title="Company Story" />
              <Reveal variant="fade-up" delay={200}>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                  <p>
                    {site.businessName} started with a single job site, a small
                    crew, and a reputation to protect. We grew one project at a
                    time — on the strength of owners who appreciated straight
                    answers and on-time handovers.
                  </p>
                  <p>
                    Today we deliver commercial, residential, and industrial
                    projects with an in-house team of estimators,
                    superintendents, and project managers — plus a vetted
                    network of trade partners. Our mission is unchanged: build
                    it right, build it safe, and deliver it when we said we
                    would.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / values */}
      <section className="bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Mission & Values"
            description="The standards that govern every estimate, every pour, and every walkthrough."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} variant="fade-up" delay={i * 110} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_50px_-24px_rgba(23,24,26,0.35)]">
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 -top-6 font-display text-7xl font-black text-line/60 transition-colors duration-300 group-hover:text-accent/20"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-coal transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon name={value.icon} size={24} />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-extrabold uppercase tracking-tight text-charcoal transition-colors group-hover:text-accent-strong">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {value.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <Stats />

      {/* Team */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Leadership"
            title="Meet the Team"
            description="The people who carry your project from first call to final walkthrough."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="noise relative overflow-hidden bg-charcoal text-white">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                dark
                eyebrow="Safety"
                title="Safety Is Non-Negotiable"
              />
              <Reveal variant="fade-up" delay={200}>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-white/70">
                  <p>
                    Every job site operates under a documented safety program
                    with daily pre-task planning, toolbox talks, and regular
                    audits. Every employee and subcontractor is trained before
                    they step on site.
                  </p>
                  <p>
                    Our goal is simple: everyone goes home the way they came. A
                    strong safety record isn&apos;t just good practice — it&apos;s
                    good construction.
                  </p>
                </div>
              </Reveal>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {safetyItems.map((item, i) => (
                <Reveal key={item} variant="zoom" delay={i * 100} className="h-full">
                  <li className="group flex h-full items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5 text-sm text-white/80 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                    <Icon
                      name="shield"
                      size={20}
                      className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-hover:-rotate-6"
                    />
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications & Licenses"
            description="The formal credentials behind our work."
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, i) => (
              <Reveal key={cert} variant="fade-up" delay={(i % 3) * 110} className="h-full">
                <li className="group flex h-full items-start gap-4 rounded-xl border border-line bg-smoke p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-white hover:shadow-lg">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-coal">
                    <Icon name="award" size={24} />
                  </span>
                  <div>
                    <p className="font-semibold text-charcoal">{cert}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-muted">
                      Demo placeholder
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
