import {hostPhotos} from './src/guide.js'
import {asset} from './assets.mjs'
// Bundle the UI files while retaining the existing Cloudflare assets.
import {readFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
process.chdir(import.meta.dirname)
const dir=mkdtempSync(join(tmpdir(),'captain-release-'))
let entry=readFileSync('src/worker.js','utf8')
const files={}
for(const [file,type] of [['ela-logo.png','image/png'],['style.css','text/css'],['whatsapp.css','text/css'],['client.js','text/javascript'],['leaflet.js','text/javascript'],['leaflet.css','text/css']]){
 const body=asset(file)
 const id=createHash('sha256').update(body).digest('hex').slice(0,12)
 const path='/ui/'+id+'/'+file
 if(!entry.includes('/'+file+'?v=offers1'))throw Error('Missing reference to '+file)
 entry=entry.replace('/'+file+'?v=offers1',path)
 files[path]=Buffer.isBuffer(body)?{body:body.toString('base64'),type,binary:true}:{body,type}
}
for(const [id] of Object.values(hostPhotos)){
 const path='/locations/'+id+'.webp'
 files[path]={body:readFileSync('public'+path).toString('base64'),type:'image/webp',binary:true}
}
const hook='async function serve(req,env){'
if(!entry.includes(hook))throw Error('Missing handler')
entry=entry.replace(hook,'const uiFiles='+JSON.stringify(files)+'\n'+hook+`
const file=uiFiles[new URL(req.url).pathname]
if(file)return new Response(file.binary?Uint8Array.from(atob(file.body),c=>c.charCodeAt(0)):file.body,{headers:{'Content-Type':file.binary?file.type:file.type+'; charset=utf-8','Cache-Control':file.type==='image/webp'?'public, max-age=3600':'public, max-age=31536000, immutable'}})
`)
execFileSync(process.env.ESBUILD||'esbuild',['--bundle','--format=esm','--target=es2022','--sourcefile=worker.js','--outfile='+join(dir,'worker.js')],{input:entry,cwd:'src'})
console.log(dir)
