import { useEffect, useRef, useState } from "react";
import type { EmailConfig } from "../types/portfolio";
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, MailIcon } from "./Icons";

interface EmailControlProps {
  email: EmailConfig;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
  revealLabel: string;
  hideLabel: string;
  variant?: "default" | "quiet";
}

function legacyCopy(text: string): boolean {
  const previousFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function EmailControl({
  email,
  copyLabel,
  copiedLabel,
  failedLabel,
  revealLabel,
  hideLabel,
  variant = "default",
}: EmailControlProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [announcement, setAnnouncement] = useState("");
  const [revealed, setRevealed] = useState(false);
  const timerRef = useRef<number | null>(null);
  const lastMessageRef = useRef("");

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const assembleAddress = () => `${email.user}@${email.domain}`;

  const report = (nextStatus: "copied" | "failed") => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    let message = nextStatus === "copied" ? copiedLabel : failedLabel;
    if (message === lastMessageRef.current) {
      message += "\u00A0";
    }
    lastMessageRef.current = message;
    setStatus(nextStatus);
    setAnnouncement("");
    requestAnimationFrame(() => setAnnouncement(message));
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      setAnnouncement("");
    }, 2000);
  };

  const handleCopy = async () => {
    const address = assembleAddress();
    try {
      await navigator.clipboard.writeText(address);
      report("copied");
    } catch {
      report(legacyCopy(address) ? "copied" : "failed");
    }
  };

  const address = revealed ? assembleAddress() : null;
  const isQuiet = variant === "quiet";

  const containerClasses = isQuiet
    ? "inline-flex h-8 items-center rounded-md border border-line bg-surface overflow-hidden"
    : "inline-flex h-9 items-center rounded-md border border-line bg-surface overflow-hidden";

  const buttonTextSize = isQuiet ? "text-xs" : "text-[13px]";

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <span className="relative inline-flex items-center">
        <span className={containerClasses}>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex h-full min-w-[24px] items-center gap-1.5 px-3 ${buttonTextSize} font-medium text-ink hover:bg-elevated surface-transition whitespace-nowrap`}
          >
            {status === "copied" ? (
              <CheckIcon className="h-3.5 w-3.5 text-accent shrink-0" />
            ) : (
              <CopyIcon className="h-3.5 w-3.5 text-ink-muted shrink-0" />
            )}
            <span className={status === "copied" ? "text-accent" : undefined}>
              {status === "copied"
                ? copiedLabel
                : status === "failed"
                  ? failedLabel
                  : copyLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            aria-expanded={revealed}
            aria-label={revealed ? hideLabel : revealLabel}
            title={revealed ? hideLabel : revealLabel}
            className="inline-flex h-full min-w-[32px] items-center justify-center border-l border-line px-2 text-ink-secondary hover:bg-elevated hover:text-ink surface-transition"
          >
            {revealed ? (
              <EyeOffIcon className="h-3.5 w-3.5" />
            ) : (
              <EyeIcon className="h-3.5 w-3.5" />
            )}
          </button>
        </span>

        <span
          role="status"
          aria-live="polite"
          className={`pointer-events-none sr-only ${
            announcement ? "opacity-100" : "opacity-0"
          }`}
        >
          {announcement}
        </span>
      </span>

      {address ? (
        <a
          href={`mailto:${address}`}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-accent-border bg-accent-subtle px-2.5 font-mono text-xs text-accent hover:border-accent surface-transition"
        >
          <MailIcon className="h-3.5 w-3.5 shrink-0" />
          <span>{address}</span>
        </a>
      ) : null}
    </div>
  );
}
