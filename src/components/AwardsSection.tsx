import { Award, Expand } from 'lucide-react'
import {
  AWARD_PRIMARY,
  RECOGNITION_SECONDARY,
  discoveredAssets,
  portfolioOverrides,
} from '../data/portfolio-data'

interface AwardsProps {
  onExpandImage: (src: string, title: string, caption: string) => void
}

export function AwardsSection({ onExpandImage }: AwardsProps) {
  const trophyImage =
    portfolioOverrides.awardImageOverride ?? discoveredAssets.awards[0]?.src ?? null

  return (
    <section id="achievements" className="section" aria-label="Awards and recognition">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="header-main">
            <span className="section-eyebrow">07 / Recognition</span>
            <h2 className="section-title">
              Awards &amp; <span className="section-title-accent">leadership.</span>
            </h2>
          </div>
          <div className="header-aside">
            <p className="section-lead">
              Verified institutional recognition for creative consistency and campus media leadership.
            </p>
          </div>
        </div>

        <div className="award-stage" data-reveal>
          <div className="award-content">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', color: 'var(--accent)', fontFamily: 'var(--font-display)', fontSize: '0.76rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              <Award size={16} aria-hidden="true" />
              <span>Primary Achievement</span>
            </div>
            <h3 className="award-title">{AWARD_PRIMARY.title}</h3>
            <div className="award-meta">
              <span>{AWARD_PRIMARY.issuer}</span>
              <span>{AWARD_PRIMARY.date}</span>
            </div>
            <p className="award-desc">{AWARD_PRIMARY.description}</p>
          </div>

          <div className="award-media">
            {trophyImage ? (
              <button
                type="button"
                className="award-photo-btn"
                data-cursor="ZOOM"
                onClick={() =>
                  onExpandImage(
                    trophyImage,
                    AWARD_PRIMARY.title,
                    `${AWARD_PRIMARY.issuer} · ${AWARD_PRIMARY.date}`
                  )
                }
              >
                <img
                  src={trophyImage}
                  alt="Original trophy photograph for Content Creator of the Month awarded by Geeta University"
                  loading="eager"
                  decoding="async"
                />
                <span
                  style={{
                    position: 'absolute',
                    right: '0.85rem',
                    bottom: '0.85rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.8rem',
                    background: 'rgba(11,11,13,0.82)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-display)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Expand size={12} /> Full preview
                </span>
              </button>
            ) : (
              <div className="award-monument" aria-label="Award citation card — original trophy photo can be added to public/images/awards/">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-index">AWARDED · SEP</span>
                  <span className="tag-minimal tag-accent">Verified Honour</span>
                </div>
                <div>
                  <div className="award-monument-year">2026</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', color: 'var(--text-primary)', marginTop: '0.5rem' }}>
                    {AWARD_PRIMARY.issuer}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                    Original trophy photo can be added anytime in <span className="code-chip">public/images/awards/</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="award-leadership-card" data-reveal data-delay="0.08">
          <div style={{ gridColumn: '1 / span 4' }}>
            <span className="mono-index">ADDITIONAL RECOGNITION</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.025em', marginTop: '0.35rem' }}>
              {RECOGNITION_SECONDARY.title}
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--accent)', fontFamily: 'var(--font-display)', marginTop: '0.25rem' }}>
              {RECOGNITION_SECONDARY.date}
            </p>
          </div>
          <div style={{ gridColumn: '5 / span 8' }}>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {RECOGNITION_SECONDARY.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
