import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from './BrandIcons'
import {
  PERSONAL_INFO,
  PHOTO_CATEGORIES,
  PHOTO_DISCIPLINES,
  getResolvedPhotography,
  type DiscoveredPhoto,
  type PhotoCategory,
} from '../data/portfolio-data'

interface PhotographyProps {
  onOpenLightbox: (photos: DiscoveredPhoto[], index: number) => void
}

export function PhotographySection({ onOpenLightbox }: PhotographyProps) {
  const photos = useMemo(() => getResolvedPhotography(), [])
  const [activeFilter, setActiveFilter] = useState<PhotoCategory>('All')

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return photos
    return photos.filter((p) => p.category === activeFilter)
  }, [activeFilter, photos])

  return (
    <section id="photography" className="section section-surface" aria-label="Photography portfolio">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="header-main">
            <span className="section-eyebrow">04 / Still Frames</span>
            <h2 className="section-title">
              Photography <span className="section-title-accent">archive.</span>
            </h2>
          </div>
          <div className="header-aside">
            <p className="section-lead">
              Selected campus, event, portrait, lifestyle, and creative frames featured on Instagram.
            </p>
          </div>
        </div>

        {photos.length > 0 ? (
          <>
            <div className="filter-bar" role="tablist" aria-label="Filter photography">
              {PHOTO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  className={`filter-btn ${activeFilter === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {activeFilter === cat && <span className="filter-btn-bg" />}
                  {cat}
                </button>
              ))}
            </div>

            <div className="masonry-grid">
              {filtered.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  className="masonry-item"
                  data-cursor="ZOOM"
                  onClick={() => onOpenLightbox(filtered, idx)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    width={photo.width ?? undefined}
                    height={photo.height ?? undefined}
                  />
                  <div className="masonry-caption">
                    <div>
                      <div className="masonry-caption-cat">{photo.category}</div>
                      <div className="masonry-caption-title">{photo.title}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div data-reveal>
            <div className="photo-disciplines-grid">
              {PHOTO_DISCIPLINES.map((disc, idx) => (
                <div className="photo-discipline-cell" key={disc.title}>
                  <span className="mono-index">0{idx + 1}</span>
                  <div>
                    <h3>{disc.title}</h3>
                    <p>{disc.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                paddingTop: '1.75rem',
              }}
            >
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '58ch' }}>
                Featured photography showcase linked directly from Instagram.
              </p>
              <a
                href={PERSONAL_INFO.photographyUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="photography-instagram-link"
                className="btn btn-primary btn-sm"
              >
                <InstagramIcon size={14} />
                <span>View Photography on Instagram</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
