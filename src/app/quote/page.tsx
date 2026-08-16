import type { Metadata } from "next";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: `Request a construction quote from ${site.businessName}. Tell us about your project and we'll respond within 48 hours.`,
};

const perks = [
  { icon: "clock", text: "Response within 48 hours" },
  { icon: "shield", text: "No-obligation, transparent pricing" },
  { icon: "users", text: "One dedicated project manager" },
] as const;

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Get Started"
        title="Request a Quote"
        description={`Answer a few quick questions and our team will prepare a clear proposal — usually within 48 hours. No commitment required.`}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal variant="fade-up">
            <ul className="mb-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
              {perks.map((perk) => (
                <li
                  key={perk.text}
                  className="flex items-center gap-2 text-sm font-semibold text-muted"
                >
                  <Icon name={perk.icon} size={18} className="text-accent" />
                  {perk.text}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="fade-up" delay={120}>
            <QuoteForm />
          </Reveal>

          <Reveal variant="fade-in" delay={250}>
            <p className="mt-6 text-center text-xs uppercase tracking-widest text-muted">
              This is a frontend demo — submissions are not sent to a server.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
