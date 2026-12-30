import type { ResumeConfig } from "../types/portfolio";
import { DownloadIcon, FileTextIcon } from "./Icons";

interface ResumeActionsProps {
  resume: ResumeConfig;
  variant?: "primary" | "subtle" | "quiet";
}

export function ResumeActions({
  resume,
  variant = "primary",
}: ResumeActionsProps) {
  if (variant === "primary") {
    return (
      <span className="inline-flex h-9 items-center overflow-hidden rounded-md bg-accent text-accent-ink">
        <a
          href={resume.pdfPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-full items-center gap-1.5 px-3 text-[13px] font-medium hover:bg-accent-hover surface-transition whitespace-nowrap"
        >
          <FileTextIcon className="h-3.5 w-3.5" />
          <span>{resume.viewLabel}</span>
        </a>
        <a
          href={resume.pdfPath}
          download={resume.downloadFilename}
          aria-label={resume.downloadLabel}
          title={resume.downloadLabel}
          className="inline-flex h-full min-w-[32px] items-center justify-center border-l border-accent-ink/20 px-2 hover:bg-accent-hover surface-transition"
        >
          <DownloadIcon className="h-3.5 w-3.5" />
        </a>
      </span>
    );
  }

  const heightClass = variant === "quiet" ? "h-8" : "h-8";
  const textClass = variant === "quiet" ? "text-xs" : "text-[13px]";

  return (
    <span
      className={`inline-flex ${heightClass} items-center overflow-hidden rounded-md border border-line bg-surface text-ink-secondary`}
    >
      <a
        href={resume.pdfPath}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex h-full items-center gap-1.5 px-2.5 ${textClass} font-medium hover:bg-elevated hover:text-ink surface-transition whitespace-nowrap`}
      >
        <FileTextIcon className="h-3.5 w-3.5 text-ink-muted" />
        <span>{resume.viewLabel}</span>
      </a>
      <a
        href={resume.pdfPath}
        download={resume.downloadFilename}
        aria-label={resume.downloadLabel}
        title={resume.downloadLabel}
        className="inline-flex h-full min-w-[30px] items-center justify-center border-l border-line px-2 hover:bg-elevated hover:text-ink surface-transition"
      >
        <DownloadIcon className="h-3.5 w-3.5" />
      </a>
    </span>
  );
}
