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
const choices=all('.switches button'),sections=all('.destinations')
$('.switches').hidden=false
function chooseGuide(i){
 sections.forEach((s,j)=>{s.hidden=i!==j;choices[j].setAttribute('aria-pressed',String(i===j))})
}
choices.forEach((x,i)=>x.onclick=()=>chooseGuide(i))
sections.forEach(s=>{
 s.querySelector('h3').hidden=true
 const expand=s.querySelector('.expand')
 if(!expand)return
 expand.hidden=false
 function change(open){
  s.querySelectorAll('article:nth-child(n+4)').forEach(x=>x.hidden=!open)
  expand.textContent=open?expand.dataset.less:expand.dataset.more
  expand.setAttribute('aria-expanded',String(open))
 }
 change(false)
 expand.onclick=()=>{
  const open=expand.getAttribute('aria-expanded')==='false'
  change(open)
  if(!open)$('.switches').scrollIntoView({block:'start'})
  else s.querySelector('article:nth-child(4)').scrollIntoView({block:'nearest'})
 }
})
chooseGuide(0)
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
