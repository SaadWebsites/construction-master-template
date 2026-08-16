import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, site } from "@/data/site";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { BeforeDuringAfter } from "@/components/BeforeDuringAfter";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { RevealWords } from "@/components/RevealWords";
import { FillBar } from "@/components/FillBar";
import { CountUp } from "@/components/CountUp";
import { Icon, type IconName } from "@/components/Icon";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

const milestoneNames = [
  "Site Prep & Permits",
  "Foundations & Utilities",
  "Structural Framing",
  "Building Envelope",
  "Interiors & MEP",
  "Finishes & Closeout",
];

function buildTimeline(duration: string) {
  const months = Number.parseInt(duration.replace(/[^\d]/g, ""), 10) || 10;
  const per = months / milestoneNames.length;
  return milestoneNames.map((name, i) => ({
    name,
    weeks: Math.round(per * 4),
    label: `${Math.round(per * (i + 1))} mo`,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const timeline = buildTimeline(project.duration);
  const related = projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => (a.category === project.category ? -1 : 1) - (b.category === project.category ? -1 : 1))
    .slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="noise relative flex min-h-[72vh] items-end overflow-hidden bg-coal text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="animate-kenburns absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/30" />
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-40 sm:px-6 lg:px-8">
          <Reveal variant="fade-up">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
              <span className="inline-block h-px w-10 bg-accent" aria-hidden="true" />
              {project.category} Project
            </p>
          </Reveal>
          <h1 className="max-w-4xl font-display text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            <RevealWords text={project.title} delay={80} step={60} />
          </h1>
          <Reveal variant="fade-up" delay={400}>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold uppercase tracking-widest text-white/85">
              <span className="flex items-center gap-2">
                <Icon name="mapPin" size={16} className="text-accent" />
                {project.location}
              </span>
              <span>{project.size}</span>
              <span>{project.duration}</span>
              <span>Completed {project.completionDate}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SectionHeading eyebrow="Overview" title={project.title} />
              <Reveal variant="fade-up" delay={200}>
                <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                  {project.description}
                </p>
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: "target" as IconName, title: "The Challenge", body: project.challenge },
                  { icon: "layers" as IconName, title: "Our Approach", body: project.approach },
                ].map((block, i) => (
                  <Reveal key={block.title} variant="fade-up" delay={i * 130} className="h-full">
                    <div className="group h-full rounded-xl border border-line bg-smoke p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-white hover:shadow-lg">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-coal transition-transform duration-300 group-hover:-rotate-6">
                        <Icon name={block.icon} size={22} />
                      </span>
                      <h3 className="mt-5 font-display text-lg font-extrabold uppercase tracking-wide text-charcoal">
                        {block.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {block.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal variant="fade-left" className="lg:col-span-1">
              <dl className="grid h-fit grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
                {[
                  { label: "Category", value: project.category },
                  { label: "Location", value: project.location },
                  { label: "Project Size", value: project.size },
                  { label: "Duration", value: project.duration },
                  { label: "Completed", value: project.completionDate },
                  { label: "Client", value: project.testimonial?.author ?? site.businessName },
                ].map((item) => (
                  <div key={item.label} className="bg-white p-5 transition-colors duration-300 hover:bg-accent-soft">
                    <dt className="text-xs font-bold uppercase tracking-widest text-accent">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-charcoal">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECT TIMELINE */}
      <section className="bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Schedule"
            title="Project Timeline"
            description={`Illustrative milestone schedule for this ${project.duration} build.`}
          />
          <ol className="mt-14 space-y-5">
            {timeline.map((step, i) => (
              <Reveal key={step.name} variant="fade-up" delay={i * 90}>
                <li className="group rounded-xl border border-line bg-white p-5 transition-all duration-300 hover:border-accent/60 hover:shadow-lg">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <span className="font-display text-2xl font-black text-line transition-colors duration-300 group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                          {step.name}
                        </p>
                        <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-muted">
                          ~{step.weeks} weeks
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-smoke">
                        <FillBar
                          delay={200 + i * 90}
                          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-strong"
                          style={{ width: `${((i + 1) / timeline.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* BEFORE / DURING / AFTER */}
      <section className="noise relative overflow-hidden bg-charcoal text-white">
        <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            dark
            eyebrow="Progress"
            title="Before, During, After"
            description="One project, three stages."
          />
          <div className="mt-14">
            <BeforeDuringAfter project={project} />
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading eyebrow="Gallery" title="Project Photos" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {project.gallery.map((src, i) => (
              <Reveal key={i} variant="zoom" delay={(i % 2) * 130}>
                <figure className="group relative overflow-hidden rounded-xl bg-smoke">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${project.title} photo ${i + 1}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <figcaption className="absolute bottom-3 right-4 font-display text-4xl font-black text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:text-accent/60">
                    {String(i + 1).padStart(2, "0")}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Outcome" title="The Result" />
              <Reveal variant="fade-up" delay={200}>
                <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                  {project.result}
                </p>
              </Reveal>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.stats.map((stat, i) => {
                const numeric = Number.parseInt(stat.value.replace(/[^\d]/g, ""), 10);
                const suffix = stat.value.replace(/[\d,]/g, "");
                return (
                  <Reveal key={stat.label} variant="zoom" delay={i * 110} className="h-full">
                    <div className="flex h-full flex-col items-center justify-center rounded-xl border border-line bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg">
                      <dd className="font-display text-2xl font-black text-accent sm:text-3xl">
                        {Number.isNaN(numeric) ? (
                          stat.value
                        ) : (
                          <CountUp value={numeric} suffix={suffix} />
                        )}
                      </dd>
                      <dt className="mt-2 text-[10px] font-semibold uppercase tracking-widest text-muted sm:text-xs">
                        {stat.label}
                      </dt>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIAL */}
      {project.testimonial ? (
        <section className="noise relative overflow-hidden bg-charcoal text-white">
          <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
            <Reveal variant="zoom">
              <Icon name="quote" size={52} className="mx-auto text-accent" />
            </Reveal>
            <Reveal variant="blur" delay={120}>
              <blockquote className="mt-6 font-serif text-2xl font-medium italic leading-snug text-white sm:text-3xl">
                “{project.testimonial.quote}”
              </blockquote>
            </Reveal>
            <Reveal variant="fade-up" delay={260}>
              <p className="mt-8 font-display text-sm font-extrabold uppercase tracking-widest text-accent">
                {project.testimonial.author}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {project.testimonial.role}
              </p>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* RELATED PROJECTS */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading eyebrow="More Work" title="Related Projects" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} variant="fade-up" delay={(i % 3) * 110} className="h-full">
                <a
                  href={`/projects/${p.slug}/`}
                  className="group block h-full overflow-hidden rounded-xl bg-coal transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(23,24,26,0.4)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <div className="border border-t-0 border-line bg-white p-5 transition-colors duration-300 group-hover:border-accent/60">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">
                      {p.category}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-extrabold uppercase tracking-tight text-charcoal transition-colors group-hover:text-accent-strong">
                      {p.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted">
                      <Icon name="mapPin" size={13} className="text-accent" />
                      {p.location}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/projects/" variant="outline" icon="arrowRight">
              All Projects
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
