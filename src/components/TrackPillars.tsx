import type {
  FilterTrackId,
  RoleTrackMeta,
  SectionCopy,
} from "../types/portfolio";
import { TrackBadge } from "./TrackBadge";

interface TrackPillarsProps {
  section: SectionCopy;
  tracks: RoleTrackMeta[];
  activeTrack: FilterTrackId;
  onSelectTrack: (track: FilterTrackId) => void;
}

export function TrackPillars({
  section,
  tracks,
  activeTrack,
  onSelectTrack,
}: TrackPillarsProps) {
  return (
    <section
      aria-labelledby="pillars-heading"
      className="border-b border-line bg-elevated/45"
    >
      <div className="mx-auto max-w-content px-5 py-12 sm:px-8 sm:py-14">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
            {section.eyebrow}
          </p>
          <h2
            id="pillars-heading"
            className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            {section.title}
          </h2>
          {section.description ? (
            <p className="mt-2 text-sm text-ink-secondary">
              {section.description}
            </p>
          ) : null}
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {tracks.map((track) => {
            const isSelected = activeTrack === track.id;
            const isDimmed = activeTrack !== "all" && !isSelected;

            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectTrack(isSelected ? "all" : track.id)}
                className={`flex h-full flex-col rounded-lg border p-5 text-left surface-transition ${
                  isSelected
                    ? "border-accent bg-surface"
                    : "border-line bg-surface hover:border-line-strong"
                } ${isDimmed ? "opacity-60 hover:opacity-95" : "opacity-100"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <TrackBadge track={track.id} emphasized={isSelected} />
                  <span className="font-mono text-[11px] text-ink-muted">
                    {track.id === "swe"
                      ? "01"
                      : track.id === "ai"
                        ? "02"
                        : "03"}
                  </span>
                </div>

                <h3 className="mt-3.5 text-base font-semibold tracking-tight text-ink">
                  {track.headline}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-secondary flex-1">
                  {track.summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-line pt-3.5 text-xs text-ink-secondary">
                  {track.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-xs font-medium text-accent tabular-nums">
                  {track.proofMetric}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
