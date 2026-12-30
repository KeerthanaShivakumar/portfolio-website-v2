import { ExperienceSection } from "./components/ExperienceSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { portfolioData } from "./data/portfolio";
import { useTheme } from "./hooks/useTheme";

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header
        name={portfolioData.name}
        nav={portfolioData.nav}
        resume={portfolioData.resume}
        skipToContentLabel={portfolioData.labels.skipToContent}
        switchToLightLabel={portfolioData.labels.switchToLight}
        switchToDarkLabel={portfolioData.labels.switchToDark}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero data={portfolioData} />
        <ExperienceSection
          heading={portfolioData.labels.experienceHeading}
          items={portfolioData.experience}
        />
        <ProjectsSection
          heading={portfolioData.labels.projectsHeading}
          items={portfolioData.projects}
        />
      </main>

      <Footer data={portfolioData} />
    </div>
  );
}
