import { PROFILE, SKILL_TABS } from "@/data/profile";

export function SkillsShowcase() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="section-header-row skills-header-row">
          <div className="skills-title-wrap">
            <h2 className="section-title-cursive" data-i18n-html="skills_title">
              Skills &amp; Capabilities
            </h2>
            <div className="section-sub-label" data-i18n-html="skills_sub_label">
              Core Competencies &amp; Technical Capabilities
            </div>
          </div>

          <div className="skills-header-actions">
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-action-btn cv-download-btn"
              aria-label={`Download ${PROFILE.fullName} CV PDF`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="cv-download-icon"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span data-i18n="btn_download_cv">Download CV</span>
              <span className="cv-badge-pill">PDF</span>
            </a>
          </div>
        </div>

        <div className="skills-arc-showcase" id="skillsArcShowcase" data-active-index="0">
          <div className="skills-arc-col">
            <div className="skills-arc-dial-stage" id="skillsArcDialStage">
              <div className="arc-ambient-glow" aria-hidden="true" />

              <svg
                className="arc-svg-track"
                viewBox="0 0 320 480"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="arcFadeGrad" x1="0" y1="0" x2="0" y2="480" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="12%" stopColor="#FFFFFF" stopOpacity="0.3" />
                    <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.85" />
                    <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                  <mask id="arcTrackMask" maskUnits="userSpaceOnUse" x="0" y="-30" width="320" height="540">
                    <rect x="0" y="-30" width="320" height="540" fill="url(#arcFadeGrad)" />
                  </mask>
                  <linearGradient id="arcLuminousGrad" x1="0" y1="0" x2="0" y2="480" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="rgba(220, 235, 255, 0.05)" />
                    <stop offset="28%" stopColor="rgba(220, 235, 255, 0.45)" />
                    <stop offset="50%" stopColor="#FFFFFF" />
                    <stop offset="72%" stopColor="rgba(220, 235, 255, 0.45)" />
                    <stop offset="100%" stopColor="rgba(220, 235, 255, 0.05)" />
                  </linearGradient>
                  <filter id="arcGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <g mask="url(#arcTrackMask)">
                  <path d="M 6 -10 A 260 260 0 0 1 6 490" stroke="rgba(220, 235, 255, 0.16)" strokeWidth="2" fill="none" />
                  <path
                    d="M 6 -10 A 260 260 0 0 1 6 490"
                    stroke="url(#arcLuminousGrad)"
                    strokeWidth="2"
                    fill="none"
                    filter="url(#arcGlowFilter)"
                  />
                </g>
              </svg>

              <div className="arc-dial-nodes" role="tablist" aria-label="Skills Capabilities Selector">
                {SKILL_TABS.map((tab) => (
                  <button
                    key={tab.index}
                    type="button"
                    className={tab.index === 0 ? "arc-node-btn is-active" : "arc-node-btn"}
                    data-index={tab.index}
                    role="tab"
                    aria-selected={tab.index === 0 ? "true" : "false"}
                    id={`arcTab${tab.index}`}
                    aria-controls="skillsContentPanel"
                    aria-label={tab.ariaLabel}
                  >
                    <span className="arc-node-dot" aria-hidden="true" />
                    <span className="arc-node-num">{tab.num}</span>
                  </button>
                ))}
              </div>

              <div className="arc-nav-arrows">
                <button type="button" className="arc-arrow-btn" id="arcNavPrev" aria-label="Previous Skill Capability">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                </button>
                <span className="arc-nav-fraction">
                  <span id="arcCurrentIdxText">01</span> / 04
                </span>
                <button type="button" className="arc-arrow-btn" id="arcNavNext" aria-label="Next Skill Capability">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="skills-content-col">
            <div className="skills-dynamic-panel skill-item" id="skillsContentPanel" role="tabpanel" aria-labelledby="arcTab0">
              <div className="dynamic-panel-header">
                <div className="panel-icon-wrap" id="skillIconWrap" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
              </div>

              <h3 className="dynamic-skill-title" id="skillTitle">
                Modern Web Development
              </h3>
              <p className="dynamic-skill-desc" id="skillDesc">
                Building fast, responsive, and accessible web applications using modern frontend frameworks, semantic
                markup, and clean component architecture.
              </p>

              <div className="dynamic-badges-section">
                <div className="dynamic-badges-label" data-i18n="skills_competency_label">
                  Competency Stack:
                </div>
                <div className="dynamic-badges-grid" id="skillBadgesGrid">
                  {["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"].map((badge) => (
                    <span key={badge} className="dynamic-skill-badge">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill-focus-section">
                <div className="skill-focus-header">
                  <span className="skill-focus-label" id="skillTelemetryTitle" data-i18n="skill_1_focus_label">
                    Key Frontend Focus
                  </span>
                </div>
                <div className="circular-discs-container" id="skillsDiscsContainer">
                  <div
                    className="circular-disc disc-burgundy-glass is-first"
                    data-disc-index="0"
                    style={{ ["--disc-index" as string]: 0, zIndex: 10 }}
                  >
                    <div className="disc-inner-content">
                      <span className="disc-title">Responsive UI</span>
                      <p className="disc-desc">Adaptive layouts and fluid interactions across desktop and mobile viewports.</p>
                    </div>
                  </div>
                  <div
                    className="circular-disc disc-burgundy-glass"
                    data-disc-index="1"
                    style={{ ["--disc-index" as string]: 1, zIndex: 11 }}
                  >
                    <div className="disc-inner-content">
                      <span className="disc-title">Component Architecture</span>
                      <p className="disc-desc">Reusable, type-safe UI components with maintainable state management.</p>
                    </div>
                  </div>
                  <div
                    className="circular-disc disc-burgundy-glass"
                    data-disc-index="2"
                    style={{ ["--disc-index" as string]: 2, zIndex: 12 }}
                  >
                    <div className="disc-inner-content">
                      <span className="disc-title">Web Performance</span>
                      <p className="disc-desc">Fast loading times, clean asset optimization, and smooth animations.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
