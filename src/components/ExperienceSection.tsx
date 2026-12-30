import type {
  ExperienceBullet,
  ExperienceItem,
  FilterTrackId,
  SectionCopy,
} from "../types/portfolio";
import { TrackBadge } from "./TrackBadge";

interface ExperienceSectionProps {
  section: SectionCopy;
  items: ExperienceItem[];
  activeTrack: FilterTrackId;
}

function orderBullets(
  bullets: ExperienceBullet[],
  activeTrack: FilterTrackId,
): ExperienceBullet[] {
  if (activeTrack === "all") {
    return bullets;
  }
  const matching = bullets.filter((bullet) =>
    bullet.tracks.includes(activeTrack),
  );
  const secondary = bullets.filter(
    (bullet) => !bullet.tracks.includes(activeTrack),
  );
  return [...matching, ...secondary];
}

export function ExperienceSection({
  section,
  items,
  activeTrack,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-line"
    >
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8 sm:py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
            {section.eyebrow}
          </p>
          <h2
            id="experience-heading"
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

        <div className="mt-10 space-y-10 border-l border-line pl-6 sm:pl-8">
          {items.map((role) => {
            const orderedBullets = orderBullets(role.bullets, activeTrack);

            return (
              <article key={role.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-canvas sm:-left-[37px]"
                />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {role.role}
                    </h3>
                    <p className="text-sm font-medium text-ink-secondary">
                      {role.company}
                      <span className="mx-2 text-line-strong">·</span>
                      <span className="font-normal text-ink-muted">
                        {role.location}
                      </span>
                    </p>
                  </div>
                  <p className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap">
                    {role.period}
                  </p>
                </div>

                <ul className="mt-5 space-y-3.5">
                  {orderedBullets.map((bullet) => {
                    const isMatch =
                      activeTrack === "all" ||
                      bullet.tracks.includes(activeTrack);

                    return (
                      <li
                        key={bullet.id}
                        className={`rounded-md border px-4 py-3 surface-transition ${
                          isMatch && activeTrack !== "all"
                            ? "border-accent/40 bg-surface"
                            : "border-line bg-surface"
                        } ${
                          isMatch
                            ? "opacity-100"
                            : "opacity-55 hover:opacity-100"
                        }`}
                      >
                        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                          <p className="text-sm leading-relaxed text-ink-secondary">
                            {bullet.text}
                          </p>
                          <div className="flex shrink-0 flex-wrap gap-1.5 sm:justify-end">
                            {bullet.tracks.map((trackId) => (
                              <TrackBadge
                                key={trackId}
                                track={trackId}
                                emphasized={activeTrack === trackId}
                              />
                            ))}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
