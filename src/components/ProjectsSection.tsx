import type { ProjectItem } from "../types/portfolio";
import { ArrowUpRightIcon, ChevronDownIcon, GithubIcon } from "./Icons";

interface ProjectsSectionProps {
  heading: string;
  items: ProjectItem[];
}

export function ProjectsSection({ heading, items }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-line"
    >
      <div className="mx-auto max-w-content px-5 py-6 sm:px-6 sm:py-7">
        <h2
          id="projects-heading"
          className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted"
        >
          {heading}
        </h2>

        <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
          {items.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col rounded-lg border border-line bg-surface p-4 hover:border-line-strong surface-transition"
            >
              <div>
                <h3 className="text-[15px] font-semibold tracking-tight text-ink leading-snug">
                  {project.title}
                </h3>
                {project.subtitle ? (
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    {project.subtitle}
                  </p>
                ) : null}
              </div>

              {project.outcomePills.length > 0 ? (
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.outcomePills.map((pill) => (
                    <li
                      key={pill}
                      className="inline-flex items-center rounded border border-accent-border bg-accent-subtle px-2 py-0.5 font-mono text-[10.5px] font-medium text-accent tabular-nums"
                    >
                      {pill}
                    </li>
                  ))}
                </ul>
              ) : null}

              <p className="mt-2.5 text-[13px] leading-relaxed text-ink-secondary">
                {project.summary}
              </p>

              {project.details ? (
                <details className="mt-2">
                  <summary className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-ink-muted hover:text-accent surface-transition">
                    <span>{project.detailsLabel ?? "More context"}</span>
                    <ChevronDownIcon className="disclosure-chevron h-3 w-3 surface-transition" />
                  </summary>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-secondary">
                    {project.details}
                  </p>
                </details>
              ) : null}

              <ul
                aria-label={`${project.title} stack`}
                className="mt-3 flex flex-1 content-start flex-wrap gap-1.5"
              >
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex items-center rounded bg-elevated px-1.5 py-0.5 font-mono text-[10.5px] text-ink-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5">
                {project.links.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent surface-transition"
                      >
                        {link.label === "GitHub" ? (
                          <GithubIcon className="h-3.5 w-3.5 text-ink-muted" />
                        ) : null}
                        <span>{link.label}</span>
                        <ArrowUpRightIcon className="h-3 w-3 text-ink-muted" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="font-mono text-[10.5px] text-ink-muted">
                    No public repository
                  </span>
                )}

                {project.scopeBadge ? (
                  <span className="inline-flex items-center rounded border border-line bg-elevated px-1.5 py-0.5 font-mono text-[10.5px] text-ink-secondary">
                    {project.scopeBadge}
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
