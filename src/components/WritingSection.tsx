import type {
  FilterTrackId,
  PublicationItem,
  SectionCopy,
} from "../types/portfolio";
import { ArrowUpRightIcon } from "./Icons";
import { TrackBadge } from "./TrackBadge";

interface WritingSectionProps {
  section: SectionCopy;
  items: PublicationItem[];
  mediumUrl: string;
  moreOnMediumLabel: string;
  activeTrack: FilterTrackId;
}

export function WritingSection({
  section,
  items,
  mediumUrl,
  moreOnMediumLabel,
  activeTrack,
}: WritingSectionProps) {
  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="border-b border-line bg-elevated/45"
    >
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              {section.eyebrow}
            </p>
            <h2
              id="writing-heading"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]"
            >
              {section.title}
            </h2>
          </div>

          <a
            href={mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover surface-transition whitespace-nowrap"
          >
            <span>{moreOnMediumLabel}</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        <ul className="mt-9 divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {items.map((item) => {
            const isMatch =
              activeTrack === "all" || item.tracks.includes(activeTrack);

            return (
              <li
                key={item.id}
                className={`surface-transition ${
                  isMatch ? "opacity-100" : "opacity-55 hover:opacity-100"
                }`}
              >
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-3 px-5 py-4 hover:bg-elevated/60 surface-transition sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                      <span className="font-medium text-accent">
                        {item.venue}
                      </span>
                      <span aria-hidden="true" className="text-line-strong">
                        ·
                      </span>
                      <span>{item.kind}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-medium leading-snug text-ink group-hover:text-accent surface-transition sm:text-[15px]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tracks.map((trackId) => (
                        <TrackBadge
                          key={trackId}
                          track={trackId}
                          emphasized={activeTrack === trackId}
                        />
                      ))}
                    </div>
                    <ArrowUpRightIcon className="h-4 w-4 text-ink-muted group-hover:text-accent surface-transition" />
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
