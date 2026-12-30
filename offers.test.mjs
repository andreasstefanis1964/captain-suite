import test from 'node:test'
import assert from 'node:assert/strict'
import {offersFor,campaign} from './src/offers.js'
import {render} from './src/worker.js'
const count=html=>html.match(/data-in=/g)?.length||0
for(const lang of ['el','de','en'])test(lang,()=>{
 const now=new Date('2027-01-15')
 assert.equal(count(offersFor(lang,false,now).html),7)
 assert.equal(count(offersFor(lang,true,now).html),5)
 for(const route of ['',campaign,'family','business','longStay']){
 const html=render(lang,route)
 assert.ok(!html.includes('undefined'))
 assert.ok(html.includes('https://book.roompanda.com/captain-suite/rooms'))
 }
})
test('Athens midnight and last feasible arrival',()=>{
 const on=iso=>offersFor('de',false,new Date(iso)).html
 assert.match(on('2027-03-08'),/data-in="2027-03-08" data-out="2027-03-15"/)
 assert.equal(count(on('2027-03-09')),6)
 assert.equal(count(on('2027-03-13')),5)
 assert.equal(count(on('2027-05-06T20:59Z')),4)
 assert.equal(count(on('2027-05-06T21:00Z')),2)
 assert.equal(on('2027-05-28'),'')
})
import {existsSync} from 'node:fs'
test('Each offer has localized copy, an existing photo and matching dates',()=>{
 const translations=new Set()
 for(const lang of ['el','de','en']){
  const html=offersFor(lang,false,new Date('2027-01-15')).html
  const photos=new Set()
  for(const [,card] of html.matchAll(/<li>(.*?)<\/li>/gs)){
   const [,src,alt]=card.match(/src="([^"]+)" alt="([^"]+)"/)
   assert.ok(alt&&existsSync(new URL('./public'+src,import.meta.url)))
   photos.add(src)
   const [,text]=card.match(/<p>(.*?)<\/p>/)
   assert.ok(text.length>90)
   translations.add(text)
   const [,start,end]=card.match(/data-in="([^"]+)" data-out="([^"]+)"/)
   assert.ok(card.includes('· '+(Date.parse(end)-Date.parse(start))/86400000))
  }
  assert.equal(photos.size,7)
 }
 assert.equal(translations.size,21)
})
test('One floating WhatsApp contact per page, with localized text and separate voice number',()=>{
 for(const lang of ['el','de','en']){
  for(const route of ['',campaign,'family','business','longStay']){
   const html=render(lang,route)
   assert.equal(html.match(/class="cs-whatsapp"/g)?.length,1)
   assert.ok(html.includes('/whatsapp.css'))
   assert.equal(html.match(/https:\/\/wa.me\/491739541407\?text=/g)?.length,3)
   assert.ok(html.includes('tel:+306976713377'))
  }
 }
})
test('Offer banner follows the highest remaining discount and expires with the cards',()=>{
 for(const lang of ['el','en','de']){
  for(const holiday of [true,false]){
   const banner=iso=>offersFor(lang,holiday,new Date(iso)).banner
   assert.match(banner('2027-01-01'),/href="#offers"/)
   assert.match(banner('2027-05-06T20:59Z'),/15%/)
   assert.match(banner('2027-05-06T21:00Z'),/10%/)
   assert.equal(banner('2027-05-28'),'')
  }
 }
})
