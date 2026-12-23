import { useCallback, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { StatsSection } from './components/StatsSection'
import { AboutSection } from './components/AboutSection'
import { ProjectsSection } from './components/ProjectsSection'
import { VideoShowcase } from './components/VideoShowcase'
import { PhotographySection } from './components/PhotographySection'
import { ExperienceSection } from './components/ExperienceSection'
import { SkillsSection } from './components/SkillsSection'
import { AwardsSection } from './components/AwardsSection'
import { EducationContactSection } from './components/EducationContactSection'
import { ProjectModal } from './components/ProjectModal'
import { LightboxModal, type LightboxSlide } from './components/LightboxModal'
import { ResumeModal } from './components/ResumeModal'
import { MediaStudioModal } from './components/MediaStudioModal'
import { useScrollReveal, useSmoothScroll } from './hooks/usePortfolioMotion'
import type { DiscoveredPhoto, ProjectItem } from './data/portfolio-data'

export function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const { scrollToTarget } = useSmoothScroll()
  useScrollReveal(rootRef)

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [studioOpen, setStudioOpen] = useState(false)
  const [lightboxState, setLightboxState] = useState<{
    open: boolean
    slides: LightboxSlide[]
    index: number
  }>({ open: false, slides: [], index: 0 })

  const openSingleImage = useCallback((src: string, title: string, caption: string) => {
    setLightboxState({ open: true, slides: [{ src, title, caption }], index: 0 })
  }, [])

  const openPhotoGallery = useCallback((photos: DiscoveredPhoto[], index: number) => {
    setLightboxState({
      open: true,
      slides: photos.map((p) => ({ src: p.src, title: p.title, caption: `${p.category} photography` })),
      index,
    })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="scroll-progress" aria-hidden="true" />
        <div className="grain-overlay" aria-hidden="true" />
        <CustomCursor />

        <Navbar
          onNavigate={scrollToTarget}
          onOpenResume={() => setResumeOpen(true)}
          onOpenStudio={import.meta.env.DEV ? () => setStudioOpen(true) : undefined}
        />

        <main id="main-content">
          <Hero onNavigate={scrollToTarget} onOpenResume={() => setResumeOpen(true)} />
          <StatsSection onExpandImage={openSingleImage} />
          <AboutSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <VideoShowcase />
          <PhotographySection onOpenLightbox={openPhotoGallery} />
          <ExperienceSection />
          <SkillsSection />
          <AwardsSection onExpandImage={openSingleImage} />
          <EducationContactSection
            onOpenResume={() => setResumeOpen(true)}
            onExpandImage={openSingleImage}
          />
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenImage={openSingleImage}
        />

        <LightboxModal
          slides={lightboxState.slides}
          index={lightboxState.index}
          isOpen={lightboxState.open}
          onChangeIndex={(next) => setLightboxState((prev) => ({ ...prev, index: next }))}
          onClose={() => setLightboxState((prev) => ({ ...prev, open: false }))}
        />

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

        {import.meta.env.DEV && (
          <MediaStudioModal isOpen={studioOpen} onClose={() => setStudioOpen(false)} />
        )}
      </div>
    </MotionConfig>
  )
}

export default App
