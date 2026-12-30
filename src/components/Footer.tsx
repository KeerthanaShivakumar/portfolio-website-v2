import { useEffect, useRef, useState } from "react";
import type { SocialLinks } from "../types/portfolio";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "./Icons";

interface FooterProps {
  links: SocialLinks;
  footerNote: string;
  resumeLabel: string;
  copyEmailLabel: string;
  copiedEmailLabel: string;
}

export function Footer({
  links,
  footerNote,
  resumeLabel,
  copyEmailLabel,
  copiedEmailLabel,
}: FooterProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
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

  return (
    <footer className="bg-canvas">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm font-medium text-ink">{footerNote}</p>
          <div className="mt-2 inline-flex items-center gap-2">
            <a
              href={`mailto:${links.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-secondary hover:text-accent surface-transition"
            >
              <MailIcon className="h-3.5 w-3.5" />
              <span>{links.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? copiedEmailLabel : copyEmailLabel}
              className="inline-flex items-center gap-1 rounded border border-line px-1.5 py-0.5 text-[11px] font-medium text-ink-muted hover:border-line-strong hover:text-ink surface-transition"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3 w-3 text-accent" />
                  <span className="text-accent">{copiedEmailLabel}</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <nav
          aria-label="External profiles and resume"
          className="flex flex-wrap items-center gap-4 text-sm text-ink-secondary"
        >
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-ink surface-transition"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-ink surface-transition"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-ink surface-transition"
          >
            <span>Medium</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={links.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover surface-transition"
          >
            <FileTextIcon className="h-4 w-4" />
            <span>{resumeLabel}</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
