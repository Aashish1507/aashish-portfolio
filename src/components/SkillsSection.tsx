import { SKILL_GROUPS } from '../data/portfolio-data'

export function SkillsSection() {
  return (
    <section id="skills" className="section section-surface" aria-label="Skills and tools">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="header-main">
            <span className="section-eyebrow">06 / Capabilities</span>
            <h2 className="section-title">
              Skills, craft &amp; <span className="section-title-accent">toolkit.</span>
            </h2>
          </div>
          <div className="header-aside">
            <p className="section-lead">
              Primary creative workflow anchored in <strong>Canva</strong> and <strong>CapCut</strong>, supported by digital marketing fundamentals and story-first direction.
            </p>
          </div>
        </div>

        <div className="skills-accordion">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`skill-row ${group.isSecondary ? 'is-secondary' : ''}`}
              data-reveal
            >
              <div className="skill-row-head">
                <span className="mono-index">{group.index}</span>
                <div>
                  <h3 className="skill-row-title">{group.title}</h3>
                  <p className="skill-row-summary">{group.summary}</p>
                </div>
              </div>

              <div className="skill-row-tags">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={`skill-chip ${item.primary ? 'is-primary' : ''}`}
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
