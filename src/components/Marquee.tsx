import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  slow?: boolean;
  speed?: number;
  className?: string;
}

// Pure-CSS infinite marquee. Content is duplicated internally for a seamless
// loop, so pass a single, repeated set of items.
export function Marquee({
  children,
  reverse = false,
  slow = false,
  speed,
  className,
}: MarqueeProps) {
  return (
    <div className={cn("marquee-mask overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max items-center",
          "animate-marquee",
          reverse && "animate-marquee-reverse",
          slow && "[--marquee-speed:48s]",
        )}
        style={speed ? ({ "--marquee-speed": `${speed}s` } as CSSProperties) : undefined}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
