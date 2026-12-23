import { EXPERIENCE_TIMELINE } from '../data/portfolio-data'

export function ExperienceSection() {
  return (
    <section id="experience" className="section" aria-label="Professional experience">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="header-main">
            <span className="section-eyebrow">05 / Career Timeline</span>
            <h2 className="section-title">
              Hands-on <span className="section-title-accent">experience.</span>
            </h2>
          </div>
          <div className="header-aside">
            <p className="section-lead">
              Approximately two years across university media leadership, freelance editing, event production, and digital marketing.
            </p>
          </div>
        </div>

        <div className="timeline">
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-track-fill" />
          </div>

          {EXPERIENCE_TIMELINE.map((role, index) => (
            <article
              key={role.id}
              className={`timeline-item ${role.isSecondary ? 'is-secondary' : ''}`}
              data-reveal
              data-delay={Math.min(index * 0.05, 0.25)}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-aside">
                  <span className="timeline-period">{role.period}</span>
                  <span className="timeline-location">{role.location}</span>
                  <span className="mono-index" style={{ marginTop: '0.2rem' }}>
                    {role.employmentType}
                  </span>
                </div>

                <div className="timeline-main">
                  <h3 className="timeline-role">{role.role}</h3>
                  <div className="timeline-org">{role.organization}</div>
                  <ul className="timeline-bullets">
                    {role.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {role.contextNote && (
                    <p className="timeline-context-note">{role.contextNote}</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
