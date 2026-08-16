import Link from "next/link";
import { site, services, industries } from "@/data/site";
import { Logo } from "./Logo";
import { Icon, type IconName } from "./Icon";
import { Marquee } from "./Marquee";
import { Reveal } from "./Reveal";

const socialIcons: Array<{ key: keyof typeof site.socialLinks; label: string; icon: IconName }> = [
  { key: "facebook", label: "Facebook", icon: "facebook" },
  { key: "instagram", label: "Instagram", icon: "instagram" },
  { key: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { key: "youtube", label: "YouTube", icon: "youtube" },
];

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-accent"
    >
      <span className="inline-block h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
      <span className="-ml-1 transition-transform duration-300 group-hover:translate-x-1">
        {children}
      </span>
    </Link>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-coal pb-28 text-white lg:pb-0">
      {/* Marquee strip */}
      <div className="border-y border-white/10 bg-charcoal">
        <Marquee
          speed={26}
          className="py-4"
        >
          {[
            "General Contracting",
            "Design-Build",
            "Commercial",
            "Residential",
            "Renovations",
            "Concrete & Structural",
            "On-Time Delivery",
            "Safety First",
          ].map((item) => (
            <span
              key={item}
              className="flex items-center gap-6 pr-6 font-display text-sm font-bold uppercase tracking-[0.25em] text-white/40"
            >
              {item}
              <Icon name="plus" size={14} className="text-accent" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <Reveal variant="fade-up">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Logo dark />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
                {site.description}
              </p>
              <ul className="mt-6 flex gap-3">
                {socialIcons.map((s) => (
                  <li key={s.key}>
                    <a
                      href={site.socialLinks[s.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-coal"
                    >
                      <Icon name={s.icon} size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-accent">
                Company
              </h3>
              <ul className="mt-5 space-y-3">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <FooterLink href={item.href}>{item.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-accent">
                Services
              </h3>
              <ul className="mt-5 space-y-3">
                {services.slice(0, 6).map((s) => (
                  <li key={s.slug}>
                    <FooterLink href="/services/">{s.title}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-accent">
                Industries
              </h3>
              <ul className="mt-5 space-y-3">
                {industries.map((ind) => (
                  <li key={ind.slug}>
                    <FooterLink href="/industries/">{ind.title}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact + hours */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-accent">
                Contact
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href={site.phoneHref}
                    className="transition-colors hover:text-accent"
                  >
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all transition-colors hover:text-accent"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  {site.address.street}, {site.address.city},{" "}
                  {site.address.state} {site.address.zip}
                </li>
                <li className="pt-2">
                  <ul className="space-y-1">
                    {site.businessHours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-2">
                        <span>{h.days}</span>
                        <span className="text-white/50">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal variant="fade-in" delay={150}>
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
            <p>
              © {year} {site.businessName}. All rights reserved.
            </p>
            <p className="flex items-center gap-2 uppercase tracking-widest">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Licensed &amp; Insured
            </p>
          </div>
        </Reveal>
      </div>

      {/* Giant watermark wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden"
      >
        <p className="translate-y-[30%] whitespace-nowrap text-center font-display text-[16vw] font-black uppercase leading-none tracking-tight text-white/[0.04]">
          {site.shortName}
        </p>
      </div>
    </footer>
  );
}
