import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const outputPath = path.join(rootDir, 'src', 'data', 'discovered-assets.json')

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])
const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov', '.m4v'])
const DOC_EXTS = new Set(['.pdf'])

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

function toWebPath(absPath) {
  return '/' + path.relative(publicDir, absPath).split(path.sep).join('/')
}

function titleFromFilename(file) {
  return path
    .basename(file, path.extname(file))
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

function inferPhotoCategory(relPath) {
  const lower = relPath.toLowerCase()
  if (lower.includes('campus') || lower.includes('geeta') || lower.includes('uni')) return 'Campus'
  if (lower.includes('event') || lower.includes('fest') || lower.includes('stage') || lower.includes('concert')) return 'Event'
  if (lower.includes('portrait') || lower.includes('face') || lower.includes('headshot')) return 'Portrait'
  if (lower.includes('lifestyle') || lower.includes('street') || lower.includes('daily')) return 'Lifestyle'
  return 'Creative'
}

function readImageDimensions(filePath) {
  try {
    const fd = fs.openSync(filePath, 'r')
    const stat = fs.fstatSync(fd)
    const size = Math.min(stat.size, 65536)
    const buf = Buffer.alloc(size)
    fs.readSync(fd, buf, 0, size, 0)
    fs.closeSync(fd)

    // PNG
    if (buf.length >= 24 && buf.readUInt32BE(0) === 0x89504e47) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
    }

    // JPEG
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2
      while (offset + 9 < buf.length) {
        if (buf[offset] !== 0xff) break
        const marker = buf[offset + 1]
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) }
        }
        const segmentLen = buf.readUInt16BE(offset + 2)
        if (segmentLen < 2) break
        offset += 2 + segmentLen
      }
    }

    // WebP (VP8X / VP8 / VP8L)
    if (buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16)
      if (chunk === 'VP8X') {
        const width = 1 + buf.readUIntLE(24, 3)
        const height = 1 + buf.readUIntLE(27, 3)
        return { width, height }
      }
      if (chunk === 'VP8L') {
        const b = buf.readUInt32LE(21)
        const width = (b & 0x3fff) + 1
        const height = ((b >> 14) & 0x3fff) + 1
        return { width, height }
      }
      if (chunk === 'VP8 ') {
        const width = buf.readUInt16LE(26) & 0x3fff
        const height = buf.readUInt16LE(28) & 0x3fff
        return { width, height }
      }
    }
  } catch {
    // Ignore unreadable headers
  }
  return { width: null, height: null }
}

function getOrientation(width, height) {
  if (!width || !height) return 'landscape'
  const ratio = width / height
  if (ratio < 0.85) return 'portrait'
  if (ratio > 1.2) return 'landscape'
  return 'square'
}

function walkFiles(dir, allowedExts) {
  if (!fs.existsSync(dir)) return []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const results = []
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, allowedExts))
    } else if (allowedExts.has(path.extname(entry.name).toLowerCase())) {
      results.push(full)
    }
  }
  return results.sort()
}

function discoverAssets() {
  const dirs = [
    path.join(publicDir, 'images', 'profile'),
    path.join(publicDir, 'images', 'photography'),
    path.join(publicDir, 'images', 'awards'),
    path.join(publicDir, 'images', 'projects'),
    path.join(publicDir, 'images', 'analytics'),
    path.join(publicDir, 'images', 'certificates'),
    path.join(publicDir, 'videos'),
    path.join(publicDir, 'documents'),
  ]
  dirs.forEach(ensureDir)

  const profileFiles = walkFiles(path.join(publicDir, 'images', 'profile'), IMAGE_EXTS)
  const preferredPortrait = profileFiles.find((f) => path.basename(f).toLowerCase().includes('408')) ?? profileFiles[0] ?? null

  const photographyFiles = walkFiles(path.join(publicDir, 'images', 'photography'), IMAGE_EXTS)
  const photography = photographyFiles.map((file) => {
    const rel = path.relative(path.join(publicDir, 'images', 'photography'), file)
    const { width, height } = readImageDimensions(file)
    return {
      id: path.basename(file, path.extname(file)),
      src: toWebPath(file),
      filename: path.basename(file),
      title: titleFromFilename(file),
      category: inferPhotoCategory(rel),
      width,
      height,
      orientation: getOrientation(width, height),
      alt: `${titleFromFilename(file)} — ${inferPhotoCategory(rel)} photography by Aashish`,
    }
  })

  const awardFiles = walkFiles(path.join(publicDir, 'images', 'awards'), IMAGE_EXTS)
  const awards = awardFiles.map((file) => ({
    src: toWebPath(file),
    filename: path.basename(file),
    title: titleFromFilename(file),
    alt: `${titleFromFilename(file)} — Recognition received by Aashish`,
  }))

  const analyticsFiles = walkFiles(path.join(publicDir, 'images', 'analytics'), IMAGE_EXTS)
  const analytics = analyticsFiles.map((file) => ({
    src: toWebPath(file),
    filename: path.basename(file),
    title: titleFromFilename(file),
    alt: `Instagram insights dashboard screenshot — ${titleFromFilename(file)}`,
  }))

  const certificateFiles = walkFiles(path.join(publicDir, 'images', 'certificates'), IMAGE_EXTS)
  const certificates = certificateFiles.map((file) => ({
    src: toWebPath(file),
    filename: path.basename(file),
    title: titleFromFilename(file),
    alt: `Certificate — ${titleFromFilename(file)}`,
  }))

  const projectRoot = path.join(publicDir, 'images', 'projects')
  const projectImages = walkFiles(projectRoot, IMAGE_EXTS).map((file) => {
    const rel = path.relative(projectRoot, file)
    const segments = rel.split(path.sep)
    const group = segments.length > 1 ? segments[0] : 'general'
    const { width, height } = readImageDimensions(file)
    return {
      src: toWebPath(file),
      filename: path.basename(file),
      group,
      title: titleFromFilename(file),
      width,
      height,
      orientation: getOrientation(width, height),
    }
  })

  const videoDir = path.join(publicDir, 'videos')
  const videoThumbnails = walkFiles(videoDir, IMAGE_EXTS)
  const videoFiles = walkFiles(videoDir, VIDEO_EXTS)
  const videos = videoFiles.map((file) => {
    const base = path.basename(file, path.extname(file)).toLowerCase()
    const matchThumb = videoThumbnails.find((img) => path.basename(img, path.extname(img)).toLowerCase() === base)
    return {
      id: base,
      src: toWebPath(file),
      filename: path.basename(file),
      title: titleFromFilename(file),
      poster: matchThumb ? toWebPath(matchThumb) : null,
      format: base.includes('horizontal') || base.includes('wide') || base.includes('16x9') ? 'horizontal' : 'vertical',
    }
  })

  const docFiles = walkFiles(path.join(publicDir, 'documents'), DOC_EXTS)
  const preferredResume = docFiles.find((f) => path.basename(f).toLowerCase().includes('resume')) ?? docFiles[0] ?? null

  const manifest = {
    generatedAt: new Date().toISOString(),
    portrait: preferredPortrait
      ? {
          src: toWebPath(preferredPortrait),
          filename: path.basename(preferredPortrait),
          alt: 'Aashish — Content Creator, Video Editor & Digital Marketing Professional',
        }
      : null,
    resume: preferredResume
      ? {
          src: toWebPath(preferredResume),
          filename: path.basename(preferredResume),
          sizeBytes: fs.statSync(preferredResume).size,
        }
      : null,
    photography,
    awards,
    analytics,
    certificates,
    projectImages,
    videos,
    counts: {
      totalImages: profileFiles.length + photography.length + awards.length + analytics.length + certificates.length + projectImages.length,
      photography: photography.length,
      videos: videos.length,
      awards: awards.length,
      analytics: analytics.length,
      certificates: certificates.length,
      projects: projectImages.length,
      hasPortrait: Boolean(preferredPortrait),
      hasResume: Boolean(preferredResume),
    },
  }

  ensureDir(path.dirname(outputPath))
  fs.writeFileSync(outputPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8')
  console.log(
    `[discover-assets] Synced: portrait=${manifest.counts.hasPortrait ? 'yes' : 'no'}, resume=${manifest.counts.hasResume ? 'yes' : 'no'}, photos=${manifest.counts.photography}, videos=${manifest.counts.videos}, awards=${manifest.counts.awards}, analytics=${manifest.counts.analytics}`
  )
}

discoverAssets()
