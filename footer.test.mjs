import test from 'node:test'
import assert from 'node:assert/strict'
import {render} from './src/worker.js'
import {campaign} from './src/offers.js'

for(const lang of ['el','en','de'])test('Linked footer credit in '+lang,()=>{
 const path=lang==='en'?'':lang+'/'
 for(const route of ['',campaign,'family','business','longStay']){
  const html=render(lang,route)
  const footer=html.match(/<footer[^>]*>(.*?)<\/footer>/s)[1]
  assert.equal(footer.match(/class="site-credit"/g)?.length,1)
  assert.ok(footer.includes('href="https://ela-tourism-technologies.com/'+path+'"'))
  assert.ok(footer.includes('>A.S. ELA TOURISM TECHNOLOGIES LTD</a>'))
 }
})
