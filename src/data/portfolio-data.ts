import discoveredRaw from './discovered-assets.json'
import overridesRaw from './portfolio-overrides.json'

export type ProjectCategory =
  | 'All Work'
  | 'Content Creation'
  | 'Video Editing'
  | 'Photography'
  | 'Videography'
  | 'Digital Marketing'
  | 'Graphic Design'

export type PhotoCategory = 'All' | 'Campus' | 'Event' | 'Portrait' | 'Lifestyle' | 'Creative'

export interface DiscoveredPhoto {
  id: string
  src: string
  filename: string
  title: string
  category: Exclude<PhotoCategory, 'All'>
  width: number | null
  height: number | null
  orientation: 'portrait' | 'landscape' | 'square'
  alt: string
}

export interface DiscoveredVideo {
  id: string
  src: string
  filename: string
  title: string
  poster: string | null
  format: 'vertical' | 'horizontal'
}

export interface ExternalVideoEntry {
  id: string
  title: string
  platform: 'instagram' | 'youtube'
  url: string
  thumbnail?: string
  format: 'vertical' | 'horizontal'
  category: string
  description: string
  contribution: string
}

export interface ProjectOverride {
  thumbnail?: string
  externalUrl?: string
  media?: string[]
  description?: string
  contribution?: string
}

export interface PortfolioOverrides {
  externalVideos: ExternalVideoEntry[]
  projectOverrides: Record<string, ProjectOverride>
  awardImageOverride: string | null
  analyticsImageOverride: string | null
  customPhotography: DiscoveredPhoto[]
}

export interface DiscoveredAssetsManifest {
  generatedAt: string
  portrait: { src: string; filename: string; alt: string } | null
  resume: { src: string; filename: string; sizeBytes: number } | null
  photography: DiscoveredPhoto[]
  awards: { src: string; filename: string; title: string; alt: string }[]
  analytics: { src: string; filename: string; title: string; alt: string }[]
  certificates: { src: string; filename: string; title: string; alt: string }[]
  projectImages: {
    src: string
    filename: string
    group: string
    title: string
    width: number | null
    height: number | null
    orientation: 'portrait' | 'landscape' | 'square'
  }[]
  videos: DiscoveredVideo[]
  counts: {
    totalImages: number
    photography: number
    videos: number
    awards: number
    analytics: number
    certificates: number
    projects: number
    hasPortrait: boolean
    hasResume: boolean
  }
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  categories: Exclude<ProjectCategory, 'All Work'>[]
  description: string
  contribution: string
  context: string
  thumbnail: string | null
  media: string[]
  externalUrl: string | null
  hasMedia: boolean
}

export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  location: string
  employmentType: string
  highlights: string[]
  isSecondary?: boolean
  contextNote?: string
}

export interface SkillGroup {
  id: string
  index: string
  title: string
  summary: string
  items: { name: string; primary?: boolean }[]
  isSecondary?: boolean
}

export const discoveredAssets = discoveredRaw as DiscoveredAssetsManifest
export const portfolioOverrides = overridesRaw as PortfolioOverrides

export const PERSONAL_INFO = {
  wordmark: 'AASHISH.',
  name: 'Aashish',
  title: 'Creative Media & Digital Marketing Professional',
  heroSubtitle: 'Content Creator & Digital Marketing Professional',
  tagline: 'Creating visuals. Building brands. Driving impact.',
  location: 'Panipat, Haryana, India',
  coordinates: '29.3909° N · 76.9635° E',
  experienceSummary: 'Approximately 2 years',
  availability: 'Open to full-time roles & creative collaborations',
  email: 'aashishsingh15007@gmail.com',
  phoneDisplay: '+91 8950436621',
  phoneHref: 'tel:+918950436621',
  whatsapp: 'https://wa.me/918950436621',
  instagram: 'https://www.instagram.com/vaishnav157._/',
  instagramHandle: '@vaishnav157._',
  photographyUrl: 'https://www.instagram.com/p/DfElxgUmbFg/?img_index=3&fqnt=MWF3bWRmMGFub3lvaA==',
  linkedin: 'https://www.linkedin.com/in/aashish-singh15007',
  educationShort: 'BCA (Honours) in Cyber Security · Geeta University',
} as const

export const ABOUT_PARAGRAPHS = [
  'I’m Aashish, a creative professional with hands-on experience in content creation, photography, videography, visual design, video editing, and digital marketing.',
  'I currently create content for Geeta University and serve as President of Shutter Stories, the university’s Photography and Videography Club.',
  'My experience includes campus storytelling, event coverage, YouTube video editing, promotional content, and social media campaigns.',
  'Alongside my creative work, I am pursuing a BCA in Cyber Security, which gives me an additional understanding of technology and digital environments.',
] as const

export const PERFORMANCE_STATS = [
  {
    id: 'experience',
    value: 2,
    suffix: ' Years',
    label: 'Creative Experience',
    detail: 'Freelance, part-time, internship & university media roles',
  },
  {
    id: 'reach',
    value: 400,
    suffix: 'K+',
    label: 'Monthly Instagram Reach',
    detail: '437.8K views in last 30 days · @vaishnav157._ dashboard screenshot',
  },
  {
    id: 'followers',
    value: 800,
    suffix: '+',
    label: 'Instagram Followers',
    detail: 'Self-reported community count · @vaishnav157._',
  },
] as const

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All Work',
  'Content Creation',
  'Video Editing',
  'Photography',
  'Videography',
  'Digital Marketing',
  'Graphic Design',
]

const BASE_PROJECTS: Omit<ProjectItem, 'thumbnail' | 'media' | 'externalUrl' | 'hasMedia'>[] = [
  {
    id: 'geeta-university-campus-content',
    index: '01',
    title: 'Geeta University Campus Content',
    categories: ['Content Creation', 'Videography', 'Digital Marketing'],
    context: 'Geeta University · Official Campus Media',
    description:
      'Ongoing social media storytelling capturing student life, academics, and campus energy for university digital channels.',
    contribution: 'Concept development, shooting, short-form editing, and content publishing support.',
  },
  {
    id: 'geeta-campus-diaries',
    index: '02',
    title: 'Geeta Campus Diaries',
    categories: ['Content Creation', 'Video Editing', 'Videography'],
    context: 'Recurring Editorial Series',
    description:
      'Short-form storytelling series documenting everyday moments, student voices, and campus culture in vertical format.',
    contribution: 'Visual direction, on-location filming, pacing, and narrative reel editing.',
  },
  {
    id: 'talks-with-freshers',
    index: '03',
    title: 'Talks with Freshers',
    categories: ['Content Creation', 'Videography', 'Video Editing'],
    context: 'Interview & Vox-Pop Series',
    description:
      'Candid campus conversation format highlighting incoming students’ perspectives, stories, and first impressions.',
    contribution: 'Prompt scripting, handheld shooting, audio sync, subtitles, and dynamic cutdowns.',
  },
  {
    id: '100-faces-of-geeta-university',
    index: '04',
    title: '100 Faces of Geeta University',
    categories: ['Photography', 'Content Creation', 'Graphic Design'],
    context: 'Portrait Storytelling Initiative',
    description:
      'Human-focused portrait series celebrating individual students, faculty, and creative minds across campus.',
    contribution: 'Portrait framing, lighting direction, editorial sequencing, and social presentation.',
  },
  {
    id: 'campus-cutz',
    index: '05',
    title: 'Campus Cutz',
    categories: ['Video Editing', 'Videography'],
    context: 'Fast-Paced Short-Form Edits',
    description:
      'High-energy visual cuts built around rhythm, transitions, and sharp visual hooks designed for Instagram Reels.',
    contribution: 'Beat-synced editing, visual transitions, color refinement, and sound design.',
  },
  {
    id: 'university-event-coverage',
    index: '06',
    title: 'University Event Coverage',
    categories: ['Photography', 'Videography', 'Video Editing'],
    context: 'Live Campus Events & Shutter Stories',
    description:
      'End-to-end visual documentation of cultural events, celebrations, and formal programs with rapid recap delivery.',
    contribution: 'On-site shooting coordination, photography, highlight reels, and team guidance.',
  },
  {
    id: 'cinematic-reels',
    index: '07',
    title: 'Cinematic Reels',
    categories: ['Videography', 'Video Editing', 'Content Creation'],
    context: 'Short-Form Visual Craft',
    description:
      'Atmospheric vertical films focused on deliberate composition, movement, mood, and storytelling pacing.',
    contribution: 'Camera movement, framing, color mood, audio layering, and CapCut / VN editing.',
  },
  {
    id: 'cdic-promotional-content',
    index: '08',
    title: 'CDIC Promotional Content',
    categories: ['Digital Marketing', 'Graphic Design', 'Content Creation'],
    context: 'Promotional Media Production',
    description:
      'Targeted promotional creatives and campaign visuals produced to drive awareness and participation.',
    contribution: 'Campaign visual layout, promotional reel edits, and audience-first design.',
  },
  {
    id: 'digital-marketing-projects',
    index: '09',
    title: 'Digital Marketing Projects',
    categories: ['Digital Marketing', 'Graphic Design', 'Content Creation'],
    context: 'Optive Digital & Brand Support',
    description:
      'Hands-on social media campaigns, promotional content planning, and exposure to Google Ads, Meta Ads, and SEO.',
    contribution: 'Content planning, creative production, campaign support, and engagement thinking.',
  },
  {
    id: 'youtube-video-editing',
    index: '10',
    title: 'YouTube Video Editing',
    categories: ['Video Editing'],
    context: 'Indrapal Music Studio YouTube Channel',
    description:
      'Long-form editing for a religious YouTube channel focused on Braj content, turning raw footage into upload-ready episodes.',
    contribution: 'Narrative flow, audio synchronization, timeline assembly, and export quality control.',
  },
]

export function getResolvedProjects(): ProjectItem[] {
  return BASE_PROJECTS.map((project) => {
    const override = portfolioOverrides.projectOverrides[project.id]
    const matchedGroupImages = discoveredAssets.projectImages
      .filter((img) => img.group.toLowerCase() === project.id.toLowerCase() || img.filename.toLowerCase().includes(project.id))
      .map((img) => img.src)

    const media = [...new Set([...(override?.media ?? []), ...matchedGroupImages])]
    const thumbnail = override?.thumbnail ?? media[0] ?? null
    const externalUrl = override?.externalUrl ?? null

    return {
      ...project,
      description: override?.description ?? project.description,
      contribution: override?.contribution ?? project.contribution,
      thumbnail,
      media,
      externalUrl,
      hasMedia: Boolean(thumbnail || externalUrl || media.length > 0),
    }
  })
}

export interface UnifiedVideoItem {
  id: string
  title: string
  sourceType: 'local' | 'instagram' | 'youtube'
  src: string
  poster: string | null
  format: 'vertical' | 'horizontal'
  category: string
  description: string
  contribution: string
}

export function getResolvedVideos(): UnifiedVideoItem[] {
  const localItems: UnifiedVideoItem[] = discoveredAssets.videos.map((v) => ({
    id: `local-${v.id}`,
    title: v.title,
    sourceType: 'local',
    src: v.src,
    poster: v.poster,
    format: v.format,
    category: v.format === 'vertical' ? 'Reel · Local MP4' : 'Cinematic · Local MP4',
    description: 'Original video edit uploaded directly from Aashish’s local portfolio archive.',
    contribution: 'Editing, pacing, audio synchronization, and visual finishing.',
  }))

  const externalItems: UnifiedVideoItem[] = portfolioOverrides.externalVideos.map((v) => ({
    id: v.id,
    title: v.title,
    sourceType: v.platform,
    src: v.url,
    poster: v.thumbnail ?? null,
    format: v.format,
    category: v.category,
    description: v.description,
    contribution: v.contribution,
  }))

  return [...localItems, ...externalItems]
}

export function getResolvedPhotography(): DiscoveredPhoto[] {
  return [...discoveredAssets.photography, ...portfolioOverrides.customPhotography]
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'geeta-university-content-creator',
    role: 'Content Creator',
    organization: 'Geeta University',
    period: 'Current Role',
    location: 'Panipat, Haryana',
    employmentType: 'University Media',
    highlights: [
      'Create engaging university social media content.',
      'Produce campus reels, promotional content, event videos, and photography.',
      'Develop creative concepts and visual storytelling.',
      'Support university media activities and audience engagement.',
    ],
  },
  {
    id: 'shutter-stories-president',
    role: 'President — Shutter Stories',
    organization: 'Photography & Videography Club, Geeta University',
    period: 'Sep 2026 – Present',
    location: 'Panipat, Haryana',
    employmentType: 'Part-time · Leadership',
    highlights: [
      'Lead photography and videography club activities.',
      'Manage creative direction and campus event coverage.',
      'Guide team members in shooting, framing, lighting, and editing.',
      'Oversee event recaps and promotional media production.',
    ],
  },
  {
    id: 'optive-digital-intern',
    role: 'Digital Marketing Intern',
    organization: 'Optive Digital',
    period: 'Jun 2026 – Jul 2026',
    location: 'Karnal, Haryana',
    employmentType: 'On-site · Internship',
    highlights: [
      'Assisted in social media management and digital marketing campaigns.',
      'Gained hands-on exposure to Google Ads, Meta Ads, and SEO fundamentals.',
      'Supported promotional content planning and content creation.',
      'Developed an understanding of brand awareness and audience engagement.',
    ],
  },
  {
    id: 'bjp-creative-media-specialist',
    role: 'Creative Media Specialist',
    organization: 'Bharatiya Janata Party (BJP)',
    period: 'May 2024 – Oct 2024',
    location: 'On-site',
    employmentType: 'Part-time · Media Production',
    highlights: [
      'Produced creative media assets and visual content for public events and digital communication.',
      'Supported on-site creative media production.',
      'Worked with the media team to deliver timely visual content.',
    ],
    contextNote: 'Listed strictly as professional event and digital media production experience.',
  },
  {
    id: 'indrapal-music-studio-editor',
    role: 'Freelance Video Editor',
    organization: 'Indrapal Music Studio YouTube Channel',
    period: 'Aug 2023 – Mar 2024',
    location: 'Etah, Uttar Pradesh',
    employmentType: 'Freelance',
    highlights: [
      'Edited videos for a religious YouTube channel focused on Braj content.',
      'Transformed raw footage into engaging, upload-ready videos.',
      'Managed audio synchronization, narrative flow, and editing quality.',
    ],
  },
  {
    id: 'elevate-labs-cyber-intern',
    role: 'Cyber Security Intern',
    organization: 'Elevate Labs',
    period: 'May 2026 – Jul 2026',
    location: 'Remote',
    employmentType: 'Secondary Technical Role',
    isSecondary: true,
    highlights: [
      'Gained exposure to Cyber Risk Management.',
      'Developed analytical and technical skills.',
      'Explored network analysis using Wireshark.',
    ],
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'creative',
    index: '01',
    title: 'Creative Skills',
    summary: 'Storytelling-first visual production across short-form, long-form, stills, and live events.',
    items: [
      { name: 'Content Creation', primary: true },
      { name: 'Cinematic Video Editing', primary: true },
      { name: 'Short-Form Video Editing', primary: true },
      { name: 'Photography' },
      { name: 'Videography' },
      { name: 'Graphic Designing' },
      { name: 'Visual Storytelling' },
      { name: 'Reel Production' },
      { name: 'Creative Direction' },
      { name: 'Event Coverage' },
      { name: 'Audio Synchronization' },
    ],
  },
  {
    id: 'marketing',
    index: '02',
    title: 'Digital Marketing',
    summary: 'Audience-aware content planning backed by campaign fundamentals and social distribution.',
    items: [
      { name: 'Social Media Marketing', primary: true },
      { name: 'Social Media Management', primary: true },
      { name: 'Content Strategy' },
      { name: 'Google Ads' },
      { name: 'Meta Ads' },
      { name: 'SEO Fundamentals' },
      { name: 'Influencer Marketing' },
      { name: 'Brand Awareness' },
      { name: 'Content Planning' },
      { name: 'Audience Engagement' },
    ],
  },
  {
    id: 'design',
    index: '03',
    title: 'Design Skills',
    summary: 'Clean visual hierarchy for social creatives, campaigns, and brand communication.',
    items: [
      { name: 'Social Media Creatives', primary: true },
      { name: 'Typography' },
      { name: 'Color Theory' },
      { name: 'Layout Design' },
      { name: 'Branding Fundamentals' },
      { name: 'Promotional Design' },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Software & Tools',
    summary: 'Lean, fast production workflow with Canva and CapCut as primary creative engines.',
    items: [
      { name: 'Canva', primary: true },
      { name: 'CapCut', primary: true },
      { name: 'VN Video Editor' },
      { name: 'Google Ads' },
      { name: 'Microsoft Excel' },
      { name: 'AI-Assisted Content Creation Tools' },
    ],
  },
  {
    id: 'technical',
    index: '05',
    title: 'Additional Technical Knowledge',
    summary: 'Supporting academic background from BCA (Honours) in Cyber Security.',
    isSecondary: true,
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Cyber Security Fundamentals' },
      { name: 'Cyber Risk Management' },
      { name: 'Wireshark' },
    ],
  },
]

export const AWARD_PRIMARY = {
  title: 'Content Creator of the Month',
  issuer: 'Geeta University',
  date: 'September 2026',
  description:
    'Recognized by Geeta University for consistent storytelling, high-craft campus media production, and creative contribution across university digital platforms.',
} as const

export const RECOGNITION_SECONDARY = {
  title: 'President — Shutter Stories',
  issuer: 'Photography & Videography Club · Geeta University',
  date: 'September 2026 – Present',
  description:
    'Appointed to lead the university’s visual storytelling collective—guiding members in framing, lighting, shooting, and editing while directing campus event coverage and promotional media.',
} as const

export const EDUCATION = {
  institution: 'Geeta University',
  location: 'Panipat, Haryana',
  degree: 'Bachelor of Computer Applications (Honours) in Cyber Security',
  period: 'August 2025 – June 2029 (Expected)',
} as const

export const CERTIFICATIONS = [
  {
    id: 'google-digital-marketing',
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Google Digital Academy (Skillshop)',
    meta: 'Issued Apr 2026 · ID: 457262562',
    category: 'Marketing',
  },
  {
    id: 'semrush-influencer',
    title: 'Influencer Marketing Campaigns for Beginners',
    issuer: 'Semrush',
    meta: 'Issued Apr 2026 · Expires Apr 2027',
    category: 'Marketing',
  },
  {
    id: 'tata-forage-cyber',
    title: 'Tata Cybersecurity Analyst Job Simulation',
    issuer: 'Forage',
    meta: 'Issued Apr 2026 · ID: brRkpDKaKaP9rTcsc',
    category: 'Technical',
  },
  {
    id: 'star-computer-basic',
    title: 'Basic Computer Training Course',
    issuer: 'Star Computer Education Center',
    meta: null,
    category: 'Foundations',
  },
] as const

export const PHOTO_CATEGORIES: PhotoCategory[] = ['All', 'Campus', 'Event', 'Portrait', 'Lifestyle', 'Creative']

export const PHOTO_DISCIPLINES = [
  { title: 'Campus', note: 'Student life, architecture & Geeta University narratives' },
  { title: 'Event', note: 'Stage energy, cultural moments & rapid recap coverage' },
  { title: 'Portrait', note: 'Character-driven frames & 100 Faces editorial stories' },
  { title: 'Lifestyle', note: 'Everyday atmosphere, light & candid storytelling' },
  { title: 'Creative', note: 'Experimental framing, visual mood & cinematic compositions' },
] as const

export function getEmbedUrl(item: UnifiedVideoItem): string | null {
  if (item.sourceType === 'instagram') {
    const match = item.src.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/)
    if (match) {
      return `https://www.instagram.com/reel/${match[1]}/embed/captioned/`
    }
    return null
  }
  if (item.sourceType === 'youtube') {
    const shortMatch = item.src.match(/youtu\.be\/([A-Za-z0-9_-]{11})/)
    const longMatch = item.src.match(/[?&]v=([A-Za-z0-9_-]{11})/)
    const shortsMatch = item.src.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/)
    const id = shortMatch?.[1] ?? longMatch?.[1] ?? shortsMatch?.[1]
    if (id) {
      return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`
    }
  }
  return null
}
