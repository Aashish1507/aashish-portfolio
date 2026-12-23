import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Download, FolderUp, Menu, X } from 'lucide-react'
import { PERSONAL_INFO, discoveredAssets } from '../data/portfolio-data'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

interface NavbarProps {
  onNavigate: (selector: string) => void
  onOpenResume: () => void
  onOpenStudio?: () => void
}

export function Navbar({ onNavigate, onOpenResume, onOpenStudio }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const isDev = import.meta.env.DEV

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35, 0.65] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const handleNavClick = (id: string) => {
    setMenuOpen(false)
    onNavigate(`#${id}`)
  }

  return (
    <>
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a
            href="#home"
            id="nav-wordmark"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('home')
            }}
            aria-label="Aashish — Home"
          >
            AASHISH<span className="accent-dot">.</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    id={`nav-link-${item.id}`}
                    className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.id)
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            {isDev && onOpenStudio && (
              <button
                type="button"
                id="nav-studio-btn"
                className="nav-studio-btn"
                onClick={onOpenStudio}
                title="Local-only Media Studio (development mode only)"
              >
                <FolderUp size={13} />
                <span>Media</span>
              </button>
            )}
            <button
              type="button"
              id="nav-download-cv"
              className="btn btn-secondary btn-sm nav-download-btn"
              onClick={onOpenResume}
            >
              <Download size={14} />
              <span>{discoveredAssets.resume ? 'Download CV' : 'Resume'}</span>
            </button>
            <button
              type="button"
              id="nav-menu-toggle"
              className="menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-menu-top">
              <span className="brand-mark">
                AASHISH<span className="accent-dot">.</span>
              </span>
              <button
                type="button"
                id="mobile-menu-close"
                className="modal-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + idx * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={`#${item.id}`}
                    className={`mobile-nav-link ${activeId === item.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.id)
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="mono-index">0{idx + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mobile-menu-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenResume()
                }}
              >
                <Download size={16} />
                <span>{discoveredAssets.resume ? 'Download CV' : 'View Resume Status'}</span>
              </button>
              <div className="mobile-menu-links">
                <a href={PERSONAL_INFO.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram <ArrowUpRight size={12} style={{ display: 'inline' }} />
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRight size={12} style={{ display: 'inline' }} />
                </a>
                <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
