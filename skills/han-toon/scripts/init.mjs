// node init.mjs <new folder>: a film project, ready to run.
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const to = process.argv[2] && resolve(process.argv[2]), from = join(dirname(fileURLToPath(import.meta.url)), '../template')
if (!to) { console.error('node init.mjs <new folder>'); process.exit(1) }
if (existsSync(to) && readdirSync(to).length) { console.error(`${to} already has files in it. Pick a new folder.`); process.exit(1) }
mkdirSync(to, { recursive: true })
cpSync(from, to, { recursive: true })
renameSync(join(to, 'gitignore'), join(to, '.gitignore')) // stored without the dot so that package managers do not drop it
const npm = spawnSync('npm install --no-audit --no-fund', { cwd: to, stdio: 'inherit', shell: true })
if (npm.status !== 0) { console.error('npm install failed'); process.exit(1) }
process.exitCode = spawnSync(process.execPath, ['tools/toon.mjs', 'check'], { cwd: to, stdio: 'inherit' }).status
if (!process.exitCode) console.log(`\nReady: ${to}`)
