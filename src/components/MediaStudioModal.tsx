import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FolderUp, Plus, RefreshCw, Upload, X } from 'lucide-react'
import {
  discoveredAssets,
  portfolioOverrides,
  type ExternalVideoEntry,
} from '../data/portfolio-data'

interface MediaStudioModalProps {
  isOpen: boolean
  onClose: () => void
}

const UPLOAD_TARGETS = [
  { value: 'images/profile', label: 'Profile Portrait (408.jpg)', accept: 'image/*' },
  { value: 'images/photography', label: 'Photography Archive', accept: 'image/*' },
  { value: 'images/awards', label: 'Award / Trophy Photo', accept: 'image/*' },
  { value: 'images/analytics', label: 'Instagram Insights Screenshot', accept: 'image/*' },
  { value: 'images/certificates', label: 'Certificates', accept: 'image/*' },
  { value: 'images/projects', label: 'Project Images', accept: 'image/*' },
  { value: 'videos', label: 'Local Videos (MP4/WebM)', accept: 'video/*' },
  { value: 'documents', label: 'Resume PDF (Aashish resume-5.pdf)', accept: '.pdf' },
]

export function MediaStudioModal({ isOpen, onClose }: MediaStudioModalProps) {
  const [target, setTarget] = useState(UPLOAD_TARGETS[0].value)
  const [subfolder, setSubfolder] = useState('')
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const [videoTitle, setVideoTitle] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [videoPlatform, setVideoPlatform] = useState<'instagram' | 'youtube'>('instagram')
  const [videoFormat, setVideoFormat] = useState<'vertical' | 'horizontal'>('vertical')

  // Guard: strictly dev-mode only
  if (!import.meta.env.DEV) return null

  const activeAccept = UPLOAD_TARGETS.find((t) => t.value === target)?.accept ?? '*/*'

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setStatusMessage(null)
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result))
        reader.onerror = () => reject(new Error('Could not read file'))
        reader.readAsDataURL(file)
      })
      const res = await fetch('/__media-api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target, filename: file.name, subfolder, dataUrl }),
      })
      const json = (await res.json()) as { ok?: boolean; saved?: string; error?: string }
      if (!res.ok) throw new Error(json.error ?? 'Upload failed')
      setStatusMessage(`Saved ${json.saved} and updated asset manifest. Refresh to view.`)
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setBusy(false)
      e.target.value = ''
    }
  }

  const handleAddExternalVideo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!videoTitle.trim() || !videoUrl.trim()) return
    setBusy(true)
    setStatusMessage(null)
    try {
      const newEntry: ExternalVideoEntry = {
        id: `ext-${Date.now()}`,
        title: videoTitle.trim(),
        platform: videoPlatform,
        url: videoUrl.trim(),
        format: videoFormat,
        category: videoPlatform === 'instagram' ? 'Instagram Reel' : 'YouTube Video',
        description: 'Added via local Media Studio.',
        contribution: 'Concept, shooting & editing by Aashish.',
      }
      const nextOverrides = {
        ...portfolioOverrides,
        externalVideos: [...portfolioOverrides.externalVideos, newEntry],
      }
      const res = await fetch('/__media-api/overrides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextOverrides),
      })
      if (!res.ok) throw new Error('Failed to save override')
      setVideoTitle('')
      setVideoUrl('')
      setStatusMessage('Saved external video URL to src/data/portfolio-overrides.json. Refresh to view.')
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Could not save video URL')
    } finally {
      setBusy(false)
    }
  }

  const handleRescan = async () => {
    setBusy(true)
    try {
      const res = await fetch('/__media-api/sync', { method: 'POST' })
      if (!res.ok) throw new Error('Rescan failed')
      setStatusMessage('Rescanned public/ folders successfully.')
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Rescan failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel is-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="mono-index">DEV ONLY · LOCALHOST</span>
                <h2 id="studio-modal-title" className="modal-title" style={{ marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <FolderUp size={24} style={{ color: 'var(--accent)' }} />
                  Local Media Studio
                </h2>
              </div>
              <button type="button" className="modal-close" aria-label="Close Media Studio" onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            <div className="studio-notice">
              Strictly active during local <span className="code-chip">npm run dev</span> on localhost. Completely excluded from production builds — no public write access is ever deployed.
            </div>

            <div className="studio-status-list">
              <div className="studio-stat-box">
                <strong>{discoveredAssets.counts.hasPortrait ? 'YES' : 'NO'}</strong>
                <span>Portrait (408.jpg)</span>
              </div>
              <div className="studio-stat-box">
                <strong>{discoveredAssets.counts.hasResume ? 'YES' : 'NO'}</strong>
                <span>Resume PDF</span>
              </div>
              <div className="studio-stat-box">
                <strong>{discoveredAssets.counts.photography}</strong>
                <span>Photography Files</span>
              </div>
              <div className="studio-stat-box">
                <strong>{discoveredAssets.counts.videos + portfolioOverrides.externalVideos.length}</strong>
                <span>Videos &amp; Reels</span>
              </div>
            </div>

            <div className="studio-grid">
              <div className="studio-card">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>Upload Local Media</h3>
                <div className="studio-field">
                  <label htmlFor="studio-target">Destination Folder</label>
                  <select
                    id="studio-target"
                    className="studio-select"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                  >
                    {UPLOAD_TARGETS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                {target === 'images/projects' && (
                  <div className="studio-field">
                    <label htmlFor="studio-sub">Project ID Subfolder (optional)</label>
                    <input
                      id="studio-sub"
                      className="studio-input"
                      placeholder="e.g. geeta-campus-diaries"
                      value={subfolder}
                      onChange={(e) => setSubfolder(e.target.value)}
                    />
                  </div>
                )}

                <label className="studio-file-btn">
                  <Upload size={16} />
                  <span>{busy ? 'Saving...' : 'Select File to Save into public/'}</span>
                  <input type="file" accept={activeAccept} onChange={handleUpload} hidden disabled={busy} />
                </label>

                <button type="button" className="btn btn-secondary btn-sm" onClick={handleRescan} disabled={busy}>
                  <RefreshCw size={14} />
                  <span>Rescan public/ Folders</span>
                </button>
              </div>

              <form className="studio-card" onSubmit={handleAddExternalVideo}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>Add Reel / YouTube URL</h3>
                <div className="studio-field">
                  <label htmlFor="vid-title">Title</label>
                  <input
                    id="vid-title"
                    className="studio-input"
                    required
                    placeholder="e.g. Geeta Campus Diaries — Ep 01"
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                  />
                </div>
                <div className="studio-field">
                  <label htmlFor="vid-url">Verified Public URL</label>
                  <input
                    id="vid-url"
                    type="url"
                    className="studio-input"
                    required
                    placeholder="https://www.instagram.com/reel/..."
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div className="studio-field">
                    <label htmlFor="vid-platform">Platform</label>
                    <select
                      id="vid-platform"
                      className="studio-select"
                      value={videoPlatform}
                      onChange={(e) => setVideoPlatform(e.target.value as 'instagram' | 'youtube')}
                    >
                      <option value="instagram">Instagram</option>
                      <option value="youtube">YouTube</option>
                    </select>
                  </div>
                  <div className="studio-field">
                    <label htmlFor="vid-format">Format</label>
                    <select
                      id="vid-format"
                      className="studio-select"
                      value={videoFormat}
                      onChange={(e) => setVideoFormat(e.target.value as 'vertical' | 'horizontal')}
                    >
                      <option value="vertical">Vertical 9:16</option>
                      <option value="horizontal">Horizontal 16:9</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
                  <Plus size={14} />
                  <span>Add Video Entry</span>
                </button>
              </form>
            </div>

            {statusMessage && (
              <p style={{ fontSize: '0.86rem', color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
                {statusMessage}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
