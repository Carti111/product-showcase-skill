import { readFileSync, statSync, realpathSync } from 'node:fs'
import { resolve, relative, isAbsolute } from 'node:path'
if (!process.argv[2]) throw Error('指定生成的站点目录')
const site=realpathSync(process.argv[2])
const html=readFileSync(resolve(site,'index.html'),'utf8')
const fail=[]
for (const tag of ['title','h1','main']) {
  if (html.match(new RegExp('<'+tag+'[ >]','g'))?.length!==1) fail.push(tag+' 应恰好出现一次')
}
const ids=[...html.matchAll(/\sid="([^"]*)"/g)].map(m=>m[1])
if (new Set(ids).size!==ids.length) fail.push('重复 ID')
if (!html.includes('class="primary"')) fail.push('缺主操作')
for(const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
  if (!/\salt="/.test(tag)) fail.push('缺图片替代文本')
}
for(const [,key,value] of html.matchAll(/\s(href|src|aria-controls)="([^"]*)"/g)) {
  if (key==='aria-controls' || value.startsWith('#')) {
    if(!ids.includes(value.replace(/^#/,''))) fail.push('无效锚点 '+value)
    continue
  }
  if (/^https:\/\//.test(value) && key==='href') continue
  try {
    const path=realpathSync(resolve(site,decodeURIComponent(value.split(/[?#]/)[0])))
    const rel=relative(site,path)
    if (rel.startsWith('..')||isAbsolute(rel)||!statSync(path).isFile()||!statSync(path).size) throw Error()
  } catch { fail.push('资源无效 '+value) }
}
if (fail.length) {console.error(fail.join('\n'));process.exitCode=1}
else console.log('通过：页面结构、主入口、本地资源和锚点。外链与实际内容需另行核实。')
