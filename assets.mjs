import {readFileSync} from 'node:fs'
export function asset(file){
 if(file==='leaflet.js'||file==='leaflet.css'){
  const root='node_modules/leaflet/'
  const license=readFileSync(root+'LICENSE','utf8')
  return '/*'+license+'*/\n'+readFileSync(root+'dist/'+file,'utf8').replace('//# sourceMappingURL=leaflet.js.map','')
 }
 return readFileSync('public/'+file,/\.(js|css)$/.test(file)?'utf8':null)
}
