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
      className="border-b border-border bg-surface-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Projects"
          description="A collection of projects exploring data analysis, visualization, and machine learning models."
          className="mb-10 sm:mb-12"
        />

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(category)}
                className={`rounded-lg border px-4 py-2 text-sm transition-colors active:scale-[0.98] cursor-pointer ${
                  active
                    ? "border-primary bg-primary font-semibold text-content-primary"
                    : "border-border bg-surface-primary font-medium text-content-secondary hover:border-primary/40 hover:text-content-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {filteredProjects.length}{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </p>

        {filteredProjects.length > 0 ? (
          <div
            className={`grid grid-cols-1 gap-6 ${
              filteredProjects.length === 1
                ? "max-w-lg"
                : filteredProjects.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 xl:grid-cols-3"
            }`}
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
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
