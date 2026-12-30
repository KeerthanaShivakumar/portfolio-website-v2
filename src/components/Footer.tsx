import type { PortfolioData } from "../types/portfolio";
import { EmailControl } from "./EmailControl";
import { ArrowUpRightIcon, GithubIcon, LinkedinIcon } from "./Icons";
import { ResumeActions } from "./ResumeActions";

interface FooterProps {
  data: PortfolioData;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-canvas">
      <div className="mx-auto max-w-content px-5 py-7 sm:px-6 sm:py-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">
              {data.labels.currentlyTitle}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-secondary">
              {data.footer.currentlyBody}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted">
              {data.labels.openToTitle}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-secondary">
              {data.footer.openToBody}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-ink-muted">
            {data.labels.footerMeta}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 text-xs text-ink-secondary">
            <EmailControl
              email={data.email}
              copyLabel={data.labels.copyEmail}
              copiedLabel={data.labels.emailCopied}
              failedLabel={data.labels.copyFailed}
              revealLabel={data.labels.revealEmail}
              hideLabel={data.labels.hideEmail}
              variant="quiet"
            />
            <ResumeActions resume={data.resume} variant="quiet" />
            <a
              href={data.profiles.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink surface-transition"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>{data.profiles.githubLabel}</span>
            </a>
            <a
              href={data.profiles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink surface-transition"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>{data.profiles.linkedinLabel}</span>
            </a>
            <a
              href={data.profiles.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-ink surface-transition"
            >
              <span>{data.profiles.mediumLabel}</span>
              <ArrowUpRightIcon className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
