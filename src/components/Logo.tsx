import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  dark?: boolean;
  className?: string;
}

export function Logo({ dark = false, className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label={`${site.businessName} — home`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-accent font-display text-lg font-extrabold tracking-tight text-coal transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-accent-strong">
        {site.logoMark}
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-display text-lg font-extrabold uppercase tracking-wide transition-colors",
            dark ? "text-white group-hover:text-accent" : "text-charcoal group-hover:text-accent-strong",
          )}
        >
          {site.shortName}
        </span>
        <span
          className={cn(
            "text-[11px] font-medium uppercase tracking-[0.2em]",
            dark ? "text-white/60" : "text-muted",
          )}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
