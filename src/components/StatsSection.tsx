import { useEffect, useRef, useState } from 'react'
import { Expand, Info } from 'lucide-react'
import { PERFORMANCE_STATS, discoveredAssets, portfolioOverrides } from '../data/portfolio-data'
import { prefersReducedMotion } from '../hooks/usePortfolioMotion'

interface StatsProps {
  onExpandImage: (src: string, title: string, caption: string) => void
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(prefersReducedMotion() ? value : 0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 1250
          const start = performance.now()
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 4)
            setDisplay(Math.round(eased * value))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref} className="stat-number">
      {display}
      <span className="stat-suffix">{suffix}</span>
    </span>
  )
}

export function StatsSection({ onExpandImage }: StatsProps) {
  const analyticsImage =
    portfolioOverrides.analyticsImageOverride ?? discoveredAssets.analytics[0]?.src ?? null

  return (
    <section id="stats" className="stats-section" aria-label="Performance highlights">
      <div className="container">
        <div className="stats-top-meta" data-reveal>
          <span className="section-eyebrow" style={{ marginBottom: 0 }}>
            Performance Highlights
          </span>
          <span className="stats-note">
            <Info size={14} aria-hidden="true" />
            {analyticsImage
              ? 'Supported by uploaded Instagram dashboard screenshot below'
              : 'Self-reported highlights (not live verified Instagram analytics)'}
          </span>
        </div>

        <div className="stats-grid" data-reveal data-delay="0.08">
          {PERFORMANCE_STATS.map((stat) => (
            <div key={stat.id} className="stat-cell">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <div className="stat-label">{stat.label}</div>
              <div className="stat-detail">{stat.detail}</div>
            </div>
          ))}
        </div>

        {analyticsImage && (
          <div className="analytics-proof-bar" data-reveal data-delay="0.14">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img
                src={analyticsImage}
                alt="Instagram Professional Dashboard screenshot showing 437.8K views in the last 30 days for @vaishnav157._"
                className="analytics-proof-thumb"
                style={{ objectPosition: 'center top' }}
                loading="lazy"
              />
              <div>
                <div className="stat-label" style={{ fontSize: '0.95rem' }}>
                  Instagram Dashboard Proof — 437.8K views (30 days)
                </div>
                <div className="stat-detail">
                  Original screenshot uploaded by Aashish · @vaishnav157._
                </div>
              </div>
            </div>
            <button
              type="button"
              id="expand-analytics-btn"
              className="btn btn-secondary btn-sm"
              onClick={() =>
                onExpandImage(
                  analyticsImage,
                  'Instagram Professional Dashboard — @vaishnav157._',
                  '437.8K views in the last 30 days · Original uploaded screenshot.'
                )
              }
            >
              <Expand size={14} />
              <span>Expand Screenshot</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
