/**
 * Re-encode the clips in public/videos.
 *
 * They are screen recordings exported at a far higher bitrate and resolution
 * than they are ever displayed at — how-it-works-animation.mp4 alone is 2.6 MB
 * for a 715x485 box. This caps each one at 2x its largest rendered size,
 * strips the (unused) audio, and moves the moov atom to the front so playback
 * can start before the file finishes downloading.
 *
 * The How It Works clip is scrubbed by scroll position rather than played, so
 * it gets a keyframe every 10 frames. Sparse keyframes are what makes scroll
 * scrubbing feel steppy.
 *
 * Needs ffmpeg, which is not a project dependency:
 *
 *   npm i -D ffmpeg-static
 *   npm run optimize:videos
 *
 * Originals are moved to public/videos/original/ rather than overwritten, so
 * you can compare and roll back.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, renameSync, existsSync, statSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

// Resolved at run time rather than imported, so ffmpeg-static stays out of
// package.json — Vercel installs devDependencies on every build, and an 82 MB
// binary download per deploy is not worth it for a script run by hand.
let ffmpeg
try {
  ffmpeg = (await import('ffmpeg-static')).default
} catch {
  console.error('ffmpeg not found. Install it first, then run this again:')
  console.error('  npm i -D ffmpeg-static && npm run optimize:videos')
  console.error('(or set FFMPEG to the path of an ffmpeg binary you already have)')
  process.exit(1)
}
ffmpeg = process.env.FFMPEG || ffmpeg

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = join(ROOT, 'public', 'videos')
const BACKUP = join(DIR, 'original')

// name -> { width: cap in px (2x the largest box it is drawn in), scrub }
const TARGETS = {
  'bed-animation.mp4': { width: 1036, scrub: false },
  'specialist-animation.mp4': { width: 1036, scrub: false },
  'medicine-animation.mp4': { width: 1036, scrub: false },
  'how-it-works-animation.mp4': { width: 1430, scrub: true },
}

const kb = (p) => (statSync(p).size / 1024).toFixed(0)

mkdirSync(BACKUP, { recursive: true })

let before = 0
let after = 0

for (const file of readdirSync(DIR).filter((f) => f.endsWith('.mp4'))) {
  const target = TARGETS[file]
  if (!target) {
    console.log(`skip (not in TARGETS): ${file}`)
    continue
  }

  const src = join(DIR, file)
  const backup = join(BACKUP, file)
  if (existsSync(backup)) {
    console.log(`skip (already optimised): ${file}`)
    continue
  }

  const sizeBefore = Number(kb(src))
  renameSync(src, backup)

  const args = [
    '-y',
    '-i',
    backup,
    '-an', // the page plays these muted
    '-vf',
    `scale='min(${target.width},iw)':-2:flags=lanczos`,
    '-c:v',
    'libx264',
    '-profile:v',
    'high',
    '-crf',
    target.scrub ? '26' : '30',
    '-preset',
    'slow',
    '-pix_fmt',
    'yuv420p',
    ...(target.scrub ? ['-g', '10', '-keyint_min', '10', '-sc_threshold', '0'] : []),
    '-movflags',
    '+faststart',
    src,
  ]

  process.stdout.write(`${file}: ${sizeBefore} KB -> `)
  execFileSync(ffmpeg, args, { stdio: ['ignore', 'ignore', 'ignore'] })
  const sizeAfter = Number(kb(src))
  console.log(`${sizeAfter} KB  (${Math.round((1 - sizeAfter / sizeBefore) * 100)}% smaller)`)

  before += sizeBefore
  after += sizeAfter
}

if (before) {
  console.log(
    `\ntotal ${(before / 1024).toFixed(2)} MB -> ${(after / 1024).toFixed(2)} MB. ` +
      `Originals kept in public/videos/original/ (gitignored).`,
  )
}
