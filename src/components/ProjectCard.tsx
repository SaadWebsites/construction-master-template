import type { Project } from "@/data/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <Reveal variant="fade-up" delay={(index % 3) * 110} className="h-full">
      <a
        href={`/projects/${project.slug}/`}
        className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-coal"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 transition-opacity duration-300" />
        <span className="absolute left-4 top-4 rounded-sm bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-coal">
          {project.category}
        </span>
        <span className="absolute right-4 top-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white text-charcoal opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Icon name="arrowRight" size={18} className="btn-arrow" />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-white">
            {project.title}
          </h3>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-white/75">
            <Icon name="mapPin" size={15} className="text-accent" />
            {project.location}
          </p>
          <div className="grid grid-rows-[0fr] transition-all duration-400 group-hover:grid-rows-[1fr]">
            <p className="overflow-hidden">
              <span className="line-clamp-2 pt-2 text-sm text-white/65">
                {project.shortDescription}
              </span>
            </p>
          </div>
        </div>
      </a>
    </Reveal>
  );
}
