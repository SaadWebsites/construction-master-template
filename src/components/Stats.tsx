import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";

interface StatsProps {
  dark?: boolean;
}

export function Stats({ dark = false }: StatsProps) {
  const stats = [
    {
      value: site.yearsExperience,
      suffix: "+",
      label: "Years Experience",
      sub: "delivering projects since day one",
    },
    {
      value: site.projectsCompleted,
      suffix: "+",
      label: "Projects Completed",
      sub: "commercial, residential & industrial",
    },
    {
      value: site.completionRate,
      suffix: "%",
      label: "On-Time Completion",
      sub: "on or ahead of the agreed schedule",
    },
  ];

  return (
    <section
      className={cn(
        "relative border-b border-line",
        dark ? "bg-charcoal" : "bg-white",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-20">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            variant="fade-up"
            delay={i * 120}
            className="px-2 py-4 text-center sm:px-6"
          >
            <p
              className={cn(
                "font-display text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl",
                dark ? "text-white" : "text-charcoal",
              )}
            >
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 font-display text-xs font-bold uppercase tracking-widest text-accent sm:text-sm">
              {s.label}
            </p>
            <p
              className={cn(
                "mt-1 hidden text-xs sm:block",
                dark ? "text-white/50" : "text-muted",
              )}
            >
              {s.sub}
            </p>
          </Reveal>
        ))}

        <Reveal variant="fade-up" delay={360} className="px-2 py-4 text-center sm:px-6">
          <span
            className={cn(
              "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-coal animate-ping-accent sm:h-16 sm:w-16",
            )}
          >
            <Icon name="shield" size={30} />
          </span>
          <p className="mt-3 font-display text-xs font-bold uppercase tracking-widest text-accent sm:text-sm">
            Licensed &amp; Insured
          </p>
          <p
            className={cn(
              "mt-1 hidden text-xs sm:block",
              dark ? "text-white/50" : "text-muted",
            )}
          >
            fully bonded on every job site
          </p>
        </Reveal>
      </div>
    </section>
  );
}
