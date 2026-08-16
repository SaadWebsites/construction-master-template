import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "btn-shine group inline-flex items-center justify-center gap-2 rounded-sm font-display font-bold uppercase tracking-widest transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-coal shadow-[0_10px_24px_-12px_rgba(217,154,43,0.7)] hover:bg-accent-strong hover:-translate-y-0.5 focus-visible:outline-accent",
  secondary:
    "bg-charcoal text-white hover:bg-accent hover:text-coal hover:-translate-y-0.5 focus-visible:outline-accent",
  outline:
    "border border-charcoal text-charcoal hover:border-accent hover:text-accent hover:-translate-y-0.5 focus-visible:outline-accent",
  ghost:
    "text-charcoal hover:text-accent focus-visible:outline-accent",
  light:
    "bg-white text-charcoal hover:bg-accent hover:text-coal hover:-translate-y-0.5 focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-sm md:text-base",
};

function iconRight(name?: IconName, size?: Size) {
  if (!name) return null;
  return (
    <Icon
      name={name}
      size={size === "lg" ? 20 : 18}
      className="btn-arrow shrink-0"
    />
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  className?: string;
  children: ReactNode;
}

interface LinkProps extends CommonProps {
  href: string;
  external?: boolean;
}

interface ButtonProps extends CommonProps {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
}

type Props = LinkProps | ButtonProps;

export function Button(props: Props) {
  const { variant = "primary", size = "md", icon, className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { href, external } = props as LinkProps;
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
          {iconRight(icon, size)}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {iconRight(icon, size)}
      </Link>
    );
  }

  const { type = "button", onClick } = props as ButtonProps;
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {iconRight(icon, size)}
    </button>
  );
}
