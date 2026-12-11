import { PROFILE } from "@/data/profile";

const EXPLORE_LINKS = [
  { href: "#bio", key: "footer_link_about", label: "About" },
  { href: "#experience", key: "footer_link_experience", label: "Experience" },
  { href: "#skills", key: "footer_link_skills", label: "Skills" },
  { href: "#projects", key: "footer_link_projects", label: "Projects" },
];

export function Footer() {
  return (
    <footer className="footer-dome-section" id="contact">
      <div className="footer-dome-aura" aria-hidden="true" />
      <div className="footer-dome-card">
        <div className="container footer-dome-content">
          <div className="footer-mitra-grid">
            <div className="footer-brand-col">
              <div className="footer-brand-header">
                <span className="footer-brand-name">{PROFILE.nickname}</span>
              </div>
              <p className="footer-brand-bio" data-i18n="footer_bio">
                Information Systems student at Universitas Mulawarman focused on modern web development and software
                engineering.
              </p>
              <div className="footer-brand-accent-pill" aria-hidden="true" />

              <div className="footer-wa-float-container">
                <a
                  href={`mailto:${PROFILE.email}?subject=Inquiry%20from%20Portfolio`}
                  className="footer-floating-wa-pill"
                  aria-label="Email Me"
                >
                  <span className="footer-wa-pulse-dot" aria-hidden="true" />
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
                  <span className="footer-wa-pill-text" data-i18n="btn_email_me">
                    Email Me
                  </span>
                  <svg
                    className="footer-wa-pill-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-nav-title" data-i18n="footer_col_explore">
                Explore
              </h4>
              <ul className="footer-nav-links">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="footer-nav-link">
                      <svg
                        className="footer-arrow-icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <line x1="4" y1="12" x2="19" y2="12" />
                        <polyline points="13 6 19 12 13 18" />
                      </svg>
                      <span data-i18n={link.key}>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-nav-title" data-i18n="footer_col_connect">
                Connect
              </h4>
              <ul className="footer-nav-links">
                <li>
                  <a href={`mailto:${PROFILE.email}?subject=Inquiry%20from%20Portfolio`} className="footer-nav-link">
                    <svg className="footer-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="4" y1="12" x2="19" y2="12" />
                      <polyline points="13 6 19 12 13 18" />
                    </svg>
                    <span>Email Me</span>
                  </a>
                </li>
                <li>
                  <a href={PROFILE.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                    <svg className="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <span>Instagram ({PROFILE.instagramHandle})</span>
                  </a>
                </li>
                <li>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                    <svg className="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-nav-title" data-i18n="footer_col_resources">
                Resources
              </h4>
              <ul className="footer-nav-links">
                <li>
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvDownloadName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-nav-link"
                  >
                    <svg className="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span data-i18n="footer_link_download_cv">Download CV</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${PROFILE.email}?subject=Inquiry%20from%20Portfolio`} className="footer-nav-link">
                    <svg className="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span data-i18n="footer_link_contact">Contact via Email</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <p className="footer-copyright-text" data-i18n="footer_copyright">
              &copy; 2026 {PROFILE.fullName} ({PROFILE.nickname}). All rights reserved.
            </p>
            <div className="footer-bottom-decor" aria-hidden="true">
              <span className="footer-decor-line" />
              <svg className="footer-decor-sparkle" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
              </svg>
              <span className="footer-decor-line" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
