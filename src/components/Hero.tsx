import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { PERSONAL_INFO, discoveredAssets } from '../data/portfolio-data'
import { prefersReducedMotion } from '../hooks/usePortfolioMotion'
import { MagneticWrap } from './MagneticWrap'

gsap.registerPlugin(ScrollTrigger)

interface HeroProps {
  onNavigate: (selector: string) => void
  onOpenResume: () => void
}

export function Hero({ onNavigate, onOpenResume }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const portrait = discoveredAssets.portrait

  useEffect(() => {
    if (prefersReducedMotion() || !heroRef.current || !mediaRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(mediaRef.current, {
        yPercent: 9,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="hero" aria-label="Introduction">
      <div className="hero-ambient" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div
            className="hero-meta-line"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="availability-inline">
              <span className="availability-dot" aria-hidden="true" />
              Available for opportunities
            </span>
            <span>{PERSONAL_INFO.location}</span>
          </motion.div>

          <div className="hero-title-mask">
            <motion.h1
              className="hero-title"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              AASHISH<span className="accent-dot">.</span>
            </motion.h1>
          </div>

          <motion.p
            className="hero-role"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {PERSONAL_INFO.heroSubtitle}
          </motion.p>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            “{PERSONAL_INFO.tagline}”
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticWrap>
              <button
                type="button"
                id="hero-explore-btn"
                className="btn btn-primary"
                onClick={() => onNavigate('#work')}
              >
                <span>Explore My Work</span>
                <ArrowUpRight size={16} />
              </button>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                id="hero-hire-btn"
                className="btn btn-secondary"
                onClick={() => onNavigate('#contact')}
              >
                Hire Me
              </button>
            </MagneticWrap>

            <MagneticWrap strength={0.18}>
              <button
                type="button"
                id="hero-resume-btn"
                className="btn btn-ghost"
                onClick={onOpenResume}
              >
                <Download size={15} />
                <span>Download Resume</span>
              </button>
            </MagneticWrap>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, clipPath: 'inset(12% 0 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.05, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="portrait-frame" data-cursor={portrait ? 'PROFILE' : 'AASHISH'}>
            <div ref={mediaRef} className="portrait-mask-inner">
              {portrait ? (
                <>
                  <img
                    src={portrait.src}
                    alt={portrait.alt}
                    className="portrait-image"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="portrait-vignette" aria-hidden="true" />
                </>
              ) : (
                <div className="portrait-monogram-plate" aria-label="Editorial brand plate — awaiting original portrait 408.jpg">
                  <span className="plate-corner tl" aria-hidden="true" />
                  <span className="plate-corner tr" aria-hidden="true" />
                  <span className="plate-corner bl" aria-hidden="true" />
                  <span className="plate-corner br" aria-hidden="true" />

                  <div className="plate-top">
                    <span>VISUAL PORTFOLIO · 2026</span>
                    <span>9:16 / 4:5</span>
                  </div>

                  <div className="plate-monogram" aria-hidden="true">
                    A<span>.</span>
                  </div>

                  <div className="plate-bottom">
                    <div>
                      <div className="plate-bottom-label">Creative Direction</div>
                      <div className="plate-bottom-sub">Content · Video · Photography · Strategy</div>
                    </div>
                    <span className="mono-index">408.JPG</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="portrait-caption">
            <span>{portrait ? 'Original Portrait' : 'Geeta University · Shutter Stories'}</span>
            <span>{PERSONAL_INFO.coordinates}</span>
          </div>
        </motion.div>
      </div>

      <div className="container hero-bottom-bar">
        <button
          type="button"
          id="hero-scroll-indicator"
          className="hero-scroll-btn"
          onClick={() => onNavigate('#stats')}
        >
          <span className="scroll-line" aria-hidden="true" />
          <span>Scroll to explore</span>
          <ArrowDown size={13} />
        </button>

        <div className="hero-quick-socials">
          <a href={PERSONAL_INFO.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PERSONAL_INFO.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
