const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],t=JSON.parse($('#labels').textContent),lang=document.documentElement.lang
const updateHeader=()=>$('header').classList.toggle('scrolled',window.scrollY>4)
updateHeader()
window.addEventListener('scroll',updateHeader,{passive:true})
window.addEventListener('pageshow',updateHeader)
$('.menu').onclick=()=>$('nav').classList.toggle('open')
document.addEventListener('click',e=>{
 if(!e.target.closest('.menu'))$('nav').classList.remove('open')
 if(!e.target.closest('.lang'))$('.lang').open=false
 if(!e.composedPath().includes($('.people')))toggle(false)
})
const pictures=all('.grid img'),dialog=$('dialog'),bg=$('.back'),slides=[bg.cloneNode(),...pictures.filter(x=>x.src!==bg.src).slice(0,4)]
let current=0,index=0
function show(i){index=(i+pictures.length)%pictures.length;const el=$('dialog img');el.src=pictures[index].src;el.alt=pictures[index].alt;if(!dialog.open)dialog.showModal()}
all('.grid button').forEach((el,i)=>el.onclick=()=>show(i))
$('.more').onclick=()=>show(0)
$('.close').onclick=()=>dialog.close()
for(const [k,v] of [['.prev',-1],['.next',1]]){
 $('dialog '+k).onclick=()=>show(index+v)
 $('.slider '+k).onclick=()=>{current=(current+v+5)%5;bg.src=slides[current].src;bg.alt=slides[current].alt;$('.slider span').textContent='0'+(current+1)}
}
dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)}
const f=$('form'),a=f.elements.checkin,b=f.elements.checkout,p=$('.panel'),guests=$('.people .field')
function nextDay(s){return new Date(Date.parse(s)+86400000).toISOString().slice(0,10)}
a.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Athens'}).format(new Date())
b.min=nextDay(a.min)
function dates(){
 if(a.value)b.min=nextDay(a.value)
 if(b.value<b.min)b.value=''
 for(const x of [a,b])x.parentElement.querySelector('b').textContent=x.value?new Date(x.value+'T12:00').toLocaleDateString(lang,{day:'numeric',month:'short',year:'numeric'}):t[8]
}
for(const x of [a,b]){
 x.onchange=dates
 x.onclick=()=>{try{x.showPicker()}catch{}}
}
let adults=2,ages=[]
function toggle(open){p.hidden=!open;guests.setAttribute('aria-expanded',open)}
guests.onclick=()=>toggle(p.hidden)
function people(){
 f.elements.adults.value=adults
 f.elements.childrenAge.disabled=!ages.length
 f.elements.childrenAge.value=ages.join(',')
 $('.people b').textContent=adults+' '+t[adults===1?40:41]+(ages.length?', '+ages.length+' '+t[ages.length===1?42:43]:'')
 p.innerHTML=[adults,ages.length].map((n,i)=>'<div><span>'+t[10+i]+'</span><button type="button" aria-label="'+t[10+i]+' −" '+(n<=1-i?'disabled':'')+'>−</button>'+n+'<button type="button" aria-label="'+t[10+i]+' +" '+(adults+ages.length>=4?'disabled':'')+'>+</button></div>').join('')+ages.map((age,i)=>'<div><span>'+t[12]+' '+(i+1)+'</span><select aria-label="'+t[12]+' '+(i+1)+'" required><option value="">'+t[49]+'</option>'+Array.from({length:18},(_,j)=>'<option '+(age===String(j)?'selected':'')+'>'+j+'</option>').join('')+'</select></div>').join('')+'<button class="cta" type="button">'+t[13]+'</button>'
 all('.panel button').forEach((x,i)=>x.onclick=()=>{if(i===4){if(validAges())toggle(false);return}if(i<2)adults+=i?1:-1;else if(i===2)ages.pop();else ages.push('');people()})
 all('.panel select').forEach((x,i)=>{x.onchange=()=>{ages[i]=x.value;f.elements.childrenAge.value=ages.join(',')};x.oninvalid=()=>toggle(true)})
}
function validAges(){const x=all('.panel select').find(el=>!el.value);if(x){toggle(true);x.reportValidity();return false}return true}
people();dates()
for(const link of all('.offers a[data-in]')){
 link.onclick=()=>{
  a.value=link.dataset.in
  b.value=link.dataset.out
  dates()
  guests.focus({preventScroll:true})
 }
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);$('.lang').open=false;$('nav').classList.remove('open')}})
f.onsubmit=e=>{if(!validAges()){e.preventDefault();return}}
{
 const areas=all('.switches button'),sections=all('.destinations'),filter=$('#activity')
 const box=$('.atlas'),canvas=$('#atlas'),home=[37.9433427,23.7205627]
 let active=0,points=[],map,layer
 $('.switches').hidden=filter.hidden=false
 function update(){
  const cards=[...sections[active].querySelectorAll('article')]
  const matches=(card,value)=>value==='all'||card.dataset.tags.split(' ').includes(value)
  for(const opt of filter.options)opt.disabled=!cards.some(c=>matches(c,opt.value))
  cards.forEach(c=>c.hidden=!matches(c,filter.value))
  points=cards.filter(c=>!c.hidden&&c.dataset.point!==',').map((card,i)=>{
   const btn=card.querySelector('.locate'),coords=card.dataset.point.split(',').map(Number)
   const point={card,coords,name:card.querySelector('h4').textContent,num:i+1}
   btn.hidden=!map
   btn.dataset.num=point.num
   btn.onclick=()=>{
    box.scrollIntoView({block:'center'})
    map.setView(coords,16,{animate:false})
    show(point)
   }
   return point
  })
  if(map)overview()
 }
 function choose(i){
  active=i
  sections.forEach((s,j)=>{
   s.hidden=i!==j
   s.querySelector('h3').hidden=true
   areas[j].setAttribute('aria-pressed',String(i===j))
  })
  filter.value='all'
  update()
 }
 function show({card,coords,name}){
  const content=document.createElement('div')
  const title=document.createElement('strong')
  title.textContent=name
  content.append(title,card.querySelector('a').cloneNode(true))
  L.popup({offset:[0,-15],maxWidth:215}).setLatLng(coords).setContent(content).openOn(map)
 }
 function fit(coords){
  map.closePopup()
  map.fitBounds(coords,{paddingTopLeft:[45,80],paddingBottomRight:[45,45],maxZoom:17,animate:false})
 }
 function overview(){
  fit([home,...points.map(p=>p.coords)])
  draw()
 }
 function pin(coords,label,text,kind){
  const icon=L.divIcon({className:'atlas-pin '+kind,html:text,iconSize:[32,32]})
  const marker=L.marker(coords,{icon,title:label}).addTo(layer)
  marker.getElement().setAttribute('aria-label',label)
  return marker
 }
 function draw(){
  layer.clearLayers()
  const suite={coords:home,name:"Captain’s Suite"}
  const groups=[]
  for(const point of [suite,...points]){
   const pixel=map.latLngToLayerPoint(point.coords)
   const group=groups.find(g=>g.pixel.distanceTo(pixel)<36)
   if(group)group.items.push(point)
   else groups.push({pixel,items:[point]})
  }
  for(const {items} of groups){
   const first=items[0]
   if(items.length===1&&first===suite)pin(home,suite.name,'⚓','suite-pin').bindPopup(suite.name)
   else if(items.length===1)pin(first.coords,first.name,String(first.num),'').on('click',()=>show(first))
   else pin(first.coords,items.map(p=>p.name).join(', '),'×'+items.length,first===suite?'suite-pin':'group-pin')
    .on('click',()=>fit(items.map(p=>p.coords)))
  }
 }
 function init(){
  box.hidden=false
  const status=box.querySelector('p')
  if(!window.L){
   canvas.hidden=$('.overview').hidden=true
   status.hidden=false
   return
  }
  map=L.map(canvas,{zoomControl:false,scrollWheelZoom:false,maxZoom:19})
  layer=L.layerGroup().addTo(map)
  L.control.zoom({zoomInTitle:canvas.dataset.plus,zoomOutTitle:canvas.dataset.minus}).addTo(map)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
   maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  }).on('tileerror',()=>status.hidden=false).on('tileload',()=>status.hidden=true).addTo(map)
  $('.overview').onclick=overview
  update()
  map.on('zoomend',draw)
 }
 areas.forEach((btn,i)=>btn.onclick=()=>choose(i))
 filter.onchange=update
 choose(0)
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();init()}
  },{rootMargin:'250px'})
  observer.observe($('#guide'))
 }else init()
}
all('.places img[data-local]').forEach(img=>{
 const fallback=()=>{if(img.getAttribute('src')!==img.dataset.local)img.src=img.dataset.local}
 img.addEventListener('error',fallback,{once:true})
 if(img.complete&&!img.naturalWidth)fallback()
})
// Named, non-personal campaign links only. No cookie, click ID or visitor identifier.
const channels=new Map([['partners',['local_partners','referral']],['company',['corporate','referral']],['return',['returning_guests','email']],['instagram',['instagram','social']],['facebook',['facebook','social']],['search',['google','cpc']]])
const via=new URLSearchParams(location.search).get('via')
if(channels.has(via)){
 const [source,medium]=channels.get(via)
 const stay=location.pathname.split('/')[2]||'suite'
 for(const [name,value] of Object.entries({utm_source:source,utm_medium:medium,utm_campaign:'captain_direct',utm_content:lang+'_'+stay})){
  const input=document.createElement('input')
  input.type='hidden';input.name=name;input.value=value;f.append(input)
 }
 for(const a of all('a[href^="/"]')){
  const url=new URL(a.href)
  if(url.origin===location.origin){url.searchParams.set('via',via);a.href=url.href}
 }
}
$('.benefits a[href="#parking"]').addEventListener('click',()=>{$('#parking').open=true})

// Basic consent mode. No Google Analytics script or pings before opt-in.
function configureStats(box){
 const id=box.dataset.tag,manage=$('#manage-consent'),key='cs_stats_v1'
 const choice=()=>document.cookie.split('; ').find(x=>x.startsWith(key+'='))?.split('=')[1]
 let active=false
 function start(){
  if(active)return
  active=true
  window['ga-disable-'+id]=false
  window.dataLayer=window.dataLayer||[]
  function gtag(){window.dataLayer.push(arguments)}
  gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
  gtag('consent','update',{analytics_storage:'granted'})
  gtag('js',new Date())
  const page=new URL(location.origin+location.pathname)
  if(channels.has(via))for(const x of f.querySelectorAll('input[name^="utm_"]'))page.searchParams.set(x.name,x.value)
  // Keep only campaign labels. Never forward arbitrary query strings to Analytics.
  const inbound=new URLSearchParams(location.search)
  if(!channels.has(via)){
   const clean=x=>/^[a-zA-Z][a-zA-Z0-9_-]{0,62}$/.test(x||'')&&!/\d{7}/.test(x)
   if(clean(inbound.get('utm_source'))&&clean(inbound.get('utm_medium'))){
    for(const key of ['utm_source','utm_medium','utm_campaign','utm_content']){
     const value=inbound.get(key)
     if(clean(value))page.searchParams.set(key,value)
    }
   }
  }
  gtag('set','linker',{domains:['book.roompanda.com'],decorate_forms:true})
  gtag('config',id,{send_page_view:false,page_location:page.href,page_referrer:document.referrer?new URL(document.referrer).origin:'',allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,cookie_flags:'SameSite=Lax;Secure'})
  gtag('event','page_view',{send_to:id,page_location:page.href})
  const script=document.createElement('script')
  script.async=true
  script.src='https://www.googletagmanager.com/gtag/js?id='+id
  document.head.appendChild(script)
  for(const link of all('a[data-contact]'))link.addEventListener('click',()=>{
   if(active)gtag('event','whatsapp_click',{language:lang,placement:link.dataset.contact,transport_type:'beacon'})
  })
  f.addEventListener('submit',e=>{
   if(active&&!e.defaultPrevented)gtag('event','roompanda_search',{language:lang,guest_count:adults+ages.length,nights:(b.valueAsNumber-a.valueAsNumber)/86400000,transport_type:'beacon'})
  })
 }
 function setChoice(allow){
  document.cookie=key+'='+(allow?'yes':'no')+'; Path=/; Max-Age=15552000; SameSite=Lax; Secure'
  box.hidden=true
  if(allow){start();return}
  window['ga-disable-'+id]=true
  for(const name of ['_ga','_ga_'+id.slice(2)])for(const domain of ['', '; Domain='+location.hostname]){
   document.cookie=name+'=; Path=/; Max-Age=0; Secure; SameSite=Lax'+domain
  }
  if(active){active=false;location.reload()}
 }
 manage.onclick=()=>{box.hidden=false;$('#reject-stats').focus()}
 $('#reject-stats').onclick=()=>setChoice(false)
 $('#accept-stats').onclick=()=>setChoice(true)
 if(choice()==='yes')start()
 else if(choice()!=='no')box.hidden=false
}
if($('#consent-box'))configureStats($('#consent-box'))

const weather=$('.weather')
if(weather){
 const clock=new Intl.DateTimeFormat(lang,{timeZone:'Europe/Athens',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 const conditions=weather.dataset.conditions.split('|')
 const times=weather.querySelectorAll('time')
 let busy=false,last=0
 async function refreshWeather(){
  if(document.hidden||busy||Date.now()-last<60000)return
  busy=true
  try{
   const response=await fetch('/weather.json',{signal:AbortSignal.timeout(7000)})
   if(!response.ok)throw Error()
   const w=await response.json()
   const icons=[w.night?'☾':'☀',w.night?'☾':'🌤',w.night?'☁':'⛅','☁','🌫','🌧','⛈','❄','🌨']
   weather.querySelector('[aria-hidden]').textContent=icons[w.index]
   weather.querySelector('strong').textContent=w.temp+' °C'
   weather.querySelector('.sky').textContent=conditions[w.index]
   weather.querySelector('.wind').textContent=w.wind+' km/h'
   weather.querySelector('.humidity').textContent=w.humidity+'%'
   ;[w.hour,w.updated].forEach((value,i)=>{
    times[i].dateTime=new Date(value).toISOString()
    times[i].textContent=clock.format(value)
   })
   last=Date.now()
   weather.hidden=false
  }catch{weather.hidden=true}
  finally{busy=false}
 }
 refreshWeather()
 setInterval(refreshWeather,300000)
 document.addEventListener('visibilitychange',refreshWeather)
}
