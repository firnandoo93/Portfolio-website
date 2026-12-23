import Image from "next/image";
import type { Project, ProjectStatus } from "@/types/portfolio";
import { ArrowDownIcon, CodeIcon, ExternalLinkIcon } from "./Icons";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Completed:
    "bg-success-bg text-success-text border border-success-border",
  "Case Study":
    "bg-primary/10 text-primary-strong border border-primary/25",
  "In Progress":
    "bg-accent/10 text-accent-strong border border-accent/25",
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const displayIndex = String(index + 1).padStart(2, "0");
  const isInternalDemo = project.demoUrl?.startsWith("#") ?? false;

  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-surface-primary p-5 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/50 hover:shadow-md focus-within:border-primary/60">
      {/* Top index + category + status header */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="font-mono text-xs font-semibold tabular-nums text-content-secondary">
            {displayIndex}
          </span>
          <span className="truncate font-mono text-xs font-semibold uppercase tracking-wider text-accent-strong">
            {project.category}
          </span>
        </div>
        <span
          className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      {/* Inset visual preview well */}
      <div className="mb-3 overflow-hidden rounded-xl border border-border bg-surface-main">
        <div className="relative h-40 w-full overflow-hidden sm:h-44">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={600}
            height={300}
            className={`h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02] ${
              project.image.endsWith(".svg") ? "dark:hidden" : ""
            }`}
          />
          {project.image.endsWith(".svg") ? (
            <Image
              src={project.image.replace(/\.svg$/, "-dark.svg")}
              alt=""
              aria-hidden="true"
              width={600}
              height={300}
              className="hidden h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02] dark:block"
            />
          ) : null}
        </div>
      </div>

      {/* Soft-lavender KPI highlight strip */}
      {project.stats && project.stats.length > 0 ? (
        <div className="mb-3.5 grid grid-cols-3 gap-2 rounded-xl border border-marquee-border bg-marquee-bg/75 px-3.5 py-2.5">
          {project.stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <span className="block truncate text-xs font-medium text-content-secondary">
                {stat.label}
              </span>
              <span className="mt-0.5 block truncate font-mono text-sm font-bold tabular-nums text-content-primary sm:text-base">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      ) : project.metric ? (
        <p className="mb-3 font-mono text-xs font-semibold tabular-nums text-primary-strong">
          {project.metric}
        </p>
      ) : null}

      {/* Title, summary & inline tech stack */}
      <h3 className="mb-1.5 text-lg font-bold text-content-primary transition-colors group-hover:text-primary-strong">
        {project.title}
      </h3>

      <p className="mb-3 flex-1 text-sm leading-relaxed text-content-secondary">
        {project.description}
      </p>

      <p className="mb-4 text-xs font-medium text-content-secondary">
        {project.technologies.join(" · ")}
      </p>

      {/* Docked bottom action footer */}
      <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-border pt-3.5">
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target={isInternalDemo ? undefined : "_blank"}
            rel={isInternalDemo ? undefined : "noopener noreferrer"}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-content-on-primary shadow-sm transition-colors hover:bg-primary-hover active:scale-[0.98]"
          >
            <span>{isInternalDemo ? "Try Demo" : "Live Demo"}</span>
            {isInternalDemo ? (
              <ArrowDownIcon className="h-3.5 w-3.5" />
            ) : (
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            )}
          </a>
        ) : null}

        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-primary px-4 py-2 text-sm font-medium text-content-secondary transition-colors hover:border-primary/50 hover:text-content-primary active:scale-[0.98]"
          >
            <span>Source Code</span>
            <CodeIcon className="h-3.5 w-3.5" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
