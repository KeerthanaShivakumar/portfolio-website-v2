import type { NavItem, ThemeMode } from "../types/portfolio";
import { FileTextIcon, MoonIcon, SunIcon } from "./Icons";

interface HeaderProps {
  name: string;
  nav: NavItem[];
  resumeHref: string;
  resumeLabel: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  name,
  nav,
  resumeHref,
  resumeLabel,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const nextThemeLabel =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header className="sticky top-0 z-40 border-b border-line header-backdrop surface-transition">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-ink hover:text-accent surface-transition whitespace-nowrap"
        >
          {name}
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-5"
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm text-ink-secondary hover:text-ink surface-transition whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              title={nextThemeLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
            >
              {theme === "dark" ? (
                <SunIcon className="h-4 w-4" />
              ) : (
                <MoonIcon className="h-4 w-4" />
              )}
            </button>

            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-accent px-3.5 text-sm font-medium text-accent-ink hover:bg-accent-hover surface-transition whitespace-nowrap"
            >
              <FileTextIcon className="h-3.5 w-3.5" />
              <span>{resumeLabel}</span>
            </a>
          </div>
        </div>
      </div>

      <nav
        aria-label="Mobile sections"
        className="flex items-center gap-4 overflow-x-auto border-t border-line/70 px-5 py-2 md:hidden"
      >
        {nav.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="text-xs font-medium text-ink-secondary hover:text-ink whitespace-nowrap surface-transition"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
