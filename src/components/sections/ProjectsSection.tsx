"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import type { ProjectCategory } from "@/types/portfolio";
import { ProjectCard } from "../ui/ProjectCard";
import { SectionHeading } from "../ui/SectionHeading";

type FilterValue = "All" | ProjectCategory;

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");

  const categories = useMemo<FilterValue[]>(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="snap-section relative bg-transparent pt-10 pb-14 sm:pt-12 sm:pb-16 lg:flex lg:min-h-[calc(100dvh-4rem)] lg:flex-col lg:justify-center lg:py-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Projects"
          align="center"
          className="mb-4"
        />

        {/* Segmented pill filter bar */}
        <div className="mb-6 flex justify-center">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-border bg-surface-subtle/80 p-1"
          >
            {categories.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-full border px-4 py-1.5 text-xs transition-colors active:scale-[0.98] sm:text-sm cursor-pointer ${
                    active
                      ? "border-primary/30 bg-surface-primary font-semibold text-primary-strong shadow-sm"
                      : "border-transparent font-medium text-content-secondary hover:bg-surface-primary/70 hover:text-content-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </p>

        {filteredProjects.length > 0 ? (
          <div
            className={`mx-auto grid grid-cols-1 gap-6 ${
              filteredProjects.length === 1
                ? "max-w-xl"
                : filteredProjects.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 xl:grid-cols-3"
            }`}
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface-main py-16 px-6 text-center">
            <p className="text-base font-semibold text-content-primary">
              No projects found in &ldquo;{activeFilter}&rdquo;
            </p>
            <p className="mt-1 text-sm text-content-secondary">
              Switch back to view every project in the portfolio.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="mt-5 inline-flex items-center rounded-lg border border-border bg-surface-primary px-4 py-2 text-sm font-semibold text-content-primary transition-colors hover:border-primary/50 hover:bg-surface-subtle cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
