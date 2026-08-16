import type { Project } from "@/data/site";
import { Reveal } from "./Reveal";

export function BeforeDuringAfter({ project }: { project: Project }) {
  const stages = [
    {
      label: "Before",
      image: project.before,
      treatment: "grayscale brightness-90 contrast-110",
    },
    {
      label: "During",
      image: project.during,
      treatment: "brightness-95",
    },
    { label: "After", image: project.after, treatment: "" },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {stages.map((stage, i) => (
        <Reveal key={stage.label} variant="zoom" delay={i * 140}>
          <figure className="group relative overflow-hidden rounded-xl bg-coal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={stage.image}
              alt={`${project.title} — ${stage.label.toLowerCase()}`}
              loading="lazy"
              className={`aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110 ${stage.treatment}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <figcaption className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-coal/90 px-4 py-1.5 font-display text-xs font-extrabold uppercase tracking-widest text-white backdrop-blur">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
              {stage.label}
            </figcaption>
            <span
              aria-hidden="true"
              className="absolute bottom-3 right-4 font-display text-4xl font-black text-white/15 transition-all duration-300 group-hover:-translate-y-1 group-hover:text-accent/50"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
