import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs'
import { resolve, relative, isAbsolute, basename } from 'node:path'

const root = realpathSync(process.argv[2] || '.')
if (!lstatSync(root).isDirectory()) throw Error('请提供本地项目目录')
function file(path) {
  const p = resolve(root, path)
  if (!existsSync(p)) return
  const rel = relative(root, realpathSync(p))
  if (!rel || rel.startsWith('..') || isAbsolute(rel) || !lstatSync(p).isFile()) return
  return p
}
function read(path) {
  const p = file(path)
  return p && lstatSync(p).size < 1024 * 1024 ? readFileSync(p,'utf8').replace(/^\uFEFF/,'') : ''
}
function json(path) {
  try { return JSON.parse(read(path)) || {} } catch { return {} }
}
const evidence = []
const add = (source, name, version) => {
  if (typeof name === 'string' && name.trim() && !name.startsWith('__MSG_'))
    evidence.push({source, name:name.trim().slice(0,100), version:typeof version === 'string' ? version.slice(0,40) : undefined})
}
for (const path of ['brand.json','tools/rebrand/brand.json','package.json','release/app/package.json','src-tauri/tauri.conf.json']) {
  const p = json(path)
  add(path, p.productName || p.build?.productName || p.displayName || p.name, p.version)
}
for (const prefix of ['public/','','src/']) {
  const path = prefix+'manifest.json'
  const m = json(path)
  const key = /^__MSG_(\w+)__$/.exec(m.name)?.[1]
  if (!key) add(path,m.name,m.version)
  else for (const lang of new Set(['zh_CN',m.default_locale])) {
    if (!lang || !/^[\w-]+$/.test(lang)) continue
    const messages = prefix+'_locales/'+lang+'/messages.json'
    add(messages,json(messages)[key]?.message,m.version)
  }
}
for (const path of ['src/lib/brand.ts','src/brand.mjs','src/config/brand.ts']) {
  const src=read(path)
  add(path,src.match(/["']?\b(?:productName|name)["']?\s*:\s*["']([^"'\n]+)["']/)?.[1])
}
for (const path of ['pyproject.toml','Cargo.toml','go.mod','README.zh-CN.md','README.md']) {
  const src=read(path)
  const pattern=path.endsWith('.md') ? /^(?:#\s+|\s*<h1[^>]*>)([^<\n]+)/im :
    path==='go.mod' ? /^module\s+(\S+)/m : /^name\s*=\s*["']([^"']+)/m
  add(path,src.match(pattern)?.[1])
}
const files=['AGENTS.md','REBRAND.md','UPSTREAM.md','LICENSE','NOTICE','README.md','README.zh-CN.md','assets/icon.svg','assets/icon.png','public/favicon.svg','catalog.json','scripts/product-pages.mjs','src/product-guides.mjs'].filter(file)
console.log(JSON.stringify({directory:basename(root),brandCandidates:evidence,files,review:'按实际界面复核产品名、功能与公开发行状态。'}, null, 2))
