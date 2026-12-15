import { createServer } from 'node:http'
import { readFileSync, realpathSync, lstatSync } from 'node:fs'
import { resolve, extname } from 'node:path'
if (!process.argv[2]) throw Error('请指定独立站点目录')
const root=realpathSync(process.argv[2])
const port=Number(process.argv[3] ?? 4173)
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.woff2':'font/woff2'}
function asset(url) {
  const path=decodeURIComponent(url.split('?')[0])
  const parts=path==='/' ? ['index.html'] : path.slice(1).split('/')
  let file=root
  for (const part of parts) {
    if (!/^[a-zA-Z0-9_\u4e00-\u9fff-][a-zA-Z0-9_ .\u4e00-\u9fff-]*$/.test(part)) throw Error()
    file=resolve(file,part)
    if (lstatSync(file).isSymbolicLink()) throw Error()
  }
  const type=types[extname(file).toLowerCase()]
  if (!type||!lstatSync(file).isFile()) throw Error()
  return {type,file}
}
asset('/')
const server=createServer((req,res)=>{
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
  if (req.headers.host!=='127.0.0.1:'+server.address().port) return res.writeHead(403).end()
  try {
    const {file,type}=asset(req.url)
    const body=req.method==='HEAD'?null:readFileSync(file)
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}).end(body)
  } catch {res.writeHead(404).end()}
})
server.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/'))
