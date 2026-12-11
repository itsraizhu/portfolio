import { TIMELINE_ITEMS, type TimelineEntry } from "@/data/profile";

function OrganizationIcon({ kind }: { kind: TimelineEntry["icon"] }) {
  if (kind === "school") {
    return (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    );
  }
  if (kind === "trophy") {
    return (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
    </svg>
  );
}

export function ExperienceTimeline() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <div className="section-header-row experience-header-row">
          <div className="experience-title-wrap">
            <div
              className="experience-title-with-decor"
              style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}
            >
              <h2 className="section-title-experience">
                <span className="exp-word" data-i18n="exp_title_work">
                  Journey &amp;
                </span>{" "}
                <span className="exp-word" data-i18n="exp_title_exp">
                  Achievements
                </span>
              </h2>
            </div>
            <div className="section-sub-label" data-i18n-html="exp_sub_label">
              Education &amp; National Recognition
            </div>
          </div>
          <a href="#skills" className="pill-action-btn">
            <span data-i18n="btn_explore_skills">Explore Skills</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>

        <div className="career-timeline-wrapper">
          <div className="career-timeline-track-line" aria-hidden="true">
            <div className="career-timeline-track-fill" id="timelineTrackFill" />
            <div className="career-timeline-beacon" id="timelineBeacon" />
          </div>

          {TIMELINE_ITEMS.map((item) => (
            <div key={item.step} className="career-timeline-item" data-step={item.step}>
              <div className="timeline-node-column" aria-hidden="true">
                <div className={item.isLatest ? "timeline-node-dot is-latest" : "timeline-node-dot"} id={item.dotId}>
                  <span className="node-inner-dot" />
                  <span className="node-pulse-ring" />
                </div>
              </div>

              <div
                className={
                  item.isLatest
                    ? "experience-bento-panel is-latest-panel experience-card"
                    : "experience-bento-panel experience-card"
                }
              >
                <div className="bento-panel-header">
                  <div className="bento-title-meta">
                    <span
                      className={item.isAccentChip ? "bento-category-chip chip-accent" : "bento-category-chip"}
                      data-i18n-html={item.categoryKey}
                    >
                      {item.categoryDefault}
                    </span>
                    <h3 className="bento-role-title" data-i18n={item.roleKey}>
                      {item.roleDefault}
                    </h3>
                    <div className="bento-company-row">
                      <OrganizationIcon kind={item.icon} />
                      <span>{item.organization}</span>
                    </div>
                  </div>
                  <div className={item.isAccentBadge ? "bento-period-badge badge-latest" : "bento-period-badge"}>
                    <span data-i18n={item.periodKey}>{item.periodDefault}</span>
                  </div>
                </div>

                <ul className="bento-bullet-list">
                  {item.bullets.map((b) => (
                    <li key={b.key} className="bento-bullet-item">
                      <span className="bento-dash-icon" aria-hidden="true" />
                      <span data-i18n={b.key}>{b.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="bento-tags-row">
                  {item.tags.map((tag) => (
                    <span key={tag} className="bento-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
