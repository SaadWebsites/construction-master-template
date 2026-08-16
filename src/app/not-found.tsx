import { site } from "@/data/site";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { RevealWords } from "@/components/RevealWords";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="noise relative overflow-hidden bg-white">
      <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-32 text-center sm:px-6 lg:px-8">
        <Reveal variant="zoom">
          <p className="font-display text-8xl font-black tracking-tight text-charcoal sm:text-9xl">
            <span className="text-gradient-accent font-serif lowercase italic">
              4
            </span>
            0
            <span className="text-gradient-accent font-serif lowercase italic">
              4
            </span>
          </p>
        </Reveal>
        <Reveal variant="fade-up" delay={150}>
          <h1 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-charcoal sm:text-4xl">
            <RevealWords text="Page Not Found" />
          </h1>
        </Reveal>
        <Reveal variant="fade-up" delay={280}>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
            Let&apos;s get you back to {site.businessName}.
          </p>
        </Reveal>
        <Reveal variant="fade-up" delay={400}>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="/" icon="arrowRight">
              Back to Home
            </Button>
            <Button href="/quote/" variant="outline">
              Request a Quote
            </Button>
          </div>
        </Reveal>
        <Reveal variant="fade-in" delay={520}>
          <p className="mt-10 flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
            <Icon name="mapPin" size={14} className="text-accent" />
            {site.address.city}, {site.address.state}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
