import type { Testimonial } from "@/data/site";
import { Marquee } from "./Marquee";
import { TestimonialCard } from "./TestimonialCard";

function Card({ t }: { t: Testimonial }) {
  return (
    <div className="w-[320px] shrink-0 px-3 sm:w-[400px]">
      <TestimonialCard testimonial={t} animate={false} />
    </div>
  );
}

export function TestimonialScroller({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const half = Math.ceil(testimonials.length / 2);
  const rowOne = testimonials.slice(0, half);
  const rowTwo = testimonials.slice(half);

  return (
    <div className="marquee-pause mt-14 space-y-6">
      <Marquee speed={36} className="marquee-pause">
        {rowOne.map((t) => (
          <Card key={t.name} t={t} />
        ))}
      </Marquee>
      <Marquee speed={36} reverse className="marquee-pause">
        {rowTwo.map((t) => (
          <Card key={t.name} t={t} />
        ))}
      </Marquee>
    </div>
  );
}
