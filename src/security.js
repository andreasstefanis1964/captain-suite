import {measurementId} from './measurement.js'
// Fixed policies for the current site and the two read-only legacy legal pages.
const headers={
 'Strict-Transport-Security':'max-age=2592000',
 'X-Content-Type-Options':'nosniff',
 'X-Frame-Options':'DENY',
 'Referrer-Policy':'strict-origin-when-cross-origin',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=(), display-capture=(), accelerometer=(), gyroscope=(), magnetometer=()',
 'Cross-Origin-Opener-Policy':'same-origin-allow-popups'
}
export function secure(response,head=false,legacy=false){
 const h=new Headers(response.headers)
 for(const [name,value] of Object.entries(headers))h.set(name,value)
 const stats=!!measurementId&&!legacy
 const endpoints=stats?' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com':''
 const policy=[
  "default-src 'none'", "base-uri 'none'", "object-src 'none'", "frame-ancestors 'none'",
  "form-action https://book.roompanda.com",
  legacy?"script-src 'none'":"script-src 'self'"+(stats?' https://www.googletagmanager.com/gtag/js':''),
  "script-src-attr 'none'",
  legacy?"style-src 'self' 'unsafe-inline' https://fonts.googleapis.com":"style-src 'self'",
  legacy?"font-src 'self' https://fonts.gstatic.com":"font-src 'self'",
  "img-src 'self' https://tile.openstreetmap.org https://cdn.sanity.io/images/cidc8mlq/production/"+endpoints,
  "frame-src https://www.google.com/maps/embed",
  "connect-src 'self'"+endpoints, "upgrade-insecure-requests"
 ]
 h.set('Content-Security-Policy',policy.join('; '))
 if(h.get('content-type')?.includes('text/html'))h.set('Cache-Control','no-cache, no-transform')
 return new Response(head?null:response.body,{status:response.status,statusText:response.statusText,headers:h})
}

export async function protect(req,env,serve){
 const url=new URL(req.url)
 const head=req.method==='HEAD'
 if(url.protocol==='http:'&&url.hostname==='captain-suite.com'){
  url.protocol='https:'
  return secure(Response.redirect(url.href,308),head)
 }
 if(!head&&req.method!=='GET')return secure(new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}}))
 const ip=req.headers.get('CF-Connecting-IP')
 // Only dynamic requests. Static files are served by Workers Assets.
 if(ip&&env.PAGE_LIMIT&&!url.pathname.startsWith('/assets/')){
  try{
   const result=await env.PAGE_LIMIT.limit({key:'captain-suite:'+ip})
   if(!result.success)return secure(new Response('Too many requests. Please retry in 10 seconds.',{status:429,headers:{'Retry-After':'10','Cache-Control':'no-store'}}),head)
  }catch{console.warn('Rate limiter unavailable')}
 }
 return secure(await serve(req,env),head,['/privacy-policy.html','/page2.html'].includes(url.pathname))
}

// Keep the original legal copy available without the old booking link, scripts or form.
export async function legacyPage(path,contactCSS,contactLink,credit){
 const response=await fetch('https://captain-suite.com'+path,{redirect:'manual'})
 if(response.status!==200)return new Response('Page unavailable',{status:503})
 return new HTMLRewriter()
  .on('head',{element(e){e.append(contactCSS+`<style>
    section.footer2{background:#0b2949!important}
    section.footer2 .copyright,section.footer2 a,section.footer2 a.text-primary,section.footer2 a.text-black{color:white!important}
    .footer2 .site-credit{text-align:center;padding:18px 16px 76px;color:white;font:14px/1.7 sans-serif}
    .footer2 .site-credit a{color:white;text-decoration:underline;text-underline-offset:4px}
  </style>`,{html:true})}})
  .on('section.footer2',{element(e){e.append(credit,{html:true})}})
  .on('body',{element(e){e.append(contactLink,{html:true})}})
  .on('script,base,object,embed',{element(e){e.remove()}})
  .on('form',{element(e){e.replace('<a href="/en/#contact">Contact Captain’s Suite</a>',{html:true})}})
  .on('a[href]',{element(e){
   const h=e.getAttribute('href')
   if(h.startsWith('https://ibe.channex.io/'))e.setAttribute('href','/en/#book')
   if(h==='terms.html')e.setAttribute('href','/page2.html')
   if(h==='policy.html')e.setAttribute('href','/privacy-policy.html')
  }}).transform(response)
}
