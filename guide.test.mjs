import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guide} from './src/guide.js'
for(const lang of ['el','en','de'])test('Guide pins and routes '+lang,()=>{
 const {result}=JSON.parse(readFileSync('preview-data/'+lang+'.json'))
 for(const data of [result,undefined]){
  const html=guide(lang,data)
  const points=[...html.matchAll(/data-point="([\d.]+),([\d.]+)" data-tags="([^"]+)"/g)]
  assert.equal(points.length,18)
  assert.equal(new Set(points.map(m=>m[1]+','+m[2])).size,18)
  assert.equal(html.match(/google.com\/maps\/dir/g).length,18)
  assert.equal(html.match(/class="locate"/g).length,18)
  assert.ok(!html.includes('undefined'))
  for(const [,lat,lon,tags] of points){
   assert.ok(lat>37&&lat<39&&lon>23&&lon<25)
   for(const tag of tags.split(' '))assert.ok(html.includes('value="'+tag+'"'))
  }
 }
})
