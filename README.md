# Aashish — Creative Media & Digital Marketing Portfolio

A dark editorial, motion-driven portfolio website built with React, TypeScript, Vite, GSAP (ScrollTrigger), Motion for React, Lenis smooth scrolling, and Lucide icons.

## Quick Start

```bash
npm install
npm run dev      # Starts local dev server + auto-scans public/ media + enables dev-only Media Studio
npm run build    # Syncs assets, type-checks with tsc, and builds production bundle into dist/
npm run preview  # Serves production build locally for inspection
npm run sync-assets  # Manually re-run automatic asset discovery
```

## Updating Your Portfolio (No Code Redesign Needed)

### Option 1 — Local Media Studio (Dev Only)
Run `npm run dev` and click **Media** in the top navigation bar (visible **only** during local development — completely excluded from production builds). You can upload:
- `408.jpg` (your original portrait)
- `Aashish resume-5.pdf` (your original resume)
- Photography gallery images
- Award / trophy photograph
- Instagram insights dashboard screenshot
- Certificate scans
- Local MP4 / WebM videos
- Verified public Instagram Reel or YouTube URLs

### Option 2 — Drop Files Directly into `public/`
The automatic asset discovery script (`scripts/discover-assets.mjs`) runs before every `dev` and `build`, and watches `public/` during development:

| Asset Type | Folder | Automatic Behavior |
|---|---|---|
| Portrait (`408.jpg`) | `public/images/profile/` | Replaces the hero art-direction frame with your original portrait |
| Resume (`Aashish resume-5.pdf`) | `public/documents/` | Enables inline PDF preview modal and one-click download |
| Photography | `public/images/photography/` | Auto-categorizes (`campus`, `event`, `portrait`, `lifestyle`, `creative`) & reads dimensions for masonry lightbox |
| Project Media | `public/images/projects/<project-id>/` | Automatically attaches thumbnail & gallery to matching project case study |
| Trophy / Award Photo | `public/images/awards/` | Displays inside the Content Creator of the Month spotlight with fullscreen zoom |
| Insights Screenshot | `public/images/analytics/` | Enables expandable supporting screenshot below performance highlights |
| Certificates | `public/images/certificates/` | Adds view buttons inside Education & Certifications |
| Videos | `public/videos/` | Supports `.mp4`/`.webm`/`.mov` (optional same-name `.jpg`/`.png` used as poster thumbnail) |

### Option 3 — Edit Data Files Directly
- Core bio, experience, skills, education, awards, contact info: `src/data/portfolio-data.ts`
- External Instagram Reel / YouTube links & project overrides: `src/data/portfolio-overrides.json`

## Project IDs for `public/images/projects/<id>/`
- `geeta-university-campus-content`
- `geeta-campus-diaries`
- `talks-with-freshers`
- `100-faces-of-geeta-university`
- `campus-cutz`
- `university-event-coverage`
- `cinematic-reels`
- `cdic-promotional-content`
- `digital-marketing-projects`
- `youtube-video-editing`

## Security Note
- `vite-plugin-media-studio.ts` runs strictly with `apply: 'serve'` and verifies `localhost` remote addresses. Production builds (`dist/`) are 100% static and expose zero write endpoints.
- Before deploying, replace `https://aashish-portfolio.example/` in `public/robots.txt` and `public/sitemap.xml` with your live domain.
