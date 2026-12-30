const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],t=JSON.parse($('#labels').textContent),lang=document.documentElement.lang
const updateHeader=()=>$('header').classList.toggle('scrolled',window.scrollY>4)
updateHeader()
window.addEventListener('scroll',updateHeader,{passive:true})
window.addEventListener('pageshow',updateHeader)
$('.menu').onclick=()=>$('nav').classList.toggle('open')
document.addEventListener('click',e=>{
 if(!e.target.closest('.menu'))$('nav').classList.remove('open')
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
{
 const picker=document.createElement('dialog')
 picker.className='stay-picker'
 picker.setAttribute('aria-label',t[8])
 picker.innerHTML=`<button class="dismiss" aria-label="${t[36]}">×</button>
 <h2>${t[8]}</h2><div class="range"></div>
 <div class="months"><button aria-label="${t[37]}">‹</button><strong aria-live="polite"></strong><button aria-label="${t[38]}">›</button></div>
 <div class="days"></div><button class="apply">${t[13]}</button>`
 document.body.append(picker)
 const range=picker.querySelector('.range'),days=picker.querySelector('.days'),apply=picker.querySelector('.apply')
 const [prev,next]=picker.querySelectorAll('.months button')
 const date=s=>new Date(s+'T12:00')
 const fmt=(s,options)=>date(s).toLocaleDateString(lang,options)
 const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 let start,end,month,leaving
 function drawCalendar(){
  range.replaceChildren()
  for(const [i,s] of [start,end].entries()){
   const button=document.createElement('button')
   button.textContent=t[5+i]+' · '+(s?fmt(s,{day:'numeric',month:'short'}):'—')
   button.disabled=i===1&&!start
   button.setAttribute('aria-pressed',String(i===Number(leaving)))
   button.onclick=()=>{
    leaving=Boolean(i)
    month=date(s||start||a.min)
    month.setDate(1)
    drawCalendar()
   }
   range.append(button)
  }
  picker.querySelector('strong').textContent=fmt(iso(month),{month:'long',year:'numeric'})
  prev.disabled=iso(month).slice(0,7)<=a.min.slice(0,7)
  const weekday=new Intl.DateTimeFormat(lang,{weekday:'short'})
  days.replaceChildren()
  for(let i=0;i<7;i++){
   const name=document.createElement('span')
   name.textContent=weekday.format(new Date(2024,0,1+i))
   days.append(name)
  }
  for(let i=0;i<(month.getDay()+6)%7;i++)days.append(document.createElement('span'))
  const d=new Date(month)
  while(d.getMonth()===month.getMonth()){
   const value=iso(d),button=document.createElement('button')
   button.textContent=d.getDate()
   button.setAttribute('aria-label',fmt(value,{dateStyle:'long'}))
   button.disabled=value<a.min||(leaving&&value<=start)
   if(value===start||value===end)button.className='boundary'
   else if(start&&value>start&&value<end)button.className='inside'
   button.onclick=()=>{
    if(!leaving){
     start=value
     end=''
     leaving=true
     if(nextDay(start).slice(0,7)!==start.slice(0,7))month=date(nextDay(start))
    }
    else end=value
    drawCalendar()
    if(end)apply.focus()
    else (days.querySelector('button:enabled')||next).focus()
   }
   days.append(button)
   d.setDate(d.getDate()+1)
  }
  apply.disabled=!start||!end
 }
 prev.onclick=()=>{month.setMonth(month.getMonth()-1);drawCalendar()}
 next.onclick=()=>{month.setMonth(month.getMonth()+1);drawCalendar()}
 picker.querySelector('.dismiss').onclick=()=>picker.close()
 picker.onclick=e=>{
  const r=picker.getBoundingClientRect()
  if(e.target===picker&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))picker.close()
 }
 apply.onclick=()=>{
  a.value=start
  b.value=end
  dates()
  picker.close()
  f.scrollIntoView({block:'center',behavior:'instant'})
  guests.focus({preventScroll:true})
 }
 $('.book').onclick=e=>{
  e.preventDefault()
  $('nav').classList.remove('open')
  start=a.value>=a.min?a.value:''
  end=start&&b.value>start?b.value:''
  leaving=false
  month=date(start||a.min)
  month.setDate(1)
  drawCalendar()
  picker.showModal()
 }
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
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);$('nav').classList.remove('open')}})
f.onsubmit=e=>{if(!validAges()){e.preventDefault();return}}
{
 const areas=all('.switches button'),sections=all('.destinations'),filters=all('#activity button')
 const box=$('.atlas'),canvas=$('#atlas'),home=[37.9433427,23.7205627],size=$('.map-size')
 const list=$('.guide-list'),guide=$('#guide')
 let active=1,category='all',points=[],map,layer
 $('.switches').hidden=$('#activity').hidden=false
 function matches(card){
  return category==='all'||card.dataset.tags.split(' ').includes(category)
 }
 function update(){
  const cards=[]
  areas.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===active)))
  filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.value===category)))
  sections.forEach((section,i)=>{
   const items=[...section.querySelectorAll('article')]
   section.hidden=(active!==0&&active!==i+1)||!items.some(matches)
   section.querySelector('h3').hidden=active!==0
   section.querySelector('p').hidden=category!=='all'||active===0
   for(const card of items){
    card.hidden=!matches(card)
    if(!section.hidden&&!card.hidden&&card.dataset.point!==',')cards.push(card)
   }
  })
  list.scrollTop=0
  points=cards.map((card,i)=>{
   const btn=card.querySelector('.locate'),coords=card.dataset.point.split(',').map(Number)
   const point={card,coords,name:card.querySelector('h4').textContent,num:i+1,kind:card.dataset.tags.split(' ')[0]}
   btn.hidden=!map
   btn.dataset.num=point.num
   btn.onclick=()=>{
    if(!guide.classList.contains('expanded'))box.scrollIntoView({block:'center'})
    map.setView(coords,17,{animate:false})
    show(point)
   }
   return point
  })
  if(map)overview()
 }
 function show({card,coords,name}){
  const content=document.createElement('div')
  const title=document.createElement('strong')
  title.textContent=name
  const image=card.querySelector('img')
  if(image&&canvas.clientHeight>400){
   const photo=image.cloneNode()
   photo.loading='eager'
   photo.alt=''
   content.append(photo)
  }
  content.append(title,card.querySelector('p').cloneNode(true),card.querySelector('a').cloneNode(true))
  L.popup({offset:[0,-15],maxWidth:Math.min(240,canvas.clientWidth-70),autoPanPaddingTopLeft:[16,54]}).setLatLng(coords).setContent(content).openOn(map)
  card.classList.add('selected')
  if(list.scrollHeight>list.clientHeight)list.scrollTop+=card.getBoundingClientRect().top-list.getBoundingClientRect().top-8
 }
 function expand(open){
  guide.classList.toggle('expanded',open)
  document.body.classList.toggle('map-open',open)
  if(open){
   const selected=filters.find(btn=>btn.value===category)
   const strip=$('#activity')
   strip.scrollLeft+=selected.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-selected.offsetWidth)/2
  }
  size.textContent=open?'×':'⛶'
  size.setAttribute('aria-label',open?size.dataset.close:size.dataset.open)
  size.setAttribute('aria-pressed',String(open))
  map.invalidateSize()
  overview()
  if(!open)guide.scrollIntoView({block:'start',behavior:'instant'})
 }
 size.onclick=()=>expand(!guide.classList.contains('expanded'))
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&guide.classList.contains('expanded'))expand(false)
 })
 function fit(coords){
  map.closePopup()
  map.fitBounds(coords,{paddingTopLeft:[45,80],paddingBottomRight:[45,45],maxZoom:18,animate:false})
 }
 function overview(){
  fit([...(category==="all"&&active===1?[home]:[]),...points.map(p=>p.coords)])
  draw()
 }
 function pin(coords,label,text,kind){
  const icon=L.divIcon({className:'atlas-pin '+kind,html:text,iconSize:[32,32]})
  const marker=L.marker(coords,{icon,title:label}).addTo(layer)
  marker.getElement().setAttribute('aria-label',label)
  return marker
 }
 const anchorIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2.5"/><path d="M12 6.5V22M7 10h10M2 14c0 5 6 7 10 8 4-1 10-3 10-8M2 14l3 2M22 14l-3 2"/></svg>'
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
   if(items.length===1&&first===suite)pin(home,suite.name,anchorIcon,'suite-pin').bindPopup(suite.name)
   else if(items.length===1)pin(first.coords,first.name,String(first.num),'pin-'+first.kind).on('click',()=>show(first))
   else pin(first.coords,items.map(p=>p.name).join(', '),'×'+items.length,first===suite?'suite-pin':'group-pin')
    .on('click',()=>fit(items.map(p=>p.coords)))
  }
 }
 function init(){
  box.hidden=false
  const status=box.querySelector('p')
  if(!window.L){
   size.hidden=canvas.hidden=$('.overview').hidden=true
   status.hidden=false
   return
  }
  map=L.map(canvas,{zoomControl:false,scrollWheelZoom:false,maxZoom:19})
  map.on('popupclose',()=>list.querySelector('.selected')?.classList.remove('selected'))
  layer=L.layerGroup().addTo(map)
  L.control.zoom({zoomInTitle:canvas.dataset.plus,zoomOutTitle:canvas.dataset.minus}).addTo(map)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
   maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  }).on('tileerror',()=>status.hidden=false).on('tileload',()=>status.hidden=true).addTo(map)
  $('.overview').onclick=overview
  update()
  map.on('zoomend',draw)
 }
 areas.forEach((btn,i)=>btn.onclick=()=>{
  active=i
  if(i&&![...sections[i-1].querySelectorAll('article')].some(matches))category='all'
  update()
 })
 filters.forEach(btn=>btn.onclick=()=>{
  category=btn.value
  if(active&&![...sections[active-1].querySelectorAll('article')].some(matches))active=0
  update()
 })
 update()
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

const weather=$('.weather'),skyLink=$('.sky-link')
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
   skyLink.textContent=icons[w.index]+' '+w.temp+'°C'
   skyLink.title=weather.getAttribute('aria-label')+' · '+conditions[w.index]+' · '+w.temp+' °C'
   skyLink.setAttribute('aria-label',skyLink.title)
   skyLink.hidden=weather.hidden=false
  }catch{skyLink.hidden=weather.hidden=true}
  finally{busy=false}
 }
 refreshWeather()
 setInterval(refreshWeather,300000)
 document.addEventListener('visibilitychange',refreshWeather)
}
