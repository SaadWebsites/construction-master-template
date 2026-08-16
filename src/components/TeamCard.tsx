import type { TeamMember } from "@/data/site";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";

export function TeamCard({
  member,
  index = 0,
}: {
  member: TeamMember;
  index?: number;
}) {
  return (
    <Reveal variant="fade-up" delay={(index % 4) * 100} className="h-full">
      <article className="group overflow-hidden rounded-xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_50px_-24px_rgba(23,24,26,0.35)]">
        <div className="relative aspect-[4/5] overflow-hidden bg-smoke">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[0.35] transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-accent text-coal opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Icon name="arrowRight" size={18} />
          </span>
        </div>
        <div className="p-6">
          <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-charcoal transition-colors group-hover:text-accent-strong">
            {member.name}
          </h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-widest text-accent">
            {member.position}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
        </div>
      </article>
    </Reveal>
  );
}
