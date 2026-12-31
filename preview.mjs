import {postcard} from './src/postcards.js'
import {weatherResponse} from './src/weather.js'
import {asset} from './assets.mjs'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {extname} from 'node:path'
import {render} from './src/worker.js'
process.chdir(import.meta.dirname)
const types={'.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.css':'text/css','.js':'text/javascript'}
createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(path==='/weather.json'){
  const r=await weatherResponse()
  return res.writeHead(r.status,Object.fromEntries(r.headers)).end(await r.text())
 }
 if(path==='/')return res.writeHead(302,{Location:'/el/'}).end()
 const match=path.match(/^\/(el|en|de)(?:\/(family|longStay|business|brueckentage-2027))?\/?$/)
 if(match){
  const [,lang,route]=match
  const {result}=JSON.parse(readFileSync('preview-data/'+lang+'.json'))
  const html=render(lang,route,result.suite||{},result)
  return res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'}).end(html)
 }
 const art=path.match(/^\/postcards\/([a-z0-9]+)\.svg$/)
 if(art&&postcard(art[1]))return res.writeHead(200,{'Content-Type':'image/svg+xml'}).end(postcard(art[1]))
 const type=types[extname(path)]
 if(type && /^\/[a-zA-Z0-9_/-]+\.[a-z0-9]+$/.test(path)){
  try{
   const file=asset(path.slice(1))
   return res.writeHead(200,{'Content-Type':type}).end(file)
  }catch{}
 }
 res.writeHead(404).end()
}).listen(Number(process.env.PORT || 4187),'127.0.0.1')
