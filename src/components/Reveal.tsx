"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

type RevealVariant =
  | "fade-up"
  | "fade-in"
  | "fade-left"
  | "fade-right"
  | "zoom"
  | "blur"
  | "flip";

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

// Scroll-triggered reveal wrapper. Children are hidden until the element
// scrolls into view, then animated via CSS keyframes in globals.css.
export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className,
  style,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal={variant}
      className={cn(inView && "is-in", className)}
      style={{ "--delay": `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}
