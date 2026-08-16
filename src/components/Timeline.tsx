import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";
import { FillBar } from "./FillBar";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We visit your site, hear your goals, and understand your budget and timeline.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Design, engineering, and feasibility come together in a buildable plan.",
  },
  {
    number: "03",
    title: "Proposal",
    description:
      "A transparent quote with scope, schedule, and guaranteed pricing.",
  },
  {
    number: "04",
    title: "Construction",
    description:
      "One accountable team builds your project with weekly progress updates.",
  },
  {
    number: "05",
    title: "Completion",
    description:
      "Final walkthrough, closeout documents, and warranty support.",
  },
];

export function Timeline() {
  return (
    <div className="relative">
      {/* Desktop connector line — draws itself */}
      <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden lg:block">
        <FillBar className="h-px w-full bg-line" />
      </div>
      <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
        {steps.map((step, i) => (
          <li key={step.number} className="relative flex gap-5 lg:block lg:gap-0">
            {i < steps.length - 1 ? (
              <div
                aria-hidden="true"
                className="absolute left-7 top-14 h-[calc(100%+1rem)] w-px bg-line lg:hidden"
              />
            ) : null}
            <Reveal
              variant="fade-up"
              delay={i * 130}
              className="flex gap-5 lg:block lg:gap-0"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-accent bg-white font-display text-lg font-extrabold text-accent transition-colors duration-300">
                {step.number}
              </span>
              <div className="lg:mt-6">
                <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-charcoal">
                  {step.title}
                </h3>
                <p className={cn("mt-2 text-sm leading-relaxed text-muted")}>
                  {step.description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
