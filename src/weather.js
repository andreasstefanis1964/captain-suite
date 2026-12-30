const url='https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=37.9433&lon=23.7206'
const labels={
 el:['Καιρός στη Νέα Σμύρνη','Άνεμος','Υγρασία','Ωριαία πρόγνωση','Ενημέρωση','Αίθριος','Λίγες νεφώσεις','Μερική συννεφιά','Συννεφιά','Ομίχλη','Βροχή','Καταιγίδα','Χιόνι','Χιονόνερο'],
 en:['Weather in Nea Smyrni','Wind','Humidity','Hourly forecast','Updated','Clear','Mostly clear','Partly cloudy','Cloudy','Fog','Rain','Thunderstorms','Snow','Sleet'],
 de:['Wetter in Nea Smyrni','Wind','Luftfeuchtigkeit','Stündliche Vorhersage','Aktualisiert','Klar','Überwiegend klar','Teilweise bewölkt','Bewölkt','Nebel','Regen','Gewitter','Schnee','Schneeregen']
}
export function weatherBox(lang){
 const [title,wind,humidity,forecast,updated,...conditions]=labels[lang]
 return `<aside id="weather" class="weather" hidden aria-label="${title}" data-conditions="${conditions.join('|')}">
 <div><b>${title}</b><div class="weather-now"><span aria-hidden="true"></span><strong></strong><span class="sky"></span></div></div>
 <div class="weather-values"><div>${wind}<b class="wind"></b></div><div>${humidity}<b class="humidity"></b></div></div>
 <div class="weather-source">${forecast} · <time></time><br>${updated} <time></time><br>
 <a href="https://api.met.no/weatherapi/locationforecast/2.0/documentation" target="_blank" rel="noopener noreferrer">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></div></aside>`
}
export function current(properties,now){
 const hour=Math.floor(now/3600000)*3600000
 const slot=properties.timeseries.find(t=>Date.parse(t.time)===hour)
 const {air_temperature,wind_speed,relative_humidity}=slot.data.instant.details
 const code=slot.data.next_1_hours.summary.symbol_code
 const updated=Date.parse(properties.meta.updated_at)
 const index=['clearsky','fair','partlycloudy','cloudy','fog','rain','thunder','snow','sleet']
  .findIndex(key=>code.includes(key))
 if(![updated,air_temperature,wind_speed,relative_humidity].every(Number.isFinite)||index<0||now-updated>12*3600000)throw Error('Missing or outdated weather')
 return {hour,updated,index:code.includes('thunder')?6:index,night:code.endsWith('_night'),temp:Math.round(air_temperature),wind:Math.round(wind_speed*3.6),humidity:Math.round(relative_humidity)}
}
let pending
async function forecast(){
 const cache=globalThis.caches?.default
 const key='https://captain-suite.com/internal/nea-weather-v1'
 const cached=await cache?.match(key)
 const old=cached&&await cached.json()
 if(old?.expires>Date.now())return old.properties
 const headers={'User-Agent':'CaptainSuite/1.0 https://captain-suite.com/'}
 if(old?.modified)headers['If-Modified-Since']=old.modified
 const res=await fetch(url,{headers,signal:AbortSignal.timeout(4500)})
 if(!res.ok&&res.status!==304)throw Error('Weather service unavailable')
 const properties=res.status===304?old.properties:(await res.json()).properties
 const modified=res.headers.get('Last-Modified')||old?.modified
 const expires=Date.parse(res.headers.get('Expires'))||Date.now()+3600000
 await cache?.put(key,Response.json({properties,modified,expires},{headers:{'Cache-Control':'public,max-age=43200'}})).catch(()=>{})
 return properties
}
export async function weatherResponse(){
 try{
  pending??=forecast().finally(()=>{pending=null})
  const data=current(await pending,Date.now())
  const ttl=Math.max(0,Math.min(300,Math.floor((data.hour+3600000-Date.now())/1000)))
  return Response.json(data,{headers:{'Cache-Control':'public,max-age='+ttl}})
 }catch{return new Response(null,{status:503,headers:{'Cache-Control':'no-store'}})}
}
