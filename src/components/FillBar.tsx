"use client";

import type { CSSProperties } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

interface FillBarProps {
  className?: string;
  delay?: number;
  style?: CSSProperties;
}

// Horizontal/vertical bar that draws itself (scaleX) when scrolled into view.
export function FillBar({ className, delay = 0, style }: FillBarProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div
      ref={ref}
      data-fill-bar
      className={cn("origin-left", inView && "is-in", className)}
      style={{ transitionDelay: `${delay}ms`, ...style } as CSSProperties}
    />
  );
}
