import { useState } from "react";
import type { PortfolioData } from "../types/portfolio";
import { EmailControl } from "./EmailControl";
import {
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  MapPinIcon,
} from "./Icons";
import { ResumeActions } from "./ResumeActions";

interface HeroProps {
  data: PortfolioData;
}

export function Hero({ data }: HeroProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-line"
    >
      <div className="mx-auto max-w-content px-5 pb-6 pt-7 sm:px-6 sm:pb-7 sm:pt-9">
        <div className="flex items-start gap-4 sm:gap-5">
          {/* Square avatar with persistent KS monogram placeholder underneath/fallback */}
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-elevated sm:h-[76px] sm:w-[76px]">
            <span
              aria-hidden={!avatarFailed}
              className="flex h-full w-full items-center justify-center font-mono text-base font-semibold tracking-tight text-accent sm:text-lg"
            >
              {data.initials}
            </span>
            {!avatarFailed ? (
              <img
                src={data.avatarPath}
                alt={data.avatarAlt}
                width={76}
                height={76}
                decoding="async"
                fetchPriority="high"
                onError={() => setAvatarFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            ) : null}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h1
                id="hero-heading"
                className="text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[28px] sm:leading-tight"
              >
                {data.name}
              </h1>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                <MapPinIcon className="h-3 w-3 text-accent" />
                {data.location}
              </span>
            </div>

            <p className="mt-1.5 text-[15px] font-medium leading-snug text-ink">
              {data.intro}
            </p>

            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              {data.firstPersonNote}
            </p>

            <ul
              aria-label="Engineering interests"
              className="mt-2.5 flex flex-wrap gap-1.5"
            >
              {data.domainTags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center rounded border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action row: Resume PDF View + Download, privacy-safe Email, GitHub, LinkedIn */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <ResumeActions resume={data.resume} variant="primary" />

          <EmailControl
            email={data.email}
            copyLabel={data.labels.copyEmail}
            copiedLabel={data.labels.emailCopied}
            failedLabel={data.labels.copyFailed}
            revealLabel={data.labels.revealEmail}
            hideLabel={data.labels.hideEmail}
          />

          <a
            href={data.profiles.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-[13px] font-medium text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>{data.profiles.githubLabel}</span>
            <ArrowUpRightIcon className="h-3 w-3 text-ink-muted" />
          </a>

          <a
            href={data.profiles.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-[13px] font-medium text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            <span>{data.profiles.linkedinLabel}</span>
            <ArrowUpRightIcon className="h-3 w-3 text-ink-muted" />
          </a>
        </div>

        {/* Condensed Education & Certification strip */}
        <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
          {data.credentialsLine}
        </p>
      </div>
    </section>
  );
}
