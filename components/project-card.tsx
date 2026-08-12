import Link from "next/link";

import { ProjectVisual } from "@/components/project-visual";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-feature border border-line bg-panel transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-line-strong desktop:min-h-[470px]">
      <ProjectVisual kind={project.visual} />

      <div className="flex-1 p-[21px] tablet:p-[26px]">
        <p className="mb-[11px] font-mono text-meta uppercase text-signal">
          {project.kicker}
        </p>
        <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
          <h3 className="text-[25px] font-semibold tracking-[-0.03em]">
            {project.title}
          </h3>
          {project.status === "in-progress" ? (
            <span className="rounded-full border border-signal/35 bg-signal-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-signal">
              In progress
            </span>
          ) : null}
        </div>
        <p className="mb-[22px] text-muted">{project.description}</p>
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-[9px] py-1.5 text-[11px] text-faint"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.href ? (
          project.href.startsWith("http") ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-text underline decoration-line-strong underline-offset-4 transition-colors hover:text-signal"
            >
              Open live prototype <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link
              href={project.href}
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-text underline decoration-line-strong underline-offset-4 transition-colors hover:text-signal"
            >
              Read case study <span aria-hidden="true">→</span>
            </Link>
          )
        ) : null}
      </div>
    </article>
  );
}
