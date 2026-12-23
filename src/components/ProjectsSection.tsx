import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from './BrandIcons'
import {
  PERSONAL_INFO,
  PROJECT_FILTERS,
  getResolvedProjects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio-data'

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void
}

export function ProjectsSection({ onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work')
  const projects = useMemo(() => getResolvedProjects(), [])

  const filtered = useMemo(() => {
    if (activeCategory === 'All Work') return projects
    return projects.filter((p) => p.categories.includes(activeCategory))
  }, [activeCategory, projects])

  const projectsWithMedia = filtered.filter((p) => p.hasMedia)
  const indexOnlyProjects = filtered.filter((p) => !p.hasMedia)

  return (
    <section id="work" className="section section-surface" aria-label="Selected Work">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="header-main">
            <span className="section-eyebrow">02 / Selected Work</span>
            <h2 className="section-title">
              Series, campaigns &amp; <span className="section-title-accent">campus stories.</span>
            </h2>
          </div>
          <div className="header-aside">
            <p className="section-lead">
              Filter by creative discipline to explore documented series and production roles.
            </p>
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category" data-reveal>
          {PROJECT_FILTERS.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                aria-selected={active}
                className={`filter-btn ${active ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="filter-btn-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {cat}
              </button>
            )
          })}
        </div>

        {/* Rich visual cards render automatically when genuine media/URLs are connected */}
        <AnimatePresence mode="popLayout">
          {projectsWithMedia.length > 0 && (
            <motion.div
              className="projects-grid"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {projectsWithMedia.map((project) => (
                <motion.button
                  layout
                  key={project.id}
                  type="button"
                  className="project-card"
                  data-cursor="VIEW"
                  onClick={() => onSelectProject(project)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {project.thumbnail && (
                    <div className="project-card-media">
                      <img src={project.thumbnail} alt={project.title} loading="lazy" />
                    </div>
                  )}
                  <div className="project-card-body">
                    <div>
                      <span className="mono-index">{project.index} · {project.context}</span>
                      <h3 className="project-card-title">{project.title}</h3>
                      <p className="project-card-desc">{project.description}</p>
                    </div>
                    <ArrowUpRight size={20} style={{ flexShrink: 0, color: 'var(--accent)', marginTop: '0.25rem' }} />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Honest editorial index for initiatives awaiting local media attachments */}
        {indexOnlyProjects.length > 0 && (
          <div data-reveal>
            {projectsWithMedia.length === 0 && (
              <div className="initiatives-intro-bar">
                <p>
                  No fake thumbnails or stock previews are shown here. Original reels and photography for these
                  creative initiatives live on Instagram while local media assets are ready to attach in{' '}
                  <span className="code-chip">public/images/projects/</span>.
                </p>
                <a
                  href={PERSONAL_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <InstagramIcon size={15} />
                  <span>Explore {PERSONAL_INFO.instagramHandle}</span>
                </a>
              </div>
            )}

            <div className="initiatives-list">
              <AnimatePresence mode="popLayout">
                {indexOnlyProjects.map((project) => (
                  <motion.button
                    layout
                    key={project.id}
                    type="button"
                    id={`initiative-${project.id}`}
                    className="initiative-row"
                    data-cursor="OPEN"
                    onClick={() => onSelectProject(project)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="mono-index">{project.index}</span>
                    <div>
                      <div className="initiative-title">{project.title}</div>
                    </div>
                    <span className="initiative-meta">{project.context}</span>
                    <div className="initiative-cats">
                      {project.categories.slice(0, 2).map((cat) => (
                        <span className="tag-minimal" key={cat}>
                          {cat}
                        </span>
                      ))}
                      <ArrowUpRight size={17} style={{ color: 'var(--text-secondary)', marginLeft: '0.25rem' }} />
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
