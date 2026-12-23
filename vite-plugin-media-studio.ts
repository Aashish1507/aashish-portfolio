import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

const ALLOWED_TARGETS = new Set([
  'images/profile',
  'images/photography',
  'images/awards',
  'images/projects',
  'images/analytics',
  'images/certificates',
  'videos',
  'documents',
])

const ALLOWED_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.mp4',
  '.webm',
  '.mov',
  '.m4v',
  '.pdf',
])

function sanitizeFilename(name: string): string {
  const base = path.basename(name).replace(/[^a-zA-Z0-9._\-\s]/g, '').trim()
  return base || `asset-${Date.now()}`
}

function readRequestBody(req: NodeJS.ReadableStream): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    let total = 0
    const MAX_BYTES = 120 * 1024 * 1024 // 120MB local upload cap
    req.on('data', (chunk: Buffer) => {
      total += chunk.length
      if (total > MAX_BYTES) {
        reject(new Error('File exceeds 120MB local upload limit'))
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

export function mediaStudioPlugin(): Plugin {
  const rootDir = process.cwd()
  const publicDir = path.join(rootDir, 'public')
  const discoverScript = path.join(rootDir, 'scripts', 'discover-assets.mjs')
  const manifestPath = path.join(rootDir, 'src', 'data', 'discovered-assets.json')
  const overridesPath = path.join(rootDir, 'src', 'data', 'portfolio-overrides.json')

  function runDiscovery() {
    execFileSync(process.execPath, [discoverScript], { cwd: rootDir, stdio: 'inherit' })
  }

  return {
    name: 'aashish-local-media-studio',
    apply: 'serve', // Strictly dev-server only; never bundled into production!
    configureServer(server) {
      server.middlewares.use('/__media-api', async (req, res, next) => {
        const url = req.url ?? '/'

        // Enforce localhost-only access for safety
        const remote = req.socket.remoteAddress ?? ''
        const isLocal = remote === '127.0.0.1' || remote === '::1' || remote === '::ffff:127.0.0.1'
        if (!isLocal) {
          res.statusCode = 403
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Local access only' }))
          return
        }

        try {
          if (req.method === 'GET' && url === '/status') {
            const manifest = fs.existsSync(manifestPath)
              ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
              : {}
            const overrides = fs.existsSync(overridesPath)
              ? JSON.parse(fs.readFileSync(overridesPath, 'utf8'))
              : {}
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ manifest, overrides }))
            return
          }

          if (req.method === 'POST' && url === '/sync') {
            runDiscovery()
            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, manifest }))
            return
          }

          if (req.method === 'POST' && url === '/upload') {
            const raw = await readRequestBody(req)
            const body = JSON.parse(raw) as {
              target?: string
              filename?: string
              subfolder?: string
              dataUrl?: string
            }
            const target = body.target ?? ''
            if (!ALLOWED_TARGETS.has(target)) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid upload target folder' }))
              return
            }
            if (!body.filename || !body.dataUrl) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Missing filename or dataUrl' }))
              return
            }
            const safeName = sanitizeFilename(body.filename)
            const ext = path.extname(safeName).toLowerCase()
            if (!ALLOWED_EXTENSIONS.has(ext)) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: `Unsupported file type: ${ext}` }))
              return
            }

            const base64Match = body.dataUrl.match(/^data:[^;]+;base64,(.+)$/)
            if (!base64Match) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid base64 payload' }))
              return
            }

            const sub = body.subfolder ? sanitizeFilename(body.subfolder).replace(/\./g, '') : ''
            const destDir = sub ? path.join(publicDir, target, sub) : path.join(publicDir, target)
            if (!destDir.startsWith(publicDir)) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid path' }))
              return
            }
            fs.mkdirSync(destDir, { recursive: true })
            const destPath = path.join(destDir, safeName)
            fs.writeFileSync(destPath, Buffer.from(base64Match[1], 'base64'))

            runDiscovery()
            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, saved: `/${path.relative(publicDir, destPath).split(path.sep).join('/')}`, manifest }))
            return
          }

          if (req.method === 'POST' && url === '/overrides') {
            const raw = await readRequestBody(req)
            const parsed = JSON.parse(raw)
            fs.writeFileSync(overridesPath, JSON.stringify(parsed, null, 2) + '\n', 'utf8')
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true }))
            return
          }

          next()
        } catch (err) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Server error' }))
        }
      })

      // Auto-rescan when local files are dropped into public/
      server.watcher.on('add', (filePath) => {
        if (filePath.startsWith(publicDir) && !filePath.endsWith('.svg') && !filePath.endsWith('.txt') && !filePath.endsWith('.xml')) {
          try {
            runDiscovery()
          } catch {
            // Keep dev server alive
          }
        }
      })
      server.watcher.on('unlink', (filePath) => {
        if (filePath.startsWith(publicDir)) {
          try {
            runDiscovery()
          } catch {
            // Keep dev server alive
          }
        }
      })
    },
  }
}
