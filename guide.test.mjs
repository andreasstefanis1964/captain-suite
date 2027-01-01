import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guide} from './src/guide.js'
for(const lang of ['el','en','de'])test('Guide pins and routes '+lang,()=>{
 const {result}=JSON.parse(readFileSync('preview-data/'+lang+'.json'))
 for(const data of [result,undefined]){
  const html=guide(lang,data)
  const cards=html.split('<article data-point=').slice(1).map(s=>s.split('</article>')[0])
  assert.equal(cards.length,32)
  for(const card of cards){
   assert.match(card,/<img src="\/locations\/[^"]+\.webp" alt="[^"]+"/)
   if(card.includes('data-tags="restaurant food"'))assert.match(card,/<div class="photo-credit"><b>[^<]+<\/b>/)
  }
  for(const [file,author,license] of [
   ['national-archaeological-museum','Yair-haklai','licenses/by-sa/4.0'],
   ['megalou-alexandrou','Argybz','licenses/by-sa/4.0'],
   ['souvlaki','Andrew Davidoff','licenses/by-sa/2.0'],
   ['taco','VinaConstanze','publicdomain/zero/1.0'],
   ['carbonara','Amin','licenses/by-sa/4.0']
  ]){
   const card=cards.find(c=>c.includes('/locations/'+file+'.webp'))
   assert.ok(card.includes(author) && card.includes('https://creativecommons.org/'+license+'/'))
   assert.ok(card.includes('https://commons.wikimedia.org/wiki/File:'))
  }
  for(const [point,file,source] of [
   ['37.9688593,23.7295312','akropoli-metro','Akropoli_metro_station_entrance_Makrygianni.jpg'],
   ['37.9576705,23.7283724','neos-kosmos-metro','Neos_Kosmos_metro_platforms.jpg']
  ]){
   const station=html.split('</article>').find(c=>c.includes('data-point="'+point+'"'))
   assert.ok(station.includes('/locations/'+file+'.webp'))
   assert.ok(station.includes('https://commons.wikimedia.org/wiki/File:'+source))
   assert.ok(station.includes('© Argybz') && station.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
   assert.ok(station.includes('travelmode=transit') && station.includes('480 px'))
  }
  const metro=html.split('</article>').find(c=>c.includes('data-point="37.9754953,23.7356676"'))
  assert.ok(metro.includes('/locations/syntagma-metro.webp'))
  assert.ok(metro.includes('https://commons.wikimedia.org/wiki/File:DSC_3160_syntagma_metro_station_july_2018.jpg'))
  assert.ok(metro.includes('Rakoon') && metro.includes('https://creativecommons.org/publicdomain/zero/1.0/'))
  for(const [id,author] of Object.entries({astir:'Vouliagmeni',lake:'GeorgeBRAINiac',schinias:'Zirintsis'})){
   const card=html.split('</article>').find(c=>c.includes('/locations/'+id+'.webp'))
   assert.ok(card?.includes('© '+author))
   assert.ok(card.includes('https://commons.wikimedia.org/wiki/File:'))
   assert.ok(card.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
   assert.ok(card.includes('640 px'))
  }
  const points=[...html.matchAll(/data-point="([\d.]+),([\d.]+)" data-tags="([^"]+)"/g)]
  assert.match(html,/data-point="37\.9467197,23\.7151247" data-tags="transport"><div><img src="\/locations\/agia-fotini\.webp" alt="[^"]+"/)
  assert.match(html,/data-point="37\.942775,23\.71386" data-tags="transport"><div><img src="\/locations\/megalou-alexandrou\.webp"/)
  assert.match(html,/data-point="37\.97186,23\.73119"[^>]*><div><img src="\/locations\/plaka\.webp"/)
  assert.match(html,/data-point="37\.9761,23\.72572"[^>]*><div><img src="\/locations\/monastiraki\.webp"/)
  assert.doesNotMatch(html,/Monastiraki &amp; Plaka|Μοναστηράκι &amp; Πλάκα/)
  assert.match(html,/data-tags="food shopping walk"><div><img src="\/locations\/glyfada\.webp"/)
  assert.match(html,/data-tags="sea transport walk"><div><img src="\/locations\/glyfada-tram\.webp"/)
  assert.match(html,/src="\/locations\/monastiraki\.webp"[^>]+data-popup-src="\/locations\/monastiraki-night\.webp" data-popup-alt="[^"]+"/)
  assert.match(html,/data-point="37\.97548,23\.7348"[^>]*><div><img src="\/locations\/parliament-winter\.webp" alt="[^"]+"/)
  assert.match(html,/data-point="37\.9819,23\.74318"[^>]*><div><img src="\/locations\/athens-sunset\.webp" alt="[^"]+"[^>]*data-popup-src="\/locations\/lycabettus-sunset\.webp"/)
  assert.match(html,/data-point="37\.97155,23\.72674"[^>]*><div><img src="\/locations\/parthenon\.webp"[^>]*data-popup-src="\/locations\/acropolis\.webp"/)
  assert.match(html,/data-point="37\.9713,23\.73553"[^>]*><div><img src="\/locations\/zappeion\.webp" alt="[^"]+"/)
  assert.match(html,/destination=Aristippou%201%2C%20Kolonaki/)
  assert.match(html,/data-point="37\.94946,23\.71621"[^>]*><div><img src="\/locations\/nea-smyrni-grove\.webp"/)
  assert.match(html,/data-point="37\.96907,23\.73968"[^>]*><div><img src="\/locations\/kallimarmaro\.webp" alt="[^"]+"/)
  assert.match(html,/destination=Panathenaic%20Stadium%2C%20Vasileos%20Konstantinou/)
  assert.match(html,/id="places-1"[^]*?class="athens-views">.*saronic-gulf\.webp.*<figcaption>[^<]+.*lycabettus-hill\.webp.*<figcaption>[^<]+/)
  assert.match(html,/data-point="37\.97076,23\.72458"[^>]*><div><img src="\/locations\/herodeion\.webp" alt="[^"]+"/)
  assert.match(html,/data-point="37\.94085,23\.69248"[^>]*><div><img src="\/locations\/snfcc\.webp"/)
  assert.match(html,/data-point="37\.9763,23\.72855"[^>]*><div><img src="\/locations\/ermou\.webp"/)
  assert.match(html,/parliament-winter\.webp"[^>]+data-popup-src="\/locations\/syntagma\.webp"/)
  assert.match(html,/monastiraki-night\.webp"[^>]+><img src="\/locations\/monastiraki-square\.webp"/)
  assert.equal(points.length,32)
  assert.equal(new Set(points.map(m=>m[1]+','+m[2])).size,32)
  assert.equal(html.match(/google.com\/maps\/dir/g).length,32)
  assert.equal(html.match(/class="locate"/g).length,32)
  assert.ok(!html.includes('undefined'))
  for(const [,lat,lon,tags] of points){
   assert.ok(lat>37&&lat<39&&lon>23&&lon<25)
   for(const tag of tags.split(' '))assert.ok(html.includes('value="'+tag+'"'))
  }
 }
})
import {render} from './src/worker.js'
for(const lang of ['el','en','de'])test('Header, guide and category controls '+lang,()=>{
 for(const route of ['','longStay','family','business','brueckentage-2027']){
  const html=render(lang,route)
  const head=html.match(/<header>(.*?)<\/header>/s)[1]
  assert.equal(head.match(/hreflang=/g).length,3)
  assert.ok(head.includes('href="#weather"'))
  assert.ok(head.includes('class="book" href="#book"'))
  assert.equal(html.match(/data-tags="restaurant food"/g).length,3)
  assert.equal(html.match(/data-tags="transport"/g).length,5)
  assert.equal(html.match(/data-tags="museum culture"/g).length,3)
  assert.ok(html.includes('class="map-size"'))
 }
})

import worker from './src/worker.js'
import {postcard} from './src/postcards.js'
test('Guide uses approved local images even with stale CMS photos',async()=>{
 const {result}=JSON.parse(readFileSync('preview-data/en.json'))
 for(const place of result.places)place.photo='https://cdn.sanity.io/images/cidc8mlq/production/retired.webp'
 for(const data of [result,undefined]){
  const html=render('en','',{},data)
  assert.doesNotMatch(html,/cdn\.sanity\.io|\/img\/guide\/|\/img\/17\.webp/)
  const ids=new Set(Array.from(html.matchAll(/src="\/postcards\/(\w+)\.svg"/g),m=>m[1]))
  assert.equal(ids.size,0)
  assert.match(html,/data-point="37\.96845,23\.72852" data-tags="museum culture"><div><img src="\/locations\/acropolis-museum\.webp" alt="[^"]+"/)
  assert.ok(html.includes('src="/locations/national-gallery.webp" alt="'))
  assert.ok(html.includes('Alimos - panoramio (13)</a> © Mister No'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'))
  for(const name of ['academy','acropolis','sounio','nea-smyrni','fountain','agia-fotini','monastiraki','plaka','kavouri','glyfada','glyfada-tram','monastiraki-night','parliament-winter','lycabettus-sunset','athens-sunset','parthenon','zappeion','nea-smyrni-grove','kallimarmaro','saronic-gulf','lycabettus-hill','herodeion','snfcc','ermou','syntagma','monastiraki-square','alimos-beach','national-gallery','acropolis-museum','syntagma-metro','akropoli-metro','neos-kosmos-metro','national-archaeological-museum','megalou-alexandrou','souvlaki','taco','carbonara','astir','lake','schinias']){
   const path='/locations/'+name+'.webp'
   assert.equal(html.split(path).length,2)
   const file=readFileSync('public'+path)
   assert.equal(file.toString('ascii',8,12),'WEBP')
   assert.ok(!file.includes('EXIF')&&!file.includes('XMP '))
  }
  for(const id of ['astir','lake','schinias']){
   const svg=postcard(id)
   assert.match(svg,/^<svg .*<\/svg>$/)
   assert.doesNotMatch(svg,/undefined|NaN|<image|<script/)
  }
 }
 for(const path of ['/img/guide/astir.webp','/assets/images/retired.jpg']){
  const res=await worker.fetch(new Request('https://captain-suite.com'+path),{})
  assert.equal(res.status,410)
 }
})
