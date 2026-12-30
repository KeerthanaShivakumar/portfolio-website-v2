import type { ExperienceItem } from "../types/portfolio";
import { ChevronDownIcon } from "./Icons";

interface ExperienceSectionProps {
  heading: string;
  items: ExperienceItem[];
}

export function ExperienceSection({ heading, items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-line"
    >
      <div className="mx-auto max-w-content px-5 py-6 sm:px-6 sm:py-7">
        <h2
          id="experience-heading"
          className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted"
        >
          {heading}
        </h2>

        <div className="mt-4 divide-y divide-line">
          {items.map((item) => (
            <article key={item.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h3 className="text-[15px] font-semibold tracking-tight text-ink">
                    {item.role}
                  </h3>
                  <span className="text-sm text-ink-secondary">
                    {item.company}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-ink-muted tabular-nums whitespace-nowrap">
                  {item.period} · {item.location}
                </p>
              </div>

              {item.outcomePills.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {item.outcomePills.map((pill) => (
                    <li
                      key={pill}
                      className="inline-flex items-center rounded border border-accent-border bg-accent-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-accent tabular-nums"
                    >
                      {pill}
                    </li>
                  ))}
                </ul>
              ) : null}

              <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-ink-secondary">
                {item.visibleBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-line-strong"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {item.extraBullets && item.extraBullets.length > 0 ? (
                <details className="mt-2 pl-3.5">
                  <summary className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-ink-muted hover:text-accent surface-transition">
                    <span>{item.extraToggleLabel ?? "More details"}</span>
                    <ChevronDownIcon className="disclosure-chevron h-3 w-3 surface-transition" />
                  </summary>
                  <ul className="mt-1.5 space-y-1 text-[13px] leading-relaxed text-ink-secondary">
                    {item.extraBullets.map((extra) => (
                      <li key={extra} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{extra}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}

              <ul
                aria-label={`${item.role} stack`}
                className="mt-3 flex flex-wrap gap-1.5"
              >
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex items-center rounded bg-elevated px-1.5 py-0.5 font-mono text-[10.5px] text-ink-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
