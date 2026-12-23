import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolio-data'

const MARQUEE_DISCIPLINES = [
  'Content Creation',
  'Short-Form Video Editing',
  'Campus Storytelling',
  'Event Photography',
  'Cinematic Videography',
  'Social Media Strategy',
  'Visual Design',
  'Creative Direction',
]

export function AboutSection() {
  return (
    <section id="about" className="section" aria-label="About Aashish">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="header-main">
            <span className="section-eyebrow">01 / Profile</span>
            <h2 className="section-title">
              Visual craft built for <span className="section-title-accent">real audiences.</span>
            </h2>
          </div>
          <div className="header-aside">
            <p className="section-lead">
              Merging hands-on camera work, tight editing rhythm, and practical digital marketing fundamentals.
            </p>
          </div>
        </div>

        <div className="about-grid">
          <aside className="about-left" data-reveal>
            <p className="about-statement">
              Story-driven media, <em>purposeful editing</em>, and brand-first execution.
            </p>

            <dl className="about-fact-list">
              <div className="about-fact-row">
                <dt className="about-fact-key">Base</dt>
                <dd className="about-fact-val">{PERSONAL_INFO.location}</dd>
              </div>
              <div className="about-fact-row">
                <dt className="about-fact-key">Current</dt>
                <dd className="about-fact-val">Content Creator · Geeta University</dd>
              </div>
              <div className="about-fact-row">
                <dt className="about-fact-key">Leadership</dt>
                <dd className="about-fact-val">President · Shutter Stories</dd>
              </div>
              <div className="about-fact-row">
                <dt className="about-fact-key">Primary Tools</dt>
                <dd className="about-fact-val">Canva · CapCut · VN Editor</dd>
              </div>
              <div className="about-fact-row">
                <dt className="about-fact-key">Education</dt>
                <dd className="about-fact-val">BCA (Hons) Cyber Security</dd>
              </div>
            </dl>
          </aside>

          <div className="about-right" data-reveal data-delay="0.1">
            <p className="about-lead-p">{ABOUT_PARAGRAPHS[0]}</p>
            <p className="about-body-p">{ABOUT_PARAGRAPHS[1]}</p>
            <p className="about-body-p">{ABOUT_PARAGRAPHS[2]}</p>
            <p className="about-body-p">{ABOUT_PARAGRAPHS[3]}</p>
          </div>
        </div>
      </div>

      <div className="discipline-marquee" aria-hidden="true">
        {[0, 1].map((dup) => (
          <div className="marquee-track" key={dup}>
            {MARQUEE_DISCIPLINES.map((label) => (
              <span className="marquee-item" key={`${dup}-${label}`}>
                <span>{label}</span>
                <span className="marquee-sep" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
