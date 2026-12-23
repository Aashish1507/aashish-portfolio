import { useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { InstagramIcon } from './BrandIcons'
import {
  PERSONAL_INFO,
  getEmbedUrl,
  getResolvedVideos,
  type UnifiedVideoItem,
} from '../data/portfolio-data'

function LocalVideoCard({
  item,
  isActive,
  onActivate,
}: {
  item: UnifiedVideoItem
  isActive: boolean
  onActivate: (id: string | null) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  const [progress, setProgress] = useState(0)

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      document.querySelectorAll('video').forEach((v) => {
        if (v !== el) v.pause()
      })
      el.play().catch(() => {})
      onActivate(item.id)
    } else {
      el.pause()
      onActivate(null)
    }
  }

  const toggleMute = () => {
    const el = videoRef.current
    if (!el) return
    el.muted = !el.muted
    setMuted(el.muted)
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = videoRef.current
    if (!el || !el.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    el.currentTime = pct * el.duration
    setProgress(pct * 100)
  }

  const handleFullscreen = () => {
    const el = videoRef.current
    if (!el) return
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {})
  }

  return (
    <article
      className={item.format === 'vertical' ? 'video-card-vertical' : 'video-card-horizontal'}
      data-reveal
    >
      <div
        className={`video-shell ${item.format === 'vertical' ? 'is-vertical' : 'is-horizontal'}`}
        data-cursor={isActive ? 'PAUSE' : 'PLAY'}
      >
        <video
          ref={videoRef}
          className="video-el"
          src={item.src}
          poster={item.poster ?? undefined}
          muted={muted}
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onTimeUpdate={() => {
            const el = videoRef.current
            if (el?.duration) setProgress((el.currentTime / el.duration) * 100)
          }}
          onEnded={() => onActivate(null)}
        />
        <div className="video-controls-bar">
          <div className="video-progress" onClick={handleSeek} role="slider" aria-label="Video progress" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
            <div className="video-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="video-btn-row">
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <button type="button" className="video-icon-btn" onClick={togglePlay} aria-label={isActive ? 'Pause video' : 'Play video'}>
                {isActive ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button type="button" className="video-icon-btn" onClick={toggleMute} aria-label={muted ? 'Unmute video' : 'Mute video'}>
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
            </div>
            <button type="button" className="video-icon-btn" onClick={handleFullscreen} aria-label="Fullscreen video">
              <Maximize2 size={14} />
            </button>
          </div>
        </div>
      </div>
      <div className="video-card-caption">
        <h3>{item.title}</h3>
        <span>{item.category}</span>
      </div>
    </article>
  )
}

function ExternalVideoCard({ item }: { item: UnifiedVideoItem }) {
  const [showEmbed, setShowEmbed] = useState(false)
  const embedUrl = getEmbedUrl(item)

  return (
    <article
      className={item.format === 'vertical' ? 'video-card-vertical' : 'video-card-horizontal'}
      data-reveal
    >
      <div
        className={`video-shell ${item.format === 'vertical' ? 'is-vertical' : 'is-horizontal'}`}
        data-cursor="WATCH"
      >
        {showEmbed && embedUrl ? (
          <iframe
            src={embedUrl}
            title={item.title}
            style={{ width: '100%', height: '100%', border: 'none' }}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : item.poster ? (
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <img
              src={item.poster}
              alt={item.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 40%, rgba(11,11,13,0.88) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '1.25rem',
                gap: '0.65rem',
              }}
            >
              {embedUrl && (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowEmbed(true)}>
                  <Play size={14} />
                  <span>Load {item.sourceType === 'instagram' ? 'Instagram Embed' : 'Player'}</span>
                </button>
              )}
              <a
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>Watch on {item.sourceType === 'instagram' ? 'Instagram' : 'YouTube'}</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        ) : (
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '1.5rem',
            }}
          >
            <span className="mono-index">{item.sourceType.toUpperCase()}</span>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                {item.description}
              </p>
              <a href={item.src} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <span>Watch on {item.sourceType === 'instagram' ? 'Instagram' : 'YouTube'}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        )}
      </div>
      <div className="video-card-caption">
        <h3>{item.title}</h3>
        <span>{item.category}</span>
      </div>
    </article>
  )
}

export function VideoShowcase() {
  const videos = useMemo(() => getResolvedVideos(), [])
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <section id="reels" className="section" aria-label="Video editing showcase">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="header-main">
            <span className="section-eyebrow">03 / Motion &amp; Edit</span>
            <h2 className="section-title">
              Video portfolio &amp; <span className="section-title-accent">short-form reels.</span>
            </h2>
          </div>
          <div className="header-aside">
            <p className="section-lead">
              Built for vertical 9:16 Instagram Reels, horizontal YouTube stories, and local MP4 showcases—lazy-loaded for smooth performance.
            </p>
          </div>
        </div>

        {videos.length > 0 ? (
          <div className="video-grid">
            {videos.map((item) =>
              item.sourceType === 'local' ? (
                <LocalVideoCard
                  key={item.id}
                  item={item}
                  isActive={activeId === item.id}
                  onActivate={setActiveId}
                />
              ) : (
                <ExternalVideoCard key={item.id} item={item} />
              )
            )}
          </div>
        ) : (
          <div className="instagram-showcase-panel" data-reveal>
            <div className="ig-copy">
              <span className="mono-index">LIVE ARCHIVE · {PERSONAL_INFO.instagramHandle}</span>
              <h3>Explore my latest reels directly on Instagram.</h3>
              <p>
                Individual Instagram reel embeds were not publicly accessible from this build environment (rate-limited), so no fabricated reel links or broken embeds are displayed. Watch Aashish’s authentic edits, university storytelling, and event recaps live on Instagram—or drop MP4 files / verified URLs into the local media config to feature them directly here.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.25rem' }}>
                <a
                  href={PERSONAL_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="explore-instagram-reels-btn"
                  className="btn btn-primary"
                >
                  <InstagramIcon size={16} />
                  <span>Explore My Instagram</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="ig-format-strip" aria-hidden="true">
              <div className="ig-reel-frame">
                <span>9:16 · 01</span>
                <strong>Campus Stories &amp; Diaries</strong>
              </div>
              <div className="ig-reel-frame">
                <span>9:16 · 02</span>
                <strong>Cinematic Event Recaps</strong>
              </div>
              <div className="ig-reel-frame">
                <span>16:9 · 03</span>
                <strong>YouTube &amp; Promo Edits</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
