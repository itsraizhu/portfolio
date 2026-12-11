import { PROFILE } from "@/data/profile";

export function FeaturedProjects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="section-header-row projects-header-row">
          <div className="projects-title-wrap">
            <h2 className="section-title-cursive" data-i18n="projects_title">
              Featured Projects
            </h2>
            <div className="section-sub-label" data-i18n-html="projects_sub_label">
              Coming Soon · Selected Works &amp; Case Studies
            </div>
          </div>
          <a
            href={`mailto:${PROFILE.email}?subject=Inquiry%20from%20Portfolio`}
            className="pill-action-btn"
            aria-label="Email Me"
          >
            <span data-i18n="btn_get_in_touch">Email Me</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: 16, height: 16 }}
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
        </div>

        <div
          className="projects-coming-soon"
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 28,
            padding: "clamp(48px, 7vw, 84px) clamp(24px, 5vw, 56px)",
            textAlign: "center",
            background: "linear-gradient(145deg, rgba(19, 36, 66, 0.55), rgba(8, 15, 29, 0.85))",
            border: "1px solid rgba(220, 235, 255, 0.16)",
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(220, 235, 255, 0.12)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            maxWidth: 860,
            margin: "16px auto 0",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 999,
              background: "rgba(220, 235, 255, 0.1)",
              border: "1px solid rgba(220, 235, 255, 0.25)",
              color: "#DCEBFF",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.78rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#DCEBFF",
                boxShadow: "0 0 12px #DCEBFF",
              }}
            />
            <span data-i18n="projects_coming_soon_badge">In Progress</span>
          </div>
          <h3
            style={{
              fontFamily: "'Clash Grotesk', 'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
              margin: "0 0 16px",
            }}
            data-i18n="projects_coming_soon_title"
          >
            Coming Soon
          </h3>
          <p
            style={{
              maxWidth: 560,
              margin: "0 auto 28px",
              color: "rgba(220, 235, 255, 0.78)",
              fontSize: "1.02rem",
              lineHeight: 1.7,
            }}
            data-i18n="projects_coming_soon_desc"
          >
            Selected web development &amp; software engineering case studies are currently being curated and documented.
            Stay tuned!
          </p>
          <a
            href={`mailto:${PROFILE.email}?subject=Project%20Collaboration%20Inquiry`}
            className="pill-action-btn"
            style={{ display: "inline-flex" }}
          >
            <span data-i18n="btn_get_in_touch">Email Me</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ width: 15, height: 15 }}>
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
