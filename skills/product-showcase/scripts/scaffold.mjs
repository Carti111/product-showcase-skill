import { readFileSync, realpathSync, mkdirSync, writeFileSync, copyFileSync, statSync } from 'node:fs'
import { resolve, dirname, extname, relative, isAbsolute } from 'node:path'

const [, , input, target] = process.argv
if (!input || !target) throw Error('用法：node scaffold.mjs profile.json 新站点目录')
const config = realpathSync(input)
const p = JSON.parse(readFileSync(config,'utf8').replace(/^\uFEFF/,''))
const out = resolve(target)
const assets = new URL('../assets/',import.meta.url)
const esc = s => {
  if (typeof s !== 'string' || !s.trim()) throw Error('请填写非空文本')
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
}
const name=esc(p.name), headline=esc(p.tagline), label=esc(p.action?.label)
const bases=['apple','nike','minimax','openai','github']
const reference=esc(p.style ?? 'apple')
const style=p.baseStyle ?? (bases.includes(reference) ? reference : 'apple')
if (!bases.includes(style)) throw Error('baseStyle 需为内置基础样式')
function rows(key,n=2) {
  const list=p[key] ?? []
  if (!Array.isArray(list)) throw Error(key+' 需要数组')
  return list.map(row=>{
    if (!Array.isArray(row) || row.length!==n) throw Error(key+' 每项需要 '+n+' 个值')
    return row.map(esc)
  })
}
const files=[]
function asset(key) {
  if (!p[key]) return ''
  const base=dirname(config)
  if (isAbsolute(p[key])) throw Error('素材需使用相对路径')
  const path=realpathSync(resolve(base,p[key]))
  const rel=relative(base,path)
  const ext=extname(path).toLowerCase()
  if (isAbsolute(rel)||rel.startsWith('..')||!statSync(path).isFile()||!['.png','.webp','.gif','.jpg','.jpeg'].includes(ext))
    throw Error('请检查素材目录和格式')
  const dest=key+ext
  files.push([path,dest])
  return dest
}
const logo=asset('logo'), image=asset('image')
const blocks=[]
function section(id,title,body) {
  if (body) blocks.push({id,title,html:`<section id="${id}"><div class="wrap"><h2>${title}</h2>${body}</div></section>`})
}
function cards(id,title,list) {
  if (list.length) section(id,title,`<div class="cards">${list.map(([a,b])=>`<article><h3>${a}</h3><p>${b}</p></article>`).join('')}</div>`)
}
cards('highlights','核心功能',rows('highlights'))
const cases=rows('cases',3)
if (cases.length) {
  const tabs=cases.map(([topic],i)=>`<button aria-pressed="${i===0}" aria-controls="case-${i}">${topic}</button>`).join('')
  const panels=cases.map(([topic,question,answer],i)=>`<article id="case-${i}"><h3>${topic}</h3><p>${question}</p><pre>${answer}</pre></article>`).join('')
  section('cases','使用示例',`<div data-cases><div role="group" aria-label="选择场景" hidden>${tabs}</div><div aria-live="polite">${panels}</div></div>`)
}
const steps=rows('steps')
if (steps.length) {
  const content=steps.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')
  const controls=p.interactive===true && steps.length>1 ? '<div hidden data-stepper><button>上一步</button><output></output><button>下一步</button></div>' : ''
  section('steps','快速开始',`<ol>${content}</ol>${controls}`)
}
const extras=rows('extras')
if (extras.length>=3) cards('extras','更多实用功能',extras)
section('faq','常见问题',rows('faq').map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''))
const href=p.action.href
if (typeof href!=='string' || /[\s\\]/.test(href)) throw Error('入口地址无效')
if (href.startsWith('#')) {
  if (!blocks.some(b=>'#'+b.id===href)) throw Error('入口锚点不存在')
} else {
  const url=new URL(href)
  if (url.protocol!=='https:' || !href.startsWith('https://') || url.username || url.password) throw Error('请使用无凭据的 HTTPS 链接')
}
const action=`<a class="primary" href="${esc(href)}">${label}</a>`
const values={
  name,headline,style,reference,action,
  icon:logo?`<link rel="icon" href="${logo}">`:'',
  logo:logo?`<img class="logo" alt="" src="${logo}">`:'',
  preview:image?`<img class="preview" src="${image}" alt="${esc(p.alt)}">`:p.preview?`<pre>${esc(p.preview)}</pre>`:'',
  nav:blocks.filter(b=>'#'+b.id!==href).slice(0,4).map(b=>`<a href="#${b.id}">${b.title}</a>`).join(''),
  sections:blocks.map(b=>b.html).join('\n'),
  closing:blocks.length>=3&&!href.startsWith('#')?`<section class="closing"><h2>${name}</h2>${action}</section>`:''
}
const html=readFileSync(new URL('index.html',assets),'utf8').replace(/\{\{(\w+)\}\}/g,(_,key)=>values[key])
mkdirSync(out)
for(const [src,dest] of files) copyFileSync(src,resolve(out,dest))
for(const asset of ['page.css','demo.js']) copyFileSync(new URL(asset,assets),resolve(out,asset))
writeFileSync(resolve(out,'index.html'),html)
console.log('生成完成',out)
if (reference!==style) console.log('已记录设计参考。请按选定文档定制 index.html 和 page.css，再验收页面。')
