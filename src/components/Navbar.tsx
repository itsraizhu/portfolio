import { NAV_LINKS, PROFILE } from "@/data/profile";

export function Navbar() {
  return (
    <>
      <aside className="standalone-lang-header" aria-label="Language Controls">
        <div
          className="standalone-lang-switcher"
          id="langSwitcher"
          role="group"
          aria-label="Pilih Bahasa / Language Selector"
        >
          <button
            type="button"
            className="lang-label-btn"
            data-lang="id"
            id="langBtnID"
            aria-label="Beralih ke Bahasa Indonesia"
          >
            ID
          </button>
          <button
            type="button"
            className="lang-toggle-track"
            id="langToggleTrack"
            role="switch"
            aria-checked="true"
            aria-label="Toggle language between ID and ENG"
          >
            <span className="lang-toggle-knob" id="langToggleKnob" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lang-label-btn is-active"
            data-lang="en"
            id="langBtnEN"
            aria-label="Switch to English"
          >
            ENG
          </button>
        </div>
      </aside>

      <header className="floating-nav-wrapper" id="floatingNavWrapper">
        <nav className="floating-pill-navbar is-collapsed" id="floatingPillNavbar" aria-label="Main Navigation">
          <button
            type="button"
            className="navbar-brand-logo"
            id="navBrandLogo"
            aria-expanded="false"
            aria-controls="navbarNavLinks"
            aria-label="Toggle menu navigasi / Kembali ke atas"
          >
            <span className="brand-text">
              {PROFILE.nickname}
              <span className="brand-dot">.</span>
            </span>
          </button>

          <div className="navbar-nav-links" id="navbarNavLinks">
            <div className="navbar-active-pill" id="navbarActivePill" aria-hidden="true" />
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.section}
                href={link.href}
                className={idx === 0 ? "navbar-link active" : "navbar-link"}
                data-section={link.section}
                data-i18n={link.i18nKey}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
