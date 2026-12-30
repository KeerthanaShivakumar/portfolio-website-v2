import type {
  FilterTrackId,
  ProjectItem,
  RoleTrackMeta,
  SectionCopy,
} from "../types/portfolio";
import { ArrowUpRightIcon, GithubIcon } from "./Icons";
import { TrackBadge } from "./TrackBadge";

interface ProjectsSectionProps {
  section: SectionCopy;
  items: ProjectItem[];
  tracks: RoleTrackMeta[];
  activeTrack: FilterTrackId;
  onSelectTrack: (track: FilterTrackId) => void;
  showAllLabel: string;
}

export function ProjectsSection({
  section,
  items,
  tracks,
  activeTrack,
  onSelectTrack,
  showAllLabel,
}: ProjectsSectionProps) {
  const visibleProjects =
    activeTrack === "all"
      ? items
      : items.filter((project) => project.tracks.includes(activeTrack));

  const activeTrackLabel =
    activeTrack === "all"
      ? null
      : (tracks.find((track) => track.id === activeTrack)?.shortLabel ?? null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-line bg-elevated/45"
    >
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              {section.eyebrow}
            </p>
            <h2
              id="projects-heading"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]"
            >
              {section.title}
            </h2>
            {section.description ? (
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {section.description}
              </p>
            ) : null}
          </div>

          {activeTrack !== "all" && activeTrackLabel ? (
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono text-ink-muted tabular-nums">
                Showing {visibleProjects.length} of {items.length} for{" "}
                {activeTrackLabel}
              </span>
              {visibleProjects.length < items.length ? (
                <button
                  type="button"
                  onClick={() => onSelectTrack("all")}
                  className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover surface-transition"
                >
                  {showAllLabel}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 hover:border-line-strong surface-transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  {project.subtitle ? (
                    <p className="mt-1 font-mono text-xs text-accent">
                      {project.subtitle}
                    </p>
                  ) : null}
                </div>
                <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
                  {project.tracks.map((trackId) => (
                    <TrackBadge
                      key={trackId}
                      track={trackId}
                      emphasized={activeTrack === trackId}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-ink-secondary">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-line-strong"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 flex-1 content-start">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                {project.links.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-accent surface-transition"
                      >
                        {link.label === "GitHub" ? (
                          <GithubIcon className="h-3.5 w-3.5 text-ink-muted" />
                        ) : null}
                        <span>{link.label}</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 text-ink-muted" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="font-mono text-[11px] text-ink-muted">
                    Proprietary environment · no public repository
                  </span>
                )}

                {project.scopeBadge ? (
                  <span className="inline-flex items-center rounded border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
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
