import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, FileText, Mail, MessageCircle, X } from 'lucide-react'
import { PERSONAL_INFO, discoveredAssets } from '../data/portfolio-data'

interface ResumeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const resume = discoveredAssets.resume

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={`modal-panel ${resume ? 'is-wide' : ''}`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="mono-index">ORIGINAL CURRICULUM VITAE</span>
                <h2 id="resume-modal-title" className="modal-title" style={{ marginTop: '0.35rem' }}>
                  {resume ? resume.filename : 'Aashish — Resume'}
                </h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                {resume && (
                  <a href={resume.src} download={resume.filename} className="btn btn-primary btn-sm">
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  id="resume-modal-close"
                  className="modal-close"
                  aria-label="Close resume preview"
                  onClick={onClose}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {resume ? (
              <iframe
                src={`${resume.src}#toolbar=1`}
                title="Aashish original resume PDF preview"
                className="pdf-frame"
              />
            ) : (
              <div className="resume-fallback-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--accent)' }}>
                  <FileText size={20} />
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                    Original PDF Ready to Attach
                  </span>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  To preserve authenticity, this site does not generate a replacement or altered resume.
                  Drop the original <span className="code-chip">Aashish resume-5.pdf</span> into{' '}
                  <span className="code-chip">public/documents/</span> and both inline PDF preview and one-click download will activate automatically.
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  Recruiters can request the latest copy directly right now:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Resume Request — Aashish')}`}
                    className="btn btn-primary btn-sm"
                  >
                    <Mail size={14} />
                    <span>Request via Email</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <MessageCircle size={14} />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
