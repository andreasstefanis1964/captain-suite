import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guide} from './src/guide.js'
for(const lang of ['el','en','de'])test('Guide pins and routes '+lang,()=>{
 const {result}=JSON.parse(readFileSync('preview-data/'+lang+'.json'))
 for(const data of [result,undefined]){
  const html=guide(lang,data)
  const points=[...html.matchAll(/data-point="([\d.]+),([\d.]+)" data-tags="([^"]+)"/g)]
  assert.equal(points.length,26)
  assert.equal(new Set(points.map(m=>m[1]+','+m[2])).size,26)
  assert.equal(html.match(/google.com\/maps\/dir/g).length,26)
  assert.equal(html.match(/class="locate"/g).length,26)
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
