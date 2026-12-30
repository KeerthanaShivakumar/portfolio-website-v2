import type {
  FilterTrackId,
  SectionCopy,
  SkillCategory,
} from "../types/portfolio";

interface SkillsSectionProps {
  section: SectionCopy;
  categories: SkillCategory[];
  activeTrack: FilterTrackId;
}

export function SkillsSection({
  section,
  categories,
  activeTrack,
}: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-line"
    >
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8 sm:py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
            {section.eyebrow}
          </p>
          <h2
            id="skills-heading"
            className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]"
          >
            {section.title}
          </h2>
        </div>

        <div className="mt-9 divide-y divide-line border-t border-b border-line">
          {categories.map((category) => (
            <div
              key={category.id}
              className="grid gap-3 py-5 sm:grid-cols-[15rem_1fr] sm:items-start sm:gap-6"
            >
              <h3 className="text-sm font-semibold tracking-tight text-ink">
                {category.label}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const isHighlighted =
                    activeTrack !== "all" && skill.tracks.includes(activeTrack);
                  const isDimmed =
                    activeTrack !== "all" &&
                    !skill.tracks.includes(activeTrack);

                  return (
                    <li
                      key={skill.name}
                      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs surface-transition ${
                        isHighlighted
                          ? "border-accent bg-accent-subtle text-accent font-medium"
                          : "border-line bg-surface text-ink-secondary"
                      } ${isDimmed ? "opacity-45" : "opacity-100"}`}
                    >
                      {skill.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
