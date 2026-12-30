import type { NavItem, ResumeConfig, ThemeMode } from "../types/portfolio";
import { MoonIcon, SunIcon } from "./Icons";
import { ResumeActions } from "./ResumeActions";

interface HeaderProps {
  name: string;
  nav: NavItem[];
  resume: ResumeConfig;
  skipToContentLabel: string;
  switchToLightLabel: string;
  switchToDarkLabel: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  name,
  nav,
  resume,
  skipToContentLabel,
  switchToLightLabel,
  switchToDarkLabel,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const nextThemeLabel =
    theme === "dark" ? switchToLightLabel : switchToDarkLabel;

  return (
    <header className="sticky top-0 z-40 border-b border-line header-backdrop surface-transition">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-accent-ink"
      >
        {skipToContentLabel}
      </a>

      <div className="mx-auto flex h-12 max-w-content items-center justify-between gap-3 px-5 sm:px-6">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-ink hover:text-accent surface-transition whitespace-nowrap"
        >
          {name}
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <nav
            aria-label="Sections"
            className="hidden sm:flex items-center gap-4"
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-[13px] text-ink-secondary hover:text-ink surface-transition whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <ResumeActions resume={resume} variant="subtle" />

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={nextThemeLabel}
              title={nextThemeLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink surface-transition"
            >
              {theme === "dark" ? (
                <SunIcon className="h-3.5 w-3.5" />
              ) : (
                <MoonIcon className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
