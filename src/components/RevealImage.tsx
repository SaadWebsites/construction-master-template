"use client";

import type { CSSProperties } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  style?: CSSProperties;
}

// Wrapper that clips its inner image and scales it out as it enters view.
export function RevealImage({
  src,
  alt,
  className,
  imgClassName,
  eager = false,
  style,
}: RevealImageProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal-img
      className={cn("overflow-hidden", inView && "is-in", className)}
      style={style}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}
