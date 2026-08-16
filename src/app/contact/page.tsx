import type { Metadata } from "next";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Icon, type IconName } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.businessName} for a construction quote: call ${site.phone}, email ${site.email}, or use the contact form.`,
};

type ContactLine = { text: string; href?: string };

const contactCards: Array<{ icon: IconName; title: string; lines: ContactLine[] }> = [
  {
    icon: "phone",
    title: "Phone",
    lines: [{ text: site.phone, href: site.phoneHref }],
  },
  {
    icon: "mail",
    title: "Email",
    lines: [{ text: site.email, href: `mailto:${site.email}` }],
  },
  {
    icon: "mapPin",
    title: "Office",
    lines: [
      { text: `${site.address.street}` },
      { text: `${site.address.city}, ${site.address.state} ${site.address.zip}` },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Project"
        description="Call, email, or send a message — we typically respond within one business day."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Info */}
            <div className="space-y-6 lg:col-span-1">
              {contactCards.map((card, i) => (
                <Reveal key={card.title} variant="fade-left" delay={i * 100}>
                  <div className="group flex items-start gap-4 rounded-xl border border-line bg-smoke p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-white hover:shadow-lg">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent text-coal transition-transform duration-300 group-hover:-rotate-6">
                      <Icon name={card.icon} size={24} />
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                        {card.title}
                      </h2>
                      <ul className="mt-2 space-y-1">
                        {card.lines.map((line, j) =>
                          line.href ? (
                            <li key={j}>
                              <a
                                href={line.href}
                                className="text-base font-semibold text-charcoal transition-colors hover:text-accent"
                              >
                                {line.text}
                              </a>
                            </li>
                          ) : (
                            <li key={j} className="text-base text-muted">
                              {line.text}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}

              <Reveal variant="fade-left" delay={250}>
                <div className="rounded-xl border border-line bg-smoke p-6 transition-all duration-300 hover:border-accent/60">
                  <h2 className="flex items-center gap-3 font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                    <Icon name="clock" size={20} className="text-accent" />
                    Business Hours
                  </h2>
                  <ul className="mt-4 space-y-2">
                    {site.businessHours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-3 text-sm">
                        <span className="text-charcoal">{h.days}</span>
                        <span className="text-muted">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal variant="fade-left" delay={320}>
                <div className="rounded-xl border border-line bg-smoke p-6 transition-all duration-300 hover:border-accent/60">
                  <h2 className="flex items-center gap-3 font-display text-sm font-extrabold uppercase tracking-widest text-charcoal">
                    <Icon name="mapPin" size={20} className="text-accent" />
                    Service Areas
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {site.serviceAreas.map((area) => (
                      <li key={area}>
                        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {area}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <Reveal variant="fade-up" delay={150} className="lg:col-span-2">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
