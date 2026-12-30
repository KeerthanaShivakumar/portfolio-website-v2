import { useCallback, useEffect, useState } from "react";
import { EducationSection } from "./components/EducationSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { ResumeView } from "./components/ResumeView";
import { SkillsSection } from "./components/SkillsSection";
import { TrackPillars } from "./components/TrackPillars";
import { WritingSection } from "./components/WritingSection";
import { portfolioData } from "./data/portfolio";
import { useTheme } from "./hooks/useTheme";
import { useTrackFilter } from "./hooks/useTrackFilter";

function isResumePathname(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "").toLowerCase();
  return normalized === "/resume" || normalized === "/resume.pdf";
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { activeTrack, setActiveTrack } = useTrackFilter();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.pathname : "/",
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    if (typeof window === "undefined") {
      return;
    }
    window.history.pushState({}, "", nextPath);
    setPathname(window.location.pathname);
    window.scrollTo({ top: 0 });
  }, []);

  const handleOpenResumeView = useCallback(() => {
    navigate(portfolioData.links.resumeWebPath);
  }, [navigate]);

  const handleBackHome = useCallback(() => {
    const target =
      activeTrack === "all"
        ? "/"
        : `/?track=${encodeURIComponent(activeTrack)}`;
    navigate(target);
  }, [activeTrack, navigate]);

  if (isResumePathname(pathname)) {
    return (
      <ResumeView
        data={portfolioData}
        theme={theme}
        onToggleTheme={toggleTheme}
        onBack={handleBackHome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header
        name={portfolioData.name}
        nav={portfolioData.nav}
        resumeHref={portfolioData.links.resumePdfPath}
        resumeLabel={portfolioData.labels.resumeCta}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero
          name={portfolioData.name}
          location={portfolioData.location}
          currentContext={portfolioData.currentContext}
          positioningLine={portfolioData.positioningLine}
          summary={portfolioData.summary}
          links={portfolioData.links}
          tracks={portfolioData.tracks}
          activeTrack={activeTrack}
          onSelectTrack={setActiveTrack}
          onOpenResumeView={handleOpenResumeView}
          allRolesLabel={portfolioData.labels.allRoles}
          filterLabel={portfolioData.labels.filterLabel}
          filterHint={portfolioData.labels.filterHint}
          resumeCta={portfolioData.labels.resumeCta}
          resumePrintView={portfolioData.labels.resumePrintView}
          copyEmailLabel={portfolioData.labels.copyEmail}
          copiedEmailLabel={portfolioData.labels.copiedEmail}
        />

        <TrackPillars
          section={portfolioData.sections.pillars}
          tracks={portfolioData.tracks}
          activeTrack={activeTrack}
          onSelectTrack={setActiveTrack}
        />

        <ExperienceSection
          section={portfolioData.sections.experience}
          items={portfolioData.experience}
          activeTrack={activeTrack}
        />

        <ProjectsSection
          section={portfolioData.sections.projects}
          items={portfolioData.projects}
          tracks={portfolioData.tracks}
          activeTrack={activeTrack}
          onSelectTrack={setActiveTrack}
          showAllLabel={portfolioData.labels.showAllProjects}
        />

        <SkillsSection
          section={portfolioData.sections.skills}
          categories={portfolioData.skills}
          activeTrack={activeTrack}
        />

        <WritingSection
          section={portfolioData.sections.writing}
          items={portfolioData.writing}
          mediumUrl={portfolioData.links.medium}
          moreOnMediumLabel={portfolioData.labels.moreOnMedium}
          activeTrack={activeTrack}
        />

        <EducationSection
          section={portfolioData.sections.education}
          education={portfolioData.education}
          certifications={portfolioData.certifications}
          certificationsTitle={portfolioData.labels.certificationsTitle}
        />
      </main>

      <Footer
        links={portfolioData.links}
        footerNote={portfolioData.labels.footerNote}
        resumeLabel={portfolioData.labels.resumeCta}
        copyEmailLabel={portfolioData.labels.copyEmail}
        copiedEmailLabel={portfolioData.labels.copiedEmail}
      />
    </div>
  );
}
