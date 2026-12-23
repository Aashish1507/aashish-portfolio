import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks/usePortfolioMotion'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [isPointer, setIsPointer] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer || prefersReducedMotion()) return

    document.body.classList.add('has-custom-cursor')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target as HTMLElement | null
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]')
      if (cursorTarget?.dataset.cursor) {
        setLabel(cursorTarget.dataset.cursor)
        setIsPointer(false)
      } else if (target?.closest('a, button, [role="button"], input, select')) {
        setLabel('')
        setIsPointer(true)
      } else {
        setLabel('')
        setIsPointer(false)
      }
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor"
        aria-hidden="true"
        style={{ opacity: visible && !label ? 1 : 0 }}
      >
        <div className="cursor-dot" />
      </div>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`cursor-ring ${label ? 'is-labeled' : ''} ${isPointer ? 'is-pointer' : ''}`}
        style={{ opacity: visible ? 1 : 0 }}
      >
        {label && <span className="cursor-label">{label}</span>}
      </div>
    </>
  )
}
