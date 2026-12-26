// node tools/toon.mjs <command>
//   check                    is everything this needs on the machine?
//   look <t> [t ...]         pictures at those seconds, on one sheet    look 0-12/0.5 also works
//   strip <t>                30 frames in a row around a moment, to see how it moves
//   sheet [who]              character sheet, or the whole cast
//   same                     does every frame come out the same whichever order it is drawn in?
//   voice                    cut, tidy and measure the recordings
//   render [from] [to]       the picture, with every finished soundtrack put under it
//   mix                      one soundtrack for each song
//   review <file.mp4>        an overview of a finished film, half a second a picture
import { spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { cpus, homedir, platform } from 'node:os'
import { dirname, extname, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..'), WIN = platform() === 'win32', FPS = 60, W = 1080, H = 1920, HOME = homedir()
process.chdir(ROOT)
const [cmd, ...args] = process.argv.slice(2)
const stop = (m) => { console.error(m); process.exit(1) }

// ---- what the machine has. FFMPEG, CHROME and PYTHON override the search ----
const works = (p, a) => { try { return spawnSync(p, a, { stdio: 'ignore' }).status === 0 } catch { return false } }
const under = (dir, name, deep = 5) => {
  if (!existsSync(dir) || deep < 0) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? under(join(dir, e.name), name, deep - 1) : e.name === name ? [join(dir, e.name)] : []))
}
const first = (list) => { for (const f of list) { const v = f(); if (v) return v } }
const find = {
  ffmpeg: () => first([() => process.env.FFMPEG, () => works('ffmpeg', ['-version']) && 'ffmpeg', () => WIN && under(join(process.env.LOCALAPPDATA ?? '', 'Microsoft/WinGet/Packages'), 'ffmpeg.exe')[0]]),
  chrome: () => first([() => process.env.CHROME,
    () => [...(WIN ? [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean).map((d) => join(d, 'Google/Chrome/Application/chrome.exe')) : []),
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync),
    () => under(WIN ? join(process.env.LOCALAPPDATA ?? '', 'ms-playwright') : join(HOME, '.cache/ms-playwright'), WIN ? 'chrome.exe' : 'chrome')[0]]),
  python: () => first([() => process.env.PYTHON, () => ['python', 'python3', 'py', ...['anaconda3', 'miniconda3'].map((d) => join(HOME, d, WIN ? 'python.exe' : 'bin/python'))].find((p) => works(p, ['-c', 'import numpy, scipy']))]),
}
const HELP = { ffmpeg: 'ffmpeg, from ffmpeg.org (Windows: winget install Gyan.FFmpeg)', chrome: 'Google Chrome', python: 'Python 3 with numpy and scipy (pip install numpy scipy)' }
const need = (k) => find[k]() || stop(`Missing: ${HELP[k]}. If it is installed, set ${k.toUpperCase()} to its path.`)

const run = (p, a, o = {}) => { const r = spawnSync(p, a, { stdio: 'inherit', ...o }); if (r.status !== 0) stop(`${p} failed`); return r }
const quiet = ['-v', 'error', '-y']
const TILE = (cols, rows, w) => `scale=${w}:-2,tile=${cols}x${rows}:padding=8:color=white`

async function build() {
  const { build: b } = await import('esbuild')
  await b({ entryPoints: ['src/film.js', 'src/sheet.js'], outdir: 'build', bundle: true, format: 'iife', loader: { '.glb': 'dataurl' }, logLevel: 'error' })
}
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' }
async function open(path, width, height) {
  const server = createServer((q, r) => {
    const f = resolve(ROOT, normalize(decodeURIComponent(q.url.split('?')[0])).replace(/^[\\/]+/, '') || 'index.html')
    if (!f.startsWith(ROOT + sep) || !existsSync(f)) { r.writeHead(404); return r.end() }
    r.writeHead(200, { 'content-type': TYPE[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f))
  }).listen(0, '127.0.0.1')
  await new Promise((k) => server.on('listening', k))
  const { default: pup } = await import('puppeteer-core')
  const gpu = WIN ? ['--use-angle=d3d11', '--force_high_performance_gpu'] : platform() === 'darwin' ? ['--use-angle=metal'] : ['--enable-unsafe-swiftshader']
  const browser = await pup.launch({ executablePath: need('chrome'), headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', ...gpu], protocolTimeout: 600000 })
  const page = await browser.newPage()
  await page.setViewport({ width, height })
  let bad
  page.on('pageerror', (e) => { bad = e }); page.on('console', (m) => { if (m.type() === 'error') console.error('page:', m.text()) })
  const close = async () => { await browser.close(); server.close() }
  try { await page.goto(`http://127.0.0.1:${server.address().port}/${path}`); await page.evaluate(() => window.ready); if (bad) throw bad } catch (e) { await close(); stop(e.stack ?? String(e)) }
  return { page, close }
}
const draw = (page, t) => page.evaluate((x) => { window.__draw(x) }, t)
const jpeg = (page, quality = 90) => page.screenshot({ type: 'jpeg', quality, optimizeForSpeed: true })

async function pictures(times, out, width) {
  await build()
  const { page, close } = await open('index.html?sub=2', 1080, 1920), cols = Math.min(times.length, times.length > 12 ? 10 : 6), shots = []
  for (const t of times) { await draw(page, t); shots.push(await jpeg(page)) }
  await close()
  mkdirSync('renders', { recursive: true })
  run(need('ffmpeg'), [...quiet, '-f', 'image2pipe', '-c:v', 'mjpeg', '-i', '-', '-vf', TILE(cols, Math.ceil(times.length / cols), width), '-frames:v', '1', '-q:v', '3', '-update', '1', out], { input: Buffer.concat(shots), stdio: ['pipe', 'inherit', 'inherit'] })
  console.log(resolve(out), '\nleft to right:', times.map((t) => +t.toFixed(2)).join(' '))
}

const TASKS = {
  check() {
    let ok = true
    for (const k in find) { const v = find[k](); ok &&= !!v; console.log(v ? 'ok     ' : 'MISSING', k, v || HELP[k]) }
    if (!ok) process.exitCode = 1
  },
  look() {
    const t = args.flatMap((a) => { const m = a.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/); return m ? Array.from({ length: Math.floor((m[2] - m[1]) / m[3] + 1e-6) + 1 }, (_, i) => +m[1] + i * m[3]) : [Number(a)] })
    if (!t.length || t.some(Number.isNaN)) stop('look <seconds> ..., or look 0-12/0.5')
    return pictures(t, 'renders/look.jpg', t.length > 12 ? 216 : 420)
  },
  strip() { const t = Number(args[0]); if (!args[0] || Number.isNaN(t)) stop('strip <seconds>'); return pictures(Array.from({ length: 30 }, (_, i) => Math.max(0, t + (i - 15) / FPS)), 'renders/strip.jpg', 216) },
  async sheet() {
    await build()
    const who = args[0] ?? 'all', { page, close } = await open(`sheet.html?who=${encodeURIComponent(who)}`, 2160, 2400)
    mkdirSync('renders', { recursive: true })
    const out = `renders/sheet-${who}.jpg`
    writeFileSync(out, await jpeg(page, 88)); await close(); console.log(resolve(out))
  },
  async same() { // a frame that depends on the one drawn before it breaks a parallel render at every join
    await build()
    const { page, close } = await open('index.html?sub=2', 1080, 1920), end = await page.evaluate(() => window.__END), t = Array.from({ length: 16 }, (_, i) => (i + 0.5) / 16 * end), at = {}, ff = need('ffmpeg')
    const shot = async (x) => { await draw(page, x); return Buffer.from(await page.screenshot({ type: 'png', optimizeForSpeed: true })) }
    const pixels = (png) => run(ff, [...quiet, '-f', 'image2pipe', '-c:v', 'png', '-i', '-', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], { input: png, stdio: ['pipe', 'pipe', 'inherit'], maxBuffer: 1 << 26 }).stdout
    for (const x of t) at[x] = await shot(x)
    const off = []
    for (const x of [...t].reverse()) {
      const again = await shot(x)
      if (again.equals(at[x])) continue
      const a = pixels(at[x]), b = pixels(again)
      let n = 0, most = 0, box = [W, H, 0, 0]
      for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); if (d > most) most = d; if (d > 12) { n++; const px = i % W, py = (i / W) | 0; box = [Math.min(box[0], px), Math.min(box[1], py), Math.max(box[2], px), Math.max(box[3], py)] } }
      if (process.env.VERBOSE) console.log(x.toFixed(2), 'pixels off:', n, 'worst:', most, 'box:', box.join(' '))
      if (n > 40) off.push(`${x.toFixed(2)} (${n} pixels, x ${box[0]}-${box[2]}, y ${box[1]}-${box[3]})`)
    }
    await close()
    if (off.length) stop(`These moments change with the order they are drawn in: ${off.join(', ')}. Something in act() or then() keeps a value from the last frame.`)
    console.log('same: 16 moments, drawn forwards and backwards, match')
  },
  voice() { run(need('python'), ['tools/voice.py'], { env: { ...process.env, FFMPEG: need('ffmpeg') } }) },
  mix() { run(need('python'), ['tools/mix.py'], { env: { ...process.env, FFMPEG: need('ffmpeg') } }) },
  async render() {
    await build()
    const ff = need('ffmpeg'), { END } = await import('../src/time.js'), from = Math.round((Number(args[0]) || 0) * FPS), to = Math.round(Math.min(Number(args[1]) || END, END) * FPS), whole = from === 0 && !args[1]
    if (to <= from) stop('nothing to render')
    const n = Math.min(3, Math.max(1, Math.floor(cpus().length / 4)), Math.ceil((to - from) / 60)), t0 = Date.now()
    mkdirSync('renders/parts', { recursive: true })
    const parts = await Promise.all(Array.from({ length: n }, async (_, i) => {
      const a = from + Math.round((to - from) * i / n), b = from + Math.round((to - from) * (i + 1) / n), out = `renders/parts/${i}.mp4`, { page, close } = await open('index.html', 1080, 1920)
      const enc = spawn(ff, [...quiet, '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '3', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', out], { stdio: ['pipe', 'inherit', 'inherit'] })
      const done = new Promise((k) => enc.on('close', k))
      for (let f = a; f < b; f++) {
        await draw(page, f / FPS)
        if (!enc.stdin.write(await jpeg(page, 98))) await new Promise((k) => enc.stdin.once('drain', k))
        if ((f - a) % 300 === 299) console.log(`part ${i + 1}: ${Math.round((f - a) / (b - a) * 100)}%`)
      }
      enc.stdin.end(); await close()
      if (await done) stop('ffmpeg failed')
      return `file '${i}.mp4'`
    }))
    writeFileSync('renders/parts/list.txt', parts.join('\n'))
    const picture = whole ? 'renders/picture.mp4' : 'renders/clip.mp4'
    run(ff, [...quiet, '-f', 'concat', '-i', 'renders/parts/list.txt', '-c', 'copy', '-movflags', '+faststart', picture])
    rmSync('renders/parts', { recursive: true })
    console.log(resolve(picture), `${((to - from) / FPS).toFixed(1)} s of film in ${Math.round((Date.now() - t0) / 1000)} s`)
    for (const w of existsSync('renders/audio') ? readdirSync('renders/audio').filter((f) => f.endsWith('.wav')) : []) {
      const out = picture.replace('.mp4', `-${w.slice(0, -4)}.mp4`)
      run(ff, [...quiet, '-i', picture, '-ss', String(from / FPS), '-t', String((to - from) / FPS), '-i', `renders/audio/${w}`, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', out])
      console.log(resolve(out))
    }
  },
  review() {
    if (!args[0]) stop('review <file.mp4>')
    mkdirSync('renders/review', { recursive: true })
    for (const f of readdirSync('renders/review')) if (/^over\d+\.jpg$/.test(f)) rmSync(join('renders/review', f))
    run(need('ffmpeg'), [...quiet, '-i', args[0], '-vf', `fps=2,${TILE(8, 5, 260)}`, '-q:v', '3', 'renders/review/over%02d.jpg'])
    console.log(resolve('renders/review'))
  },
}
if (!TASKS[cmd]) stop(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport')[0].replace(/^\/\/ ?/gm, ''))
await TASKS[cmd]()
