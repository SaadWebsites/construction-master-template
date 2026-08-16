import type { Testimonial } from "@/data/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function TestimonialCard({
  testimonial,
  index = 0,
  animate = true,
}: {
  testimonial: Testimonial;
  index?: number;
  animate?: boolean;
}) {
  if (!animate) {
    return <TestimonialCardInner testimonial={testimonial} />;
  }
  return (
    <Reveal variant="fade-up" delay={(index % 3) * 110} className="h-full">
      <TestimonialCardInner testimonial={testimonial} />
    </Reveal>
  );
}

function TestimonialCardInner({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_50px_-24px_rgba(23,24,26,0.35)]">
      <Icon
        name="quote"
        size={44}
        className="absolute -right-2 -top-2 text-accent/10 transition-colors duration-300 group-hover:text-accent/25"
      />
      <div
        className="flex gap-1 text-accent"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Icon
            key={i}
            name="star"
            size={16}
            className={i < testimonial.rating ? "text-accent" : "text-line"}
          />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-charcoal sm:text-base">
        <span className="font-serif italic text-accent">“</span>
        {testimonial.quote}
        <span className="font-serif italic text-accent">”</span>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-line pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal font-display text-sm font-extrabold text-accent">
          {testimonial.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </span>
        <div>
          <p className="font-display text-base font-extrabold uppercase tracking-wide text-charcoal">
            {testimonial.name}
          </p>
          <p className="mt-0.5 text-sm text-muted">
            {testimonial.company} — {testimonial.location}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
