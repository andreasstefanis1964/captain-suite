import {postcard} from './postcards.js'
import {guestReviews} from "./reviews.js"
import {toolbar} from './toolbar.js'
import {weatherBox,weatherResponse} from "./weather.js"
import {campaign,offersFor} from './offers.js'
import {whatsapp} from './direct.js'
import {controls,verification} from './measurement.js'
import {discovery} from './discover.js'
import {protect,legacyPage} from './security.js'
import {contentUrl} from './cms.js'
import {guide,guideTitle,hostPhotos} from './guide.js'
import {arrival} from './arrival.js'
import content from './content.json' with {type:'json'}
import {ui} from './ui.js'
const home='https://captain-suite.com', langs=Object.keys(ui), routes=['','family','business','longStay']
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const icons={boat:'M1 21q3-2 6 0t6 0t6 0t5 0M3 17h19l-3 2H6zM12 2v13H3Q9 9 12 2ZM15 6v9h6Z',calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18',guest:'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2a8 6 0 0 1 16 0v2M17 4q6 4 0 7m2 3q4 2 3 7',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',right:'M3 12h18m-7-7 7 7-7 7',left:'M21 12H3m7-7-7 7 7 7',down:'m6 9 6 6 6-6',menu:'M2 8h20M2 16h20',close:'M5 5l14 14M5 19 19 5',pin:'M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
function siteCredit(lang){
 const intro={
  el:'Η ιστοσελίδα σχεδιάστηκε και κατασκευάστηκε από την',
  en:'Website designed and built by',
  de:'Webdesign und Umsetzung von'
 }[lang]
 const url='https://ela-tourism-technologies.com/'+(lang==='en'?'':lang+'/')
 return `<div class="site-credit"><span>${intro}</span> <a href="${url}" target="_blank" rel="noopener noreferrer"><img src="/ela-logo.png?v=offers1" alt="" width="90" height="45" loading="lazy"><span>A.S. ELA TOURISM TECHNOLOGIES LTD</span></a></div>`
}
const contactCSS='<link rel="stylesheet" href="/whatsapp.css?v=offers1">'
export function render(lang,route='',live={},data){
const t=ui[lang].split('|'),s=content.find(c=>c.language===lang),d=Object.fromEntries(Object.keys(s).map(k=>[k,esc(live[k]||s[k])]))
const holiday=route===campaign,sub=holiday?0:routes.indexOf(route)
const offers=offersFor(lang,holiday)
const {title,desc,section}=discovery(lang,sub,d)
const path=l=>'/'+l+'/'+(route?route+'/':''),photos=[13,11,26,24,14,12,10,15,16,25],alt=[31,32,33,34,31,32,33,35,35,34],src=i=>'/img/'+i+'.webp'
const hero=live.photo?.startsWith('https://cdn.sanity.io/images/cidc8mlq/production/')?esc(live.photo)+'?w=2000&auto=format':src([13,11,14,26][sub])
const logo='<a class="brand" href="/'+lang+'/">'+icon('boat')+'<span>CAPTAIN<small>SUITE</small></span></a>'
const arrows='<button aria-label="'+t[37]+'" class="prev">'+icon('left')+'</button><button aria-label="'+t[38]+'" class="next">'+icon('right')+'</button>'
return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">${verification?'<meta name="google-site-verification" content="'+esc(verification)+'">':''}<link rel="icon" href="/boat.svg"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${holiday?offers.title+" | "+d.title:title}</title><meta name="description" content="${holiday?offers.intro:desc}"><link rel="canonical" href="${home+path(lang)}">${langs.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+home+path(l)+'">').join('')}<link rel="alternate" hreflang="x-default" href="${home+path('el')}"><meta name="robots" content="max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Captain’s Suite"><meta property="og:locale" content="${({el:'el_GR',en:'en_GB',de:'de_DE'})[lang]}"><meta property="og:title" content="${holiday?offers.title+" | "+d.title:title}"><meta property="og:description" content="${holiday?offers.intro:desc}"><meta property="og:url" content="${home+path(lang)}"><meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="${hero.startsWith('/')?home+hero:hero}"><link rel="stylesheet" href="/leaflet.css?v=offers1"><link rel="stylesheet" href="/style.css?v=offers1">${contactCSS}<script defer src="/leaflet.js?v=offers1"></script><script defer src="/client.js?v=offers1"></script>
<script type="application/ld+json">${JSON.stringify({
 '@context':'https://schema.org','@type':'VacationRental','@id':home+'/#suite',
 identifier:'captain-suite-00000776672',name:d.title,url:home+path(lang),description:d.intro,
 latitude:37.9433427,longitude:23.7205627,telephone:'+306976713377',image:photos.map(i=>home+src(i)),
 address:{'@type':'PostalAddress',streetAddress:'Dardanellion 62',addressLocality:'Nea Smyrni',addressRegion:'Attica',postalCode:'17124',addressCountry:'GR'},
 containsPlace:{'@type':'Accommodation',additionalType:'EntirePlace',numberOfBedrooms:2,numberOfBathroomsTotal:2,occupancy:{'@type':'QuantitativeValue',value:4},floorSize:{'@type':'QuantitativeValue',value:89,unitCode:'MTK'}}
})}</script></head>
<body><header>${logo}<nav>${offers.html?'<a class="menu-offers" href="#offers">'+offers.label+'</a>':''}${['suite','gallery','guide','location','contact'].map((k,i)=>'<a href="#'+k+'">'+[t[0],t[1],guideTitle(lang),t[2],t[3]][i]+'</a>').join('')}</nav>${toolbar(lang,path,t,icon)}</header><main><section class="hero">${offers.banner}<img class="back" src="${hero}" alt="${t[alt[photos.indexOf([13,11,14,26][sub])]]}" fetchpriority="high">

<div class="intro"><div class="eyebrow">${icon('pin')}${d.location}</div><h1 class="${sub?'sub':''}">${holiday?offers.title:sub?t[21+sub]:d.title}</h1><p>${holiday?offers.intro:sub?d[route]:d.intro}</p></div>
<div class="slider"><span>01</span><i></i>05 ${arrows}</div></section>
<div class="wrap"><form action="https://book.roompanda.com/captain-suite/rooms" id="book"><input type="hidden" name="lang" value="${lang}"><input type="hidden" name="currency" value="EUR">
${['checkin','checkout'].map((k,i)=>`<label class="field">${icon('calendar')}<span>${t[i+5]}<b>${t[8]}</b></span>${icon('down')}<input type="date" name="${k}" aria-label="${t[5+i]}" required></label>`).join('')}
<div class="people"><button class="field" type="button" aria-expanded="false">${icon('guest')}<span>${t[7]}<b>2 ${t[41]}</b></span>${icon('down')}</button><div class="panel" hidden></div></div><input name="adults" type="hidden" value="2"><input name="childrenAge" type="hidden" disabled><button class="cta">${t[9]} ${icon('right')}</button></form>
${section}
${offers.html}
<section class="split" id="suite"><article><small>${t[19]}</small><h2>${d.storyTitle}</h2><p>${d.story}</p><p>${d.amenities}</p><div class="facts">${[...t.slice(15,19),"Wi-Fi","TV 75″",...({el:["Κλιματισμός","Πλυντήριο πιάτων"],en:["Air conditioning","Dishwasher"],de:["Klimaanlage","Geschirrspüler"]})[lang]].map(x=>'<span>'+x+'</span>').join('')}</div></article><img loading="lazy" src="/img/14.webp" alt="${t[31]}"></section>
<section id="gallery"><small>${t[1]}</small><h2>${t[20]}</h2><div class="grid">${photos.map((x,i)=>`<button data-index="${i}" ${i>4?'hidden':''}><img loading="lazy" src="${src(x)}" alt="${t[alt[i]]}"></button>`).join('')}</div><button class="more">${t[48]} ↗</button></section>
${guestReviews(lang,esc)}
<section class="split" id="neighbourhood"><img loading="lazy" src="/locations/${hostPhotos.neighbourhood[0]}.webp" alt="${esc(hostPhotos.neighbourhood[['el','en','de'].indexOf(lang)+1])}"><article><small>${t[21]}</small><h2>${d.location}</h2><p>${d.area}</p></article></section>
${weatherBox(lang)}
${guide(lang,data)}
${arrival(lang,t[45],d.parking)}
<div class="links">${routes.slice(1).map((r,i)=>'<a href="/'+lang+'/'+r+'/">'+t[i+22]+' ↗</a>').join('')}</div>
<section class="faq"><h2>${t[25]}</h2>${[d.parking,d.arrival,d.direct,t[47]].map((x,i)=>'<details'+(i===0?' id="parking"':'')+'><summary>'+(i===3?t[46]:t[26+i])+'</summary><p>'+x+'</p></details>').join('')}<a class="cta" href="#book">${t[14]} ${icon('right')}</a></section></div></main>
<footer id="contact">${logo}<div>${t[45]}<br>${t[30]} 00000776672</div><div><a href="tel:+306976713377">+30 697 671 3377</a><br><a href="mailto:info@ela-tourism-technologies.com">info@ela-tourism-technologies.com</a><br>${whatsapp(lang,'footer')}</div>${siteCredit(lang)}</footer>${controls(lang)}${whatsapp(lang,'floating')}
<dialog><button class="close" aria-label="${t[36]}">${icon('close')}</button><img alt=""><div>${arrows}</div></dialog><script id="labels" type="application/json">${JSON.stringify(t)}</script></body></html>`}
export default {fetch(req,env){return protect(req,env,serve)}}
async function serve(req,env){
const u=new URL(req.url),[lang,route='']=u.pathname.split('/').slice(1)
if(u.pathname==="/weather.json")return weatherResponse()
if(langs.includes(lang)&&(routes.includes(route)||route===campaign)&&u.pathname==='/'+lang+(route?'/'+route:''))return Response.redirect(u.origin+u.pathname+'/'+u.search,301)
if(lang==='index.html')return Response.redirect(u.origin+'/el/'+u.search,301)
if(!lang)return Response.redirect(u.origin+'/el/'+u.search,302)
if(!langs.includes(lang)||!(routes.includes(route)||route===campaign)||u.pathname.split('/').filter(Boolean).length>2){
 if(['/privacy-policy.html','/page2.html'].includes(u.pathname))return legacyPage(u.pathname,contactCSS,whatsapp('en','floating'),siteCredit('en'))
 if(['/policy.html','/terms.html'].includes(u.pathname))return Response.redirect(u.origin+(u.pathname==='/terms.html'?'/page2.html':'/privacy-policy.html'),301)
 const art=u.pathname.match(/^\/postcards\/([a-z0-9]+)\.svg$/)
 if(art){
  const svg=postcard(art[1])
  if(svg)return new Response(svg,{headers:{'Content-Type':'image/svg+xml','Cache-Control':'public,max-age=86400'}})
 }
 let path
 try{path=decodeURIComponent(u.pathname)}catch{return new Response(null,{status:400})}
 if(/^\/img\/guide\//i.test(path)||(/^\/assets\/images\//i.test(path)&&!/^\/assets\/images\/(logo-captains-suite-dark-blue-128x128-1|logo-transparent-captains-suite-303x303)\.(png|webp)$/.test(path)))return new Response(null,{status:410})
 if(u.hostname==='captain-suite.com' && /^\/assets\/[a-zA-Z0-9._/-]+\.(css|woff2?|ttf|webp|png|jpe?g|gif|ico)$/i.test(u.pathname)){
  return fetch(u.origin+u.pathname,{redirect:'manual'})
 }
 return env.ASSETS.fetch(req)
}
let data
try{
 const response=await fetch(contentUrl(lang),{signal:AbortSignal.timeout(3000)})
 if(response.ok)data=(await response.json()).result
}catch{console.warn('Sanity unavailable')}
return new Response(render(lang,route,data?.suite||{},data),{headers:{'Content-Type':'text/html;charset=UTF-8','Content-Language':lang,'Referrer-Policy':'strict-origin-when-cross-origin'}})}
