import {
  ArrowUpRight,
  Download,
  GraduationCap,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { InstagramIcon, LinkedInIcon } from './BrandIcons'
import {
  CERTIFICATIONS,
  EDUCATION,
  PERSONAL_INFO,
  discoveredAssets,
} from '../data/portfolio-data'
import { MagneticWrap } from './MagneticWrap'

const CURRENT_YEAR = new Date().getFullYear()

interface EducationContactProps {
  onOpenResume: () => void
  onExpandImage: (src: string, title: string, caption: string) => void
}

export function EducationContactSection({ onOpenResume, onExpandImage }: EducationContactProps) {
  return (
    <>
      <section id="education" className="section section-surface" aria-label="Education and certifications">
        <div className="container">
          <div className="section-header" data-reveal style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
            <div className="header-main">
              <span className="section-eyebrow">08 / Foundations</span>
              <h2 className="section-title">
                Education &amp; <span className="section-title-accent">certifications.</span>
              </h2>
            </div>
          </div>

          <div className="edu-cert-grid" data-reveal>
            <div className="edu-block">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', marginBottom: '0.75rem', fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                <GraduationCap size={16} aria-hidden="true" />
                <span>Undergraduate Degree</span>
              </div>
              <h3 className="edu-degree">{EDUCATION.degree}</h3>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                {EDUCATION.institution}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {EDUCATION.location} · {EDUCATION.period}
              </p>
            </div>

            <div className="certs-block">
              {CERTIFICATIONS.map((cert) => (
                <div className="cert-row" key={cert.id}>
                  <div>
                    <div className="cert-title">{cert.title}</div>
                    <div className="cert-issuer">{cert.issuer}</div>
                    {cert.meta && (
                      <div className="mono-index" style={{ marginTop: '0.2rem', fontSize: '0.7rem' }}>
                        {cert.meta}
                      </div>
                    )}
                  </div>
                  <span className="tag-minimal">{cert.category}</span>
                </div>
              ))}

              {discoveredAssets.certificates.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', paddingTop: '1.25rem' }}>
                  {discoveredAssets.certificates.map((file) => (
                    <button
                      key={file.src}
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onExpandImage(file.src, file.title, 'Uploaded original certificate scan')}
                    >
                      <span>View: {file.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section" aria-label="Contact and hiring">
        <div className="container">
          <span className="section-eyebrow" data-reveal>
            09 / Contact &amp; Hiring
          </span>
          <h2 className="contact-headline" data-reveal>
            Let’s Create Something <span>Worth Watching.</span>
          </h2>

          <div className="contact-layout">
            <div className="contact-left" data-reveal>
              <p className="contact-sub">
                Open to opportunities in content creation, video editing, photography, creative media, and digital marketing.
              </p>

              <div className="contact-ctas">
                <MagneticWrap>
                  <a
                    id="contact-hire-btn"
                    href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Creative Opportunity — Hiring Aashish')}`}
                    className="btn btn-primary"
                  >
                    <Mail size={16} />
                    <span>Hire Me</span>
                  </a>
                </MagneticWrap>

                <MagneticWrap>
                  <a
                    id="contact-whatsapp-btn"
                    href={PERSONAL_INFO.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <MessageCircle size={16} />
                    <span>WhatsApp</span>
                  </a>
                </MagneticWrap>

                <MagneticWrap strength={0.18}>
                  <button
                    type="button"
                    id="contact-resume-btn"
                    className="btn btn-ghost"
                    onClick={onOpenResume}
                  >
                    <Download size={15} />
                    <span>Download Resume</span>
                  </button>
                </MagneticWrap>
              </div>
            </div>

            <div className="contact-direct-list" data-reveal data-delay="0.08">
              <a className="contact-row" href={`mailto:${PERSONAL_INFO.email}`} id="contact-email-link">
                <div>
                  <span className="contact-row-label">Email Me</span>
                  <span className="contact-row-value">{PERSONAL_INFO.email}</span>
                </div>
                <Mail size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              </a>

              <a className="contact-row" href={PERSONAL_INFO.phoneHref} id="contact-phone-link">
                <div>
                  <span className="contact-row-label">Phone Contact</span>
                  <span className="contact-row-value">{PERSONAL_INFO.phoneDisplay}</span>
                </div>
                <Phone size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              </a>

              <a
                className="contact-row"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-linkedin-link"
              >
                <div>
                  <span className="contact-row-label">LinkedIn</span>
                  <span className="contact-row-value">linkedin.com/in/aashish-singh15007</span>
                </div>
                <span style={{ color: 'var(--accent)', flexShrink: 0, display: 'inline-flex' }}>
                  <LinkedInIcon size={18} />
                </span>
              </a>

              <a
                className="contact-row"
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-instagram-link"
              >
                <div>
                  <span className="contact-row-label">Instagram</span>
                  <span className="contact-row-value">{PERSONAL_INFO.instagramHandle}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent)' }}>
                  <InstagramIcon size={18} />
                  <ArrowUpRight size={15} />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="brand-mark" style={{ fontSize: '1rem' }}>
            AASHISH<span className="accent-dot">.</span>
          </span>
          <span>Creating visuals. Building brands. Driving impact.</span>
          <span>© {CURRENT_YEAR} Aashish · {PERSONAL_INFO.location}</span>
        </div>
      </footer>
    </>
  )
}
