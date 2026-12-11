import { PROFILE } from "@/data/profile";

const PHILOSOPHY_WORDS = [
  "Good",
  "software",
  "stays",
  "simple,",
  "solves",
  "a",
  "real",
  "problem,",
  "and",
  "feels",
  "effortless",
  "to",
  "use.",
];

export function HeroBioStage() {
  return (
    <>
      <div className="hero-bio-stage" id="heroBioStage">
        <section className="hero-section" id="hero">
          <div className="hero-main-container">
            <div className="neon-reveal-stage" id="neonRevealStage">
              <div className="neon-tube-fixture" id="neonTubeFixture" aria-hidden="true">
                <div className="neon-tube-mount mount-left" />
                <div className="neon-tube-glass">
                  <div className="neon-center-spark" id="neonCenterSpark" />
                  <div className="neon-tube-active" id="neonTubeActive">
                    <div className="neon-tube-core" />
                  </div>
                </div>
                <div className="neon-tube-mount mount-right" />
              </div>

              <div className="neon-light-projection" id="neonLightProjection" aria-hidden="true">
                <div className="neon-volumetric-beam" id="neonVolumetricBeam" />
                <div className="neon-spotlight-cone" id="neonSpotlightCone" />
              </div>

              <div className="hero-reveal-wrapper" id="heroRevealWrapper">
                <h1 className="hero-giant-typography">
                  <span className="title-word" data-i18n="hero_title_1">
                    INFORMATION
                  </span>
                  <span className="title-word" data-i18n="hero_title_2">
                    SYSTEMS
                  </span>
                </h1>
                <div className="hero-card-anchor" id="heroCardAnchor" />
              </div>
            </div>
          </div>
        </section>

        <section className="bio-section" id="bio">
          <span
            id="about"
            style={{
              position: "relative",
              top: -50,
              display: "block",
              visibility: "hidden",
              pointerEvents: "none",
            }}
            aria-hidden="true"
          />
          <div className="container">
            <div className="bio-grid">
              <div className="bio-col-left">
                <h2 className="bio-heading" data-i18n="bio_heading">
                  Hey!
                </h2>
                <p className="bio-text-lead" data-i18n-html="bio_text_lead">
                  Hi, I’m <span className="bio-name-highlight">{PROFILE.fullName}</span>, also known as{" "}
                  {PROFILE.nickname}. I’m an Information Systems student at Universitas Mulawarman focused on web
                  development and software engineering.
                </p>
              </div>

              <div className="bio-col-center">
                <div className="bio-card-placeholder" id="bioCardPlaceholder" />
              </div>

              <div className="bio-col-right">
                <p className="bio-paragraph" data-i18n="bio_paragraph_1">
                  I enjoy building web apps from the UI down to the backend, keeping things clean, practical, and easy
                  to maintain.
                </p>
                <p className="bio-paragraph" data-i18n="bio_paragraph_2">
                  Before college, I won 1st place in Web Development at Liga Digital Nasional, and I’m still learning by
                  building real projects every day.
                </p>
                <div className="bio-action-row" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvDownloadName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-action-btn cv-download-pill"
                    aria-label="Download CV PDF"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ width: 15, height: 15 }}
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span data-i18n="btn_download_cv">Download CV</span>
                  </a>
                  <a
                    href="#experience"
                    className="pill-action-btn"
                    id="heroBtnViewExperience"
                    aria-label="View Experience Section"
                  >
                    <span data-i18n="btn_view_experience">View Experience</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                  <a
                    href="#projects"
                    className="pill-action-btn"
                    id="heroBtnViewProjects"
                    style={{ background: "rgba(19, 36, 66, 0.65)" }}
                    aria-label="View Projects Section"
                  >
                    <span data-i18n="btn_view_projects">View Projects</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="shared-continuous-card hero-photo-card" id="sharedContinuousCard">
          <div className="flipper-inner-card" id="flipperInnerCard">
            <div className="card-face card-face-front">
              <svg
                viewBox="0 0 220 290"
                width="100%"
                height="100%"
                xmlns="http://www.w3.org/2000/svg"
                className="card-placeholder-svg"
                aria-label="Hero Avatar Illustration"
              >
                <defs>
                  <linearGradient id="userIconGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#DCEBFF" stopOpacity="0.88" />
                  </linearGradient>
                  <radialGradient id="userGlow" cx="50%" cy="48%" r="50%">
                    <stop offset="0%" stopColor="rgba(220, 235, 255, 0.45)" />
                    <stop offset="55%" stopColor="rgba(32, 74, 138, 0.28)" />
                    <stop offset="100%" stopColor="rgba(18, 40, 78, 0)" />
                  </radialGradient>
                </defs>
                <circle cx="110" cy="142" r="85" fill="url(#userGlow)" />
                <circle
                  cx="110"
                  cy="142"
                  r="70"
                  fill="none"
                  stroke="rgba(220, 235, 255, 0.42)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  filter="drop-shadow(0 0 6px rgba(32, 74, 138, 0.55))"
                />
                <circle cx="110" cy="118" r="30" fill="url(#userIconGradient)" />
                <path
                  d="M58 198 C58 158, 80 152, 110 152 C140 152, 162 158, 162 198 C162 203, 157 206, 150 206 L70 206 C63 206, 58 203, 58 198 Z"
                  fill="url(#userIconGradient)"
                />
              </svg>
            </div>
            <div className="card-face card-face-back">
              <img
                src={PROFILE.portraitPath}
                alt={`${PROFILE.fullName} (${PROFILE.nickname})`}
                className="portrait-img"
                loading="eager"
                fetchPriority="high"
                width={220}
                height={290}
              />
            </div>
          </div>
        </div>
      </div>

      <section className="philosophy-section" id="philosophy">
        <div className="container">
          <div className="philosophy-content">
            <p className="scrub-text-display" id="philosophyScrubText">
              {PHILOSOPHY_WORDS.map((word, idx) => (
                <span key={idx} className="scrub-word">
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
