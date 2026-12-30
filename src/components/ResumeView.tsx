import type { PortfolioData, ThemeMode } from "../types/portfolio";
import { ArrowLeftIcon, MoonIcon, PrinterIcon, SunIcon } from "./Icons";

interface ResumeViewProps {
  data: PortfolioData;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBack: () => void;
}

export function ResumeView({
  data,
  theme,
  onToggleTheme,
  onBack,
}: ResumeViewProps) {
  const nextThemeLabel =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="no-print sticky top-0 z-30 border-b border-line header-backdrop">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <a
            href="/"
            onClick={(event) => {
              if (
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                event.preventDefault();
                onBack();
              }
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink surface-transition"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>{data.labels.backToPortfolio}</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              title={nextThemeLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
            >
              {theme === "dark" ? (
                <SunIcon className="h-4 w-4" />
              ) : (
                <MoonIcon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-accent px-3.5 text-sm font-medium text-accent-ink hover:bg-accent-hover surface-transition"
            >
              <PrinterIcon className="h-4 w-4" />
              <span>{data.labels.printResume}</span>
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
        <p className="no-print mb-5 rounded-md border border-line bg-elevated/70 px-4 py-2.5 text-xs text-ink-secondary">
          {data.labels.resumeBannerNote}
        </p>

        <article className="print-sheet rounded-lg border border-line bg-surface p-6 sm:p-10">
          <header className="border-b border-line pb-5">
            <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {data.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-accent">
              {data.positioningLine}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary">
              <span>{data.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${data.links.email}`}
                className="font-mono hover:text-accent"
              >
                {data.links.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={data.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                github.com/{data.links.githubHandle}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={data.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                linkedin.com/in/{data.links.linkedinHandle}
              </a>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Experience
            </h2>
            <div className="mt-3 space-y-5">
              {data.experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-ink">
                      {item.role} — {item.company}
                    </h3>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {item.period} · {item.location}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-ink-secondary">
                    {item.bullets.map((bullet) => (
                      <li key={bullet.id}>{bullet.text}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-line pt-5">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Projects
            </h2>
            <div className="mt-3 space-y-3.5">
              {data.projects.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-ink">
                      {project.title}
                      {project.subtitle ? (
                        <span className="font-normal text-ink-muted">
                          {" "}
                          — {project.subtitle}
                        </span>
                      ) : null}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {project.stack.join(", ")}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-line pt-5">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Education &amp; Certification
            </h2>
            <div className="mt-3 space-y-2.5 text-[13px]">
              {data.education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <p className="text-ink">
                    <span className="font-semibold">{edu.institution}</span> —{" "}
                    <span className="text-ink-secondary">{edu.degree}</span>
                    {edu.detail ? (
                      <span className="text-ink-muted"> ({edu.detail})</span>
                    ) : null}
                  </p>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {edu.period}
                  </span>
                </div>
              ))}
              {data.certifications.map((cert) => (
                <p key={cert.id} className="text-ink-secondary">
                  <span className="font-semibold text-ink">
                    {data.labels.certificationsTitle}:
                  </span>{" "}
                  {cert.name} ({cert.issuer})
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-line pt-5">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-1.5 text-[13px]">
              {data.skills.map((category) => (
                <p key={category.id} className="text-ink-secondary">
                  <span className="font-semibold text-ink">
                    {category.label}:
                  </span>{" "}
                  {category.items.map((item) => item.name).join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-line pt-5">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Writing &amp; Publications
            </h2>
            <ul className="mt-2.5 space-y-1 text-[13px] text-ink-secondary">
              {data.writing.map((pub) => (
                <li key={pub.id}>
                  <span className="font-medium text-ink">{pub.venue}:</span>{" "}
                  {pub.title}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
