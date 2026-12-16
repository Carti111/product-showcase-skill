import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = 'https://github.com/Leonxlnx/taste-skill.git'
const revision = '952435f63acece7d2fcb4b4d3c1786c1c43603e0'
const project = process.argv[3]
if (process.argv.length !== 2 && !(process.argv.length === 4 && process.argv[2] === '--project' && project)) {
  throw Error('用法 node install.mjs [--project <项目目录>]')
}
if (Number(process.versions.node.split('.')[0]) < 22) throw Error('请使用 Node.js 22 或更高版本')
const root = resolve(project || homedir(), '.agents/skills')
const roots = project ? [root] : [root, join(process.env.CODEX_HOME || join(homedir(), '.codex'), 'skills')]
const local = fileURLToPath(new URL('./skills/product-showcase', import.meta.url))
const taste = 'design-taste-frontend'
const main = 'product-showcase'

function check(dir, name) {
  const metadata = readFileSync(join(dir, 'SKILL.md'), 'utf8').split(/^---\s*$/m)[1] || ''
  if (!metadata.split(/\r?\n/).some(line => line.trim() === 'name: ' + name))
    throw Error('请检查已有目录中的 Skill 名称，未覆盖 ' + dir)
}
function installed(name) {
  for (const base of roots) {
    for (const folder of name === taste ? [taste, 'taste-skill'] : [name]) {
      const dir = join(base, folder)
      if (!existsSync(dir)) continue
      check(dir, name)
      console.log('保留已有版本', dir)
      return true
    }
  }
  return false
}
function install(dir, name) {
  check(dir, name)
  const target = join(root, name)
  const stage = mkdtempSync(join(root, '.install-'))
  try {
    const copy = join(stage, name)
    cpSync(dir, copy, { recursive: true, force: false, errorOnExist: true })
    if (existsSync(target)) throw Error('目标已存在 ' + target)
    renameSync(copy, target)
  } finally {
    rmSync(stage, { recursive: true, force: true, maxRetries: 3 })
  }
  console.log('已安装', target)
}

check(local, main)
const hasMain = installed(main)
const hasTaste = installed(taste)
mkdirSync(root, { recursive: true })
if (!hasTaste) {
  const temp = mkdtempSync(join(tmpdir(), 'product-showcase-'))
  try {
    const git = (...args) => execFileSync('git', args, { cwd: temp, stdio: 'inherit' })
    console.log('正在下载 Taste 2.5.1', source)
    git('init', '--quiet')
    const fetch = () => git('fetch', '--depth=1', '--no-tags', source, revision)
    try {
      fetch()
    } catch {
      console.warn('Taste 下载失败，重试一次。若仍失败，请检查 GitHub 连接后重新运行。')
      fetch()
    }
    git('checkout', revision, '--', 'skills/taste-skill', 'LICENSE')
    const dir = join(temp, 'skills/taste-skill')
    cpSync(join(temp, 'LICENSE'), join(dir, 'LICENSE'), { force: false, errorOnExist: true })
    install(dir, taste)
  } finally {
    rmSync(temp, { recursive: true, force: true, maxRetries: 3 })
  }
}
if (!hasMain) install(local, main)
console.log('请新开 Codex 会话。Taste 验收需要 Chrome、Edge 或 Chromium，可用 CHROME_PATH 指定路径。')
