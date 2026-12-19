import Image from "next/image";
import type { Project, ProjectStatus } from "@/types/portfolio";
import { CodeIcon, ExternalLinkIcon } from "./Icons";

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
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-primary shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/50 hover:shadow-md focus-within:border-primary/60">
      <div className="relative aspect-video overflow-hidden border-b border-border bg-surface-subtle">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={600}
          height={338}
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-strong">
            {project.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold text-content-primary transition-colors group-hover:text-primary-strong">
          {project.title}
        </h3>

        {project.metric ? (
          <p className="mb-2 font-mono text-xs font-semibold tabular-nums text-primary-strong">
            {project.metric}
          </p>
        ) : null}

        <p className="mb-4 flex-1 text-sm leading-relaxed text-content-secondary">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-surface-main px-2.5 py-1 text-xs font-medium text-content-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-1">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target={project.demoUrl.startsWith("#") ? undefined : "_blank"}
              rel={
                project.demoUrl.startsWith("#")
                  ? undefined
                  : "noopener noreferrer"
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-content-primary shadow-sm transition-colors hover:bg-primary-hover active:scale-[0.98]"
            >
              <span>{project.demoUrl.startsWith("#") ? "Try Demo" : "Live Demo"}</span>
              <ExternalLinkIcon className="w-3.5 h-3.5" />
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
              <CodeIcon className="w-3.5 h-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
