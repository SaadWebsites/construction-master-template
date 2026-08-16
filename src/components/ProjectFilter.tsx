"use client";

import { useState } from "react";
import { projectCategories, projects, type Project } from "@/data/site";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";

interface ProjectFilterProps {
  items?: Project[];
}

export function ProjectFilter({ items }: ProjectFilterProps) {
  const [active, setActive] = useState("All");
  const list = items ?? projects;
  const filtered =
    active === "All" ? list : list.filter((p) => p.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {projectCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={cn(
              "relative rounded-full border px-5 py-2.5 font-display text-xs font-bold uppercase tracking-widest transition-all duration-300",
              active === cat
                ? "border-accent bg-accent text-coal shadow-[0_10px_24px_-12px_rgba(217,154,43,0.8)]"
                : "border-line bg-white text-charcoal hover:-translate-y-0.5 hover:border-charcoal",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-muted">
        Showing <span className="text-accent">{filtered.length}</span> of{" "}
        {list.length} projects
      </p>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-muted">
          No projects in this category yet.
        </p>
      ) : (
        <div key={active} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
