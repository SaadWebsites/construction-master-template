"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 text-white transition-shadow duration-300",
        scrolled
          ? "bg-coal/95 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur"
          : "bg-coal/80 backdrop-blur",
      )}
    >
      {/* Utility top bar */}
      <div className="hidden border-b border-white/10 bg-coal text-white/70 lg:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-8 text-xs">
          <div className="flex items-center gap-6">
            <a
              href={site.phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Icon name="phone" size={14} className="text-accent" />
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Icon name="mail" size={14} className="text-accent" />
              {site.email}
            </a>
          </div>
          <p className="flex items-center gap-2 uppercase tracking-[0.2em]">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Licensed &amp; Insured — Free Estimates
          </p>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8",
          scrolled && "h-16",
          "transition-all duration-300",
        )}
      >
        <Logo dark />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "nav-link font-display text-sm font-bold uppercase tracking-widest transition-colors hover:text-accent",
                    isActive(item.href) ? "is-active text-accent" : "text-white/80",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/#appointment"
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="calendar" size={16} className="text-accent" />
            Book Appointment
          </Link>
          <Link
            href="/quote/"
            className="btn-shine group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-coal transition-colors hover:bg-accent-strong"
          >
            Request a Quote
            <Icon
              name="arrowRight"
              size={18}
              className="btn-arrow transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-accent hover:text-accent lg:hidden"
        >
          <Icon
            name={open ? "close" : "menu"}
            size={24}
            className={cn("transition-transform duration-300", open && "rotate-90")}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile"
            className="border-t border-white/10 bg-coal px-4 pb-8 pt-2"
          >
            <ul className="flex flex-col">
              {site.nav.map((item, i) => (
                <li
                  key={item.href}
                  className="border-b border-white/10 last:border-b-0"
                  style={{
                    transition: `opacity 0.3s ease ${i * 50}ms, transform 0.3s ease ${i * 50}ms`,
                    opacity: open ? 1 : 0,
                    transform: open ? "translateX(0)" : "translateX(-14px)",
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-base font-bold uppercase tracking-widest text-white/90 transition-colors hover:text-accent"
                  >
                    {item.label}
                    <Icon name="chevronRight" size={18} className="text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
            <div
              className="mt-6 flex flex-col gap-3"
              style={{
                transition: "opacity 0.4s ease 0.3s, transform 0.4s ease 0.3s",
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(10px)",
              }}
            >
              <Link
                href="/#appointment"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-4 font-display text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-accent hover:text-accent"
              >
                <Icon name="calendar" size={16} className="text-accent" />
                Book Appointment
              </Link>
              <Link
                href="/quote/"
                onClick={() => setOpen(false)}
                className="btn-shine flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-4 font-display text-sm font-bold uppercase tracking-widest text-coal"
              >
                Request a Quote
                <Icon name="arrowRight" size={18} />
              </Link>
              <a
                href={site.phoneHref}
                className="flex items-center justify-center gap-2 border border-white/25 px-6 py-4 font-display text-sm font-bold uppercase tracking-widest text-white"
              >
                <Icon name="phone" size={18} className="text-accent" />
                {site.phone}
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
