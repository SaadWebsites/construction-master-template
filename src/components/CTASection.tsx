import { site } from "@/data/site";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { RevealWords } from "./RevealWords";

export function CTASection() {
  return (
    <section className="noise relative overflow-hidden bg-charcoal text-white">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[140px]"
      />
      <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <Reveal variant="fade-up">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-accent">
            <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
            Request a Quote
            <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
          </p>
        </Reveal>
        <h2 className="font-display text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
          <RevealWords text="Ready to Start Your" delay={80} step={60} />
          <span className="block">
            <RevealWords
              text="Project?"
              delay={260}
              step={60}
              className="font-serif font-semibold lowercase tracking-normal text-gradient-accent italic"
            />
          </span>
        </h2>
        <Reveal variant="fade-up" delay={420}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            Tell us what you&apos;re building. We&apos;ll review your project and
            come back with a clear plan, timeline, and quote — usually within 48
            hours.
          </p>
        </Reveal>
        <Reveal variant="fade-up" delay={520}>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
        <Reveal variant="fade-up" delay={620}>
          <div className="mx-auto mt-12 grid max-w-2xl gap-4 sm:grid-cols-2">
            <a
              href={site.phoneHref}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-white/10"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-coal transition-transform duration-300 group-hover:-rotate-6">
                  <Icon name="phone" size={22} />
                </span>
                <span>
                  <span className="block font-display text-xs font-bold uppercase tracking-widest text-accent">
                    Call Us
                  </span>
                  <span className="mt-0.5 block text-base font-semibold text-white/90">
                    {site.phone}
                  </span>
                </span>
              </span>
              <Icon
                name="arrowRight"
                size={18}
                className="text-accent transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-white/10"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-coal transition-transform duration-300 group-hover:-rotate-6">
                  <Icon name="mail" size={22} />
                </span>
                <span>
                  <span className="block font-display text-xs font-bold uppercase tracking-widest text-accent">
                    Email Us
                  </span>
                  <span className="mt-0.5 block break-all text-base font-semibold text-white/90">
                    {site.email}
                  </span>
                </span>
              </span>
              <Icon
                name="arrowRight"
                size={18}
                className="text-accent transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
