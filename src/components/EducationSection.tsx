import type {
  CertificationItem,
  EducationItem,
  SectionCopy,
} from "../types/portfolio";

interface EducationSectionProps {
  section: SectionCopy;
  education: EducationItem[];
  certifications: CertificationItem[];
  certificationsTitle: string;
}

export function EducationSection({
  section,
  education,
  certifications,
  certificationsTitle,
}: EducationSectionProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-line"
    >
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8 sm:py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
            {section.eyebrow}
          </p>
          <h2
            id="education-heading"
            className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]"
          >
            {section.title}
          </h2>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4">
            {education.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-line bg-surface p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {item.institution}
                  </h3>
                  <span className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-ink-secondary">
                  {item.degree}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted">
                  <span>{item.location}</span>
                  {item.detail ? (
                    <>
                      <span aria-hidden="true" className="text-line-strong">
                        ·
                      </span>
                      <span className="font-medium text-accent tabular-nums">
                        {item.detail}
                      </span>
                    </>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-lg border border-line bg-surface p-5 h-fit">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              {certificationsTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="rounded-md border border-line bg-elevated/60 px-3.5 py-3"
                >
                  <p className="text-sm font-semibold text-ink">{cert.name}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
