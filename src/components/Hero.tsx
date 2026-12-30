import { useEffect, useRef, useState } from "react";
import type {
  FilterTrackId,
  RoleTrackMeta,
  SocialLinks,
} from "../types/portfolio";
import {
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

interface HeroProps {
  name: string;
  location: string;
  currentContext: string;
  positioningLine: string;
  summary: string;
  links: SocialLinks;
  tracks: RoleTrackMeta[];
  activeTrack: FilterTrackId;
  onSelectTrack: (track: FilterTrackId) => void;
  onOpenResumeView: () => void;
  allRolesLabel: string;
  filterLabel: string;
  filterHint: string;
  resumeCta: string;
  resumePrintView: string;
  copyEmailLabel: string;
  copiedEmailLabel: string;
}

export function Hero({
  name,
  location,
  currentContext,
  positioningLine,
  summary,
  links,
  tracks,
  activeTrack,
  onSelectTrack,
  onOpenResumeView,
  allRolesLabel,
  filterLabel,
  filterHint,
  resumeCta,
  resumePrintView,
  copyEmailLabel,
  copiedEmailLabel,
}: HeroProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = links.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const filterOptions: { id: FilterTrackId; label: string }[] = [
    { id: "all", label: allRolesLabel },
    ...tracks.map((track) => ({ id: track.id, label: track.label })),
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-line"
    >
      <div className="mx-auto max-w-content px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5 text-ink-secondary">
            <MapPinIcon className="h-3.5 w-3.5 text-accent" />
            {location}
          </span>
          <span aria-hidden="true" className="text-line-strong">
            /
          </span>
          <span>{currentContext}</span>
        </div>

        <h1
          id="hero-heading"
          className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl"
        >
          {name}
        </h1>

        <p className="mt-3 font-mono text-xs font-medium tracking-tight text-accent sm:text-sm">
          {positioningLine}
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
          {summary}
        </p>

        {/* Primary 5-second contact & resume bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <a
            href={links.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover surface-transition"
          >
            <FileTextIcon className="h-4 w-4" />
            <span>{resumeCta}</span>
          </a>

          <a
            href={links.resumeWebPath}
            onClick={(event) => {
              if (
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                event.preventDefault();
                onOpenResumeView();
              }
            }}
            className="inline-flex h-10 items-center rounded-md border border-line bg-surface px-3.5 text-sm font-medium text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
          >
            {resumePrintView}
          </a>

          <div className="inline-flex h-10 items-center rounded-md border border-line bg-surface overflow-hidden">
            <a
              href={`mailto:${links.email}`}
              className="inline-flex h-full items-center gap-2 px-3 text-sm text-ink hover:bg-elevated surface-transition"
            >
              <MailIcon className="h-4 w-4 text-ink-muted shrink-0" />
              <span className="font-mono text-xs sm:text-[13px]">
                {links.email}
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? copiedEmailLabel : copyEmailLabel}
              title={copied ? copiedEmailLabel : copyEmailLabel}
              className="inline-flex h-full items-center gap-1.5 border-l border-line px-2.5 text-xs font-medium text-ink-secondary hover:bg-elevated hover:text-ink surface-transition"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-accent" />
                  <span className="text-accent">{copiedEmailLabel}</span>
                </>
              ) : (
                <CopyIcon className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-line bg-surface px-3.5 text-sm font-medium text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-line bg-surface px-3.5 text-sm font-medium text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Shareable role-track switcher */}
        <div className="mt-10 border-t border-line pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              {filterLabel}
            </span>
            <p className="text-xs text-ink-muted">{filterHint}</p>
          </div>

          <div
            role="group"
            aria-label={filterLabel}
            className="mt-3 flex flex-wrap gap-2"
          >
            {filterOptions.map((option) => {
              const isSelected = activeTrack === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectTrack(option.id)}
                  className={`inline-flex h-9 items-center rounded-md border px-3.5 text-sm font-medium surface-transition ${
                    isSelected
                      ? "border-accent bg-accent-subtle text-accent"
                      : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
