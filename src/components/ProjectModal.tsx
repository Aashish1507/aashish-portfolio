import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import { InstagramIcon } from './BrandIcons'
import { PERSONAL_INFO, type ProjectItem } from '../data/portfolio-data'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
  onOpenImage: (src: string, title: string, caption: string) => void
}

export function ProjectModal({ project, onClose, onOpenImage }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="mono-index">CASE BRIEF · {project.index}</span>
                <h2 id="project-modal-title" className="modal-title" style={{ marginTop: '0.35rem' }}>
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                id="project-modal-close"
                className="modal-close"
                aria-label="Close project details"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-meta-grid">
              <div>
                <div className="modal-meta-key">Context</div>
                <div className="modal-meta-val">{project.context}</div>
              </div>
              <div>
                <div className="modal-meta-key">Disciplines</div>
                <div className="modal-meta-val">{project.categories.join(', ')}</div>
              </div>
              <div>
                <div className="modal-meta-key">Contribution</div>
                <div className="modal-meta-val">{project.contribution}</div>
              </div>
            </div>

            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
              {project.description}
            </p>

            {project.media.length > 0 ? (
              <div className="modal-gallery">
                {project.media.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    style={{ textAlign: 'left', overflow: 'hidden', borderRadius: '4px' }}
                    onClick={() => onOpenImage(src, `${project.title} — Frame ${i + 1}`, project.context)}
                  >
                    <img src={src} alt={`${project.title} frame ${i + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="resume-fallback-card">
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  Original images and videos for <strong style={{ color: 'var(--text-primary)' }}>{project.title}</strong> are not yet placed in{' '}
                  <span className="code-chip">public/images/projects/{project.id}/</span>. No stock or AI visuals are substituted.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a
                    href={PERSONAL_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <InstagramIcon size={14} />
                    <span>Explore {PERSONAL_INFO.instagramHandle}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            )}

            {project.externalUrl && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Open Project Link</span>
                  <ExternalLink size={15} />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
