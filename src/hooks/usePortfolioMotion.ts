import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector(selector)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: -24, duration: 1.05 })
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }
  }

  return { scrollToTarget, lenisRef }
}

export function useScrollReveal(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const delay = Number(el.dataset.delay ?? 0)
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })

      const progressBar = document.querySelector<HTMLElement>('.scroll-progress')
      if (progressBar) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        })
      }

      const timelineFill = document.querySelector<HTMLElement>('.timeline-track-fill')
      const timelineWrap = document.querySelector<HTMLElement>('.timeline')
      if (timelineFill && timelineWrap) {
        gsap.to(timelineFill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrap,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.35,
          },
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [containerRef])
}
