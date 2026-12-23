import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export interface LightboxSlide {
  src: string
  title: string
  caption?: string
}

interface LightboxModalProps {
  slides: LightboxSlide[]
  index: number
  isOpen: boolean
  onChangeIndex: (next: number) => void
  onClose: () => void
}

export function LightboxModal({ slides, index, isOpen, onChangeIndex, onClose }: LightboxModalProps) {
  const touchStartX = useRef<number | null>(null)
  const slide = slides[index]
  const hasMultiple = slides.length > 1

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (hasMultiple && e.key === 'ArrowRight') onChangeIndex((index + 1) % slides.length)
      if (hasMultiple && e.key === 'ArrowLeft') onChangeIndex((index - 1 + slides.length) % slides.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, index, slides.length, hasMultiple, onChangeIndex, onClose])

  return (
    <AnimatePresence>
      {isOpen && slide && (
        <motion.div
          className="modal-backdrop"
          style={{ padding: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={slide.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(e) => {
            if (!hasMultiple || touchStartX.current === null) return
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
            const delta = endX - touchStartX.current
            if (Math.abs(delta) > 48) {
              if (delta < 0) onChangeIndex((index + 1) % slides.length)
              else onChangeIndex((index - 1 + slides.length) % slides.length)
            }
            touchStartX.current = null
          }}
        >
          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top">
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600 }}>
                  {slide.title}
                </div>
                {slide.caption && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{slide.caption}</div>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                {hasMultiple && (
                  <span className="mono-index">
                    {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                )}
                <button type="button" className="modal-close" aria-label="Close lightbox" onClick={onClose}>
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="lightbox-center">
              {hasMultiple && (
                <button
                  type="button"
                  className="lightbox-nav-btn prev"
                  aria-label="Previous image"
                  onClick={() => onChangeIndex((index - 1 + slides.length) % slides.length)}
                >
                  <ChevronLeft size={20} />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.title}
                  className="lightbox-img"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>

              {hasMultiple && (
                <button
                  type="button"
                  className="lightbox-nav-btn next"
                  aria-label="Next image"
                  onClick={() => onChangeIndex((index + 1) % slides.length)}
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            <div style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-display)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              {hasMultiple ? 'Use arrow keys or swipe to navigate · Esc to close' : 'Press Esc to close'}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
