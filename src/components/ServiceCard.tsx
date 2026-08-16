import type { Service } from "@/data/site";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <Reveal variant="fade-up" delay={(index % 3) * 110} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_50px_-24px_rgba(23,24,26,0.35)]">
        <div className="relative h-52 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
          <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-coal shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <Icon name={service.icon as IconName} size={24} />
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-4 font-display text-5xl font-black leading-none text-white/15 transition-colors duration-300 group-hover:text-accent/40"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-charcoal transition-colors duration-300 group-hover:text-accent-strong">
            {service.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
            {service.short}
          </p>
          <span className="btn-arrow mt-6 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-accent">
            View Service
            <Icon name="arrowRight" size={15} />
          </span>
        </div>
      </article>
    </Reveal>
  );
}
