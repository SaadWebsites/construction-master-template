import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { RevealWords } from "./RevealWords";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="noise relative overflow-hidden border-b border-white/10 bg-charcoal text-white">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal variant="fade-up">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            <span className="inline-block h-px w-10 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
        <h1 className="max-w-4xl font-display text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
          <RevealWords text={title} delay={80} step={70} />
        </h1>
        <Reveal
          variant="fade-up"
          delay={350}
          className="mt-6 h-px w-24 bg-gradient-to-r from-accent to-transparent"
        />
        {description ? (
          <Reveal variant="fade-up" delay={420}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
          </Reveal>
        ) : null}
        <Reveal variant="fade-in" delay={520}>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-widest text-white/40">
            <span>{site.businessName}</span>
            <span className="text-accent" aria-hidden="true">
              /
            </span>
            <span>{site.tagline}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
