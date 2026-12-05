/**
 * Re-encode the clips in public/videos.
 *
 * They are screen recordings exported at a far higher bitrate and resolution
 * than they are ever displayed at - how-it-works-animation.mp4 alone is 2.6 MB
 * for a 715x485 box. This caps each one at 2x its largest rendered size,
 * strips the (unused) audio, and moves the moov atom to the front so playback
 * can start before the file finishes downloading.
 *
 * The How It Works clip is scrubbed by scroll position rather than played, so
 * it gets a keyframe every 10 frames. Sparse keyframes are what makes scroll
 * scrubbing feel steppy.
 *
 * Needs ffmpeg, which is deliberately not a project dependency - Vercel
 * installs devDependencies on every build and the binary is ~80 MB:
 *
 *   npm i --no-save ffmpeg-static
 *   npm run optimize:videos
 *
 * Safe to re-run, and safe to interrupt. Nothing in public/videos is touched
 * until ffmpeg has exited cleanly and produced a smaller file; the original is
 * copied to public/videos/original/ before it is replaced. Any failure leaves
 * the directory exactly as it was.
 */
import { spawnSync } from 'node:child_process'
import {
  mkdirSync,
  copyFileSync,
  renameSync,
  unlinkSync,
  existsSync,
  statSync,
  readdirSync,
} from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

let ffmpeg = process.env.FFMPEG
if (!ffmpeg) {
  try {
    ffmpeg = (await import('ffmpeg-static')).default
  } catch {
    console.error('ffmpeg not found. Install it first, then run this again:')
    console.error('  npm i --no-save ffmpeg-static && npm run optimize:videos')
    console.error('(or set FFMPEG to the path of an ffmpeg binary you already have)')
    process.exit(1)
  }
}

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

const kb = (p) => Math.round(statSync(p).size / 1024)

/** Source width, read back from ffmpeg's own stream report. */
function probeWidth(file) {
  // `ffmpeg -i <file>` with no output exits non-zero and prints the streams.
  const out = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' })
  const text = (out.stdout || '') + (out.stderr || '')
  const line = text.split('\n').find((l) => l.includes('Video:'))
  const match = line && line.match(/ (\d{2,5})x(\d{2,5})/)
  return match ? Number(match[1]) : null
}

mkdirSync(BACKUP, { recursive: true })

let before = 0
let after = 0
let failures = 0

for (const file of readdirSync(DIR).filter((f) => f.endsWith('.mp4'))) {
  const target = TARGETS[file]
  if (!target) {
    console.log('skip (not listed in TARGETS): ' + file)
    continue
  }

  const src = join(DIR, file)
  const backup = join(BACKUP, file)
  if (existsSync(backup)) {
    console.log('skip (already optimised, backup exists): ' + file)
    continue
  }

  const sizeBefore = kb(src)
  const sourceWidth = probeWidth(src)
  if (!sourceWidth) {
    console.log('skip (could not read dimensions): ' + file)
    failures += 1
    continue
  }

  // Never upscale, and keep the width even for yuv420p.
  const width = Math.max(2, Math.min(target.width, sourceWidth) & ~1)
  const tmp = join(DIR, '.tmp-' + file)

  process.stdout.write(file + ': ' + sourceWidth + 'px ' + sizeBefore + ' KB -> ')

  const args = [
    '-y',
    '-i', src,
    '-an',
    // A plain integer, so there is no ffmpeg filter quoting to get wrong.
    // -2 keeps the aspect ratio and rounds the height to an even number.
    '-vf', 'scale=' + width + ':-2:flags=lanczos',
    '-c:v', 'libx264',
    '-profile:v', 'high',
    '-crf', target.scrub ? '26' : '30',
    '-preset', 'slow',
    '-pix_fmt', 'yuv420p',
  ]
  if (target.scrub) args.push('-g', '10', '-keyint_min', '10', '-sc_threshold', '0')
  args.push('-movflags', '+faststart', tmp)

  const result = spawnSync(ffmpeg, args, { encoding: 'utf8' })

  if (result.status !== 0 || !existsSync(tmp)) {
    console.log('FAILED (original untouched)')
    console.error((result.stderr || '').split('\n').slice(-6).join('\n'))
    if (existsSync(tmp)) unlinkSync(tmp)
    failures += 1
    continue
  }

  const sizeAfter = kb(tmp)
  if (sizeAfter >= sizeBefore) {
    console.log(sizeAfter + ' KB - no smaller, keeping the original')
    unlinkSync(tmp)
    continue
  }

  copyFileSync(src, backup)
  renameSync(tmp, src)
  console.log(sizeAfter + ' KB  (' + Math.round((1 - sizeAfter / sizeBefore) * 100) + '% smaller)')

  before += sizeBefore
  after += sizeAfter
}

if (before) {
  console.log(
    '\ntotal ' + (before / 1024).toFixed(2) + ' MB -> ' + (after / 1024).toFixed(2) + ' MB. ' +
      'Originals are in public/videos/original/ (gitignored).',
  )
}
if (failures) {
  console.log(failures + ' file(s) failed; those are unchanged.')
  process.exit(1)
}
