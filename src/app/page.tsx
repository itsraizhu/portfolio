import { Navbar } from "@/components/Navbar";
import { HeroBioStage } from "@/components/HeroBioStage";
import { TechMarquee } from "@/components/TechMarquee";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillsShowcase } from "@/components/SkillsShowcase";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Footer } from "@/components/Footer";
import { PortfolioRuntime } from "@/components/PortfolioRuntime";

export default function HomePage() {
  return (
    <div id="portfolio-app-root">
      <div id="ghost-cursor-stage" className="ghost-cursor-stage" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <div className="ambient-glow-top" aria-hidden="true" />

      <Navbar />

      <main>
        <HeroBioStage />
        <TechMarquee />
        <ExperienceTimeline />
        <SkillsShowcase />
        <FeaturedProjects />
        <Footer />
      </main>

      <div
        className="project-modal-backdrop"
        id="projectModalBackdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="projectModalTitle"
      >
        <div className="project-modal-box" id="projectModalBox">
          <button className="modal-close-btn" id="projectModalClose" aria-label="Close project modal">
            ✕
          </button>
          <div id="projectModalContent" />
        </div>
      </div>

      <PortfolioRuntime />
    </div>
  );
}
