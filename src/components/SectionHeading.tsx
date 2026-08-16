import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";
import { RevealWords } from "./RevealWords";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  // Wrap the whole block in a scroll reveal
  reveal?: boolean;
}

function Eyebrow({
  text,
  align,
  dark,
}: {
  text: string;
  align: "left" | "center";
  dark: boolean;
}) {
  return (
    <span
      className={cn(
        "mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em]",
        align === "center" && "justify-center",
      )}
    >
      <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
      <span className={dark ? "text-accent" : "text-accent-strong"}>{text}</span>
      {align === "center" && (
        <span className="inline-block h-px w-8 bg-accent" aria-hidden="true" />
      )}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
  reveal = true,
}: SectionHeadingProps) {
  const content = (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow text={eyebrow} align={align} dark={dark} /> : null}
      <h2
        className={cn(
          "font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl",
          dark ? "text-white" : "text-charcoal",
        )}
      >
        <RevealWords text={title} step={70} />
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-white/70" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );

  if (!reveal) return content;

  return (
    <Reveal variant={align === "center" ? "blur" : "fade-up"}>{content}</Reveal>
  );
}
