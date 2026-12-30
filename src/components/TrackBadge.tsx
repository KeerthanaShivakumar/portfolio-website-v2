import type { RoleTrackId } from "../types/portfolio";

const TRACK_LABELS: Record<RoleTrackId, string> = {
  swe: "SWE",
  ai: "AI",
  platform: "Platform",
};

const TRACK_STYLES: Record<RoleTrackId, string> = {
  swe: "bg-track-swe-bg text-track-swe-fg border-track-swe-border",
  ai: "bg-track-ai-bg text-track-ai-fg border-track-ai-border",
  platform:
    "bg-track-platform-bg text-track-platform-fg border-track-platform-border",
};

interface TrackBadgeProps {
  track: RoleTrackId;
  emphasized?: boolean;
}

export function TrackBadge({ track, emphasized = false }: TrackBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[11px] font-medium leading-4 tracking-tight border surface-transition ${TRACK_STYLES[track]} ${
        emphasized ? "ring-1 ring-current/25" : ""
      }`}
    >
      {TRACK_LABELS[track]}
    </span>
  );
}
