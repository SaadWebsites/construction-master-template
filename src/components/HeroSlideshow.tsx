"use client";

import { useEffect, useState } from "react";
import { img } from "@/data/site";
import { cn } from "@/lib/cn";

const IMAGES = [
  "1503387762-592deb58ef4e",
  "1516156008625-3a9d6067fab5",
  "1504307651254-35680f356dfd",
  "1568605114967-8130f3a36994",
];

const INTERVAL_MS = 6000;

// Slow hero slideshow: images crossfade into each other while the incoming
// image settles from a soft blur into sharp focus. Pauses on reduced motion.
export function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % IMAGES.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {IMAGES.map((id, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={id}
          src={img(id, 1920, 1080, "center")}
          alt=""
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-[2200ms] ease-in-out",
            i === active
              ? "focus-zoom opacity-100"
              : "scale-105 opacity-0 blur-[4px]",
          )}
        />
      ))}
    </div>
  );
}
