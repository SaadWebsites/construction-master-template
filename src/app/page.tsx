import type { Metadata } from "next";
import {
  site,
  services,
  industries,
  testimonials,
  certifications,
  featuredProject,
} from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { AppointmentForm } from "@/components/AppointmentForm";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { Stats } from "@/components/Stats";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectFilter } from "@/components/ProjectFilter";
import { TestimonialScroller } from "@/components/TestimonialScroller";
import { Timeline } from "@/components/Timeline";
import { BeforeDuringAfter } from "@/components/BeforeDuringAfter";
import { CTASection } from "@/components/CTASection";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { RevealImage } from "@/components/RevealImage";
import { RevealWords } from "@/components/RevealWords";
import { CountUp } from "@/components/CountUp";
import { Icon, type IconName } from "@/components/Icon";

export const metadata: Metadata = {
  title: `${site.businessName} — ${site.tagline}`,
  description: site.description,
};

const whyChooseUs = [
  {
    icon: "clock" as IconName,
    value: site.completionRate,
    suffix: "%",
    label: "On-Time Delivery",
    text: "of our projects finish on or ahead of schedule.",
  },
  {
    icon: "award" as IconName,
    value: site.projectsCompleted,
    suffix: "+",
    label: "Projects Completed",
    text: "from office towers to custom homes — a track record that speaks.",
  },
  {
    icon: "shield" as IconName,
    value: 100,
    suffix: "%",
    label: "Licensed & Insured",
    text: "fully licensed, bonded, and insured on every single job site.",
  },
  {
    icon: "users" as IconName,
    value: 1,
    suffix: "",
    label: "Dedicated Project Manager",
    text: "one accountable manager and one team on every project.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ============ 1 — HERO ============ */}
      <section className="noise relative flex min-h-[94vh] items-center overflow-hidden bg-coal text-white">
        {/* Slow crossfade slideshow with focus-in effect */}
        <HeroSlideshow />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent" />
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[140px]"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="max-w-2xl lg:col-span-7">
              <Reveal variant="fade-up">
                <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                  <span className="inline-block h-px w-10 bg-accent" aria-hidden="true" />
                  {site.yearsExperience} Years of Construction Excellence
                </p>
              </Reveal>

              <h1 className="font-display font-black uppercase leading-[0.96] tracking-tight drop-shadow-[0_6px_28px_rgba(0,0,0,0.6)]">
                <RevealWords
                  text="Built With"
                  delay={100}
                  step={90}
                  className="block text-[clamp(2.75rem,8vw,5.5rem)] text-white"
                />
                <span className="block">
                  <RevealWords
                    text="Precision."
                    delay={280}
                    step={90}
                    className="font-serif text-gradient-accent text-[clamp(3.2rem,9.5vw,6.5rem)] lowercase italic leading-[0.9] tracking-normal"
                  />
                </span>
                <RevealWords
                  text="Delivered With Confidence."
                  delay={520}
                  step={70}
                  className="mt-4 block text-sm font-extrabold uppercase tracking-[0.14em] text-white sm:text-xl lg:text-2xl"
                />
              </h1>

              <Reveal variant="fade-up" delay={700}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  {site.description} We plan, build, and deliver commercial,
                  residential, and industrial projects on time and on budget.
                </p>
              </Reveal>

              <Reveal variant="fade-up" delay={820}>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <Button href="/quote/" size="lg" icon="arrowRight">
                    Request a Quote
                  </Button>
                  <Button
                    href="/projects/"
                    size="lg"
                    variant="light"
                  >
                    View Projects
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Appointment booking form */}
            <div id="appointment" className="scroll-mt-28 lg:col-span-5">
              <Reveal variant="fade-right" delay={550}>
                <AppointmentForm />
              </Reveal>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 lg:flex">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
            Scroll
          </span>
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2">
            <span className="animate-scroll-dot h-2 w-1 rounded-full bg-accent" />
          </span>
        </div>
      </section>

      {/* Marquee strip */}
      <div className="border-y border-white/10 bg-coal text-white">
        <Marquee speed={30} className="py-4">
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

      {/* ============ 2 — TRUST / STATS ============ */}
      <Stats />

      {/* ============ 3 — FEATURED PROJECT ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal variant="fade-right" className="relative">
              <RevealImage
                src={featuredProject.image}
                alt={featuredProject.title}
                className="aspect-[4/3] rounded-2xl"
              />
              <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 font-display text-xs font-bold uppercase tracking-widest text-coal">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-coal" />
                Featured Project
              </span>
              <div className="animate-float-slow absolute -bottom-6 -right-4 hidden rounded-xl border border-line bg-white px-5 py-4 shadow-xl sm:block">
                <p className="font-display text-3xl font-black text-charcoal">
                  <CountUp value={site.projectsCompleted} suffix="+" />
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted">
                  Projects delivered
                </p>
              </div>
            </Reveal>

            <div>
              <SectionHeading eyebrow="Featured Project" title={featuredProject.title} />
              <Reveal variant="fade-up" delay={200}>
                <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                  {featuredProject.shortDescription}
                </p>
              </Reveal>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
                {[
                  { label: "Location", value: featuredProject.location },
                  { label: "Project Type", value: featuredProject.category },
                  { label: "Project Size", value: featuredProject.size },
                  { label: "Duration", value: featuredProject.duration },
                ].map((item, i) => (
                  <Reveal
                    key={item.label}
                    variant="fade-up"
                    delay={250 + i * 90}
                    className="bg-white"
                  >
                    <div className="group p-5 transition-colors duration-300 hover:bg-accent-soft">
                      <dt className="text-xs font-bold uppercase tracking-widest text-accent">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-semibold text-charcoal">
                        {item.value}
                      </dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
              <Reveal variant="fade-up" delay={650}>
                <Button
                  href={`/projects/${featuredProject.slug}/`}
                  className="mt-9"
                  size="lg"
                  icon="arrowRight"
                >
                  View Project
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4 — SERVICES ============ */}
      <section className="bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What We Do"
              title="Our Services"
              description="Six core disciplines under one accountable team — from ground-up builds to precision renovations."
            />
            <Reveal variant="fade-left" delay={150}>
              <Button
                href="/services/"
                variant="outline"
                icon="arrowRight"
                className="shrink-0"
              >
                All Services
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5 — PROJECT PORTFOLIO ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Our Work"
            title="Project Portfolio"
            description="A selection of commercial, residential, renovation, and industrial projects delivered by our team."
            align="center"
          />
          <Reveal variant="fade-up" delay={200}>
            <div className="mt-12">
              <ProjectFilter />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 6 — CASE STUDY PREVIEW ============ */}
      <section className="noise relative overflow-hidden bg-charcoal text-white">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            dark
            eyebrow="Case Study"
            title={featuredProject.title}
            description={`${featuredProject.category} — ${featuredProject.location}`}
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div className="grid gap-10">
              {[
                {
                  icon: "target" as IconName,
                  title: "The Challenge",
                  body: featuredProject.challenge,
                },
                {
                  icon: "layers" as IconName,
                  title: "Our Approach",
                  body: featuredProject.approach,
                },
                {
                  icon: "check" as IconName,
                  title: "The Result",
                  body: featuredProject.result,
                },
              ].map((block, i) => (
                <Reveal key={block.title} variant="fade-left" delay={i * 130}>
                  <div className="group flex gap-5 border-l-2 border-white/10 pl-6 transition-colors duration-300 hover:border-accent">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-coal">
                      <Icon name={block.icon} size={22} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-extrabold uppercase tracking-wide">
                        {block.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                        {block.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="flex flex-col">
              <Reveal variant="fade-right">
                <RevealImage
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="aspect-[16/11] rounded-2xl"
                />
              </Reveal>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {featuredProject.stats.map((stat, i) => (
                  <Reveal key={stat.label} variant="zoom" delay={i * 110}>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent/60">
                      <dd className="font-display text-lg font-black text-accent sm:text-2xl">
                        {stat.value}
                      </dd>
                      <dt className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-white/60 sm:text-xs">
                        {stat.label}
                      </dt>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal variant="fade-up" delay={300}>
                <p className="mt-3 text-right text-[10px] uppercase tracking-widest text-white/40">
                  Demo figures
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 7 — BEFORE / DURING / AFTER ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Project Journey"
            title="From Site to Finished"
            description="The same project through three stages — before, during, and after."
            align="center"
          />
          <div className="mt-14">
            <BeforeDuringAfter project={featuredProject} />
          </div>
        </div>
      </section>

      {/* ============ 8 — INDUSTRIES ============ */}
      <section className="bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Built for Your Industry"
            description="Sector expertise that shows up in codes met, timelines kept, and operations that never stop."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => (
              <Reveal key={industry.slug} variant="zoom" delay={(i % 3) * 120}>
                <a
                  href="/industries/"
                  className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-coal"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={industry.image}
                    alt={industry.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-coal opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Icon name="arrowRight" size={18} className="btn-arrow" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
                      {industry.title}
                    </h3>
                    <div className="grid grid-rows-[0fr] transition-all duration-400 group-hover:grid-rows-[1fr]">
                      <p className="overflow-hidden">
                        <span className="line-clamp-2 block pt-2 text-sm text-white/70">
                          {industry.short}
                        </span>
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
                      Explore
                      <Icon name="arrowRight" size={15} />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 9 — OUR PROCESS ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="How We Work"
            title="Our Process"
            description="A proven five-step path from first conversation to final walkthrough."
            align="center"
          />
          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      {/* ============ 10 — WHY CHOOSE US ============ */}
      <section className="noise relative overflow-hidden bg-charcoal text-white">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            dark
            eyebrow="Why Choose Us"
            title="Proof, Not Promises"
            description="We measure ourselves the way you do — in on-time delivery, completed projects, and safety."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.label} variant="fade-up" delay={i * 110} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60">
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 -top-6 font-display text-7xl font-black text-white/5 transition-colors duration-300 group-hover:text-accent/10"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-coal transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon name={item.icon} size={24} />
                  </span>
                  <p className="mt-6 font-display text-4xl font-black text-white">
                    <CountUp value={item.value} suffix={item.suffix} />
                  </p>
                  <h3 className="mt-2 font-display text-sm font-extrabold uppercase tracking-widest text-accent">
                    {item.label}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 11 — TESTIMONIALS ============ */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Client Feedback"
            title="What Clients Say"
            description="Owners, developers, and operators on what it's like to build with us."
            align="center"
          />
          <div className="mt-14">
            <TestimonialScroller testimonials={testimonials} />
          </div>
        </div>
      </section>

      {/* ============ 12 — CERTIFICATIONS / TRUST ============ */}
      <section className="bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Certifications & Trust"
            title="Licensed, Insured, Committed"
            description="The credentials that back our work."
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, i) => (
              <Reveal key={cert} variant="fade-up" delay={(i % 3) * 110} className="h-full">
                <li className="group flex h-full items-start gap-4 rounded-xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_20px_40px_-24px_rgba(23,24,26,0.3)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-coal">
                    <Icon name="shield" size={24} />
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
