"use client";

import type { CSSProperties } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

interface RevealWordsProps {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
}

// Splits a string into words and reveals them one by one from below.
export function RevealWords({
  text,
  className,
  delay = 0,
  step = 80,
}: RevealWordsProps) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const words = text.split(" ");

  return (
    <span
      ref={ref}
      data-reveal-words
      className={cn("block", inView && "is-in", className)}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="reveal-word" aria-hidden="true">
          <span
            className="reveal-word-inner"
            style={{ transitionDelay: `${delay + i * step}ms` } as CSSProperties}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : null}
          </span>
        </span>
      ))}
    </span>
  );
}
