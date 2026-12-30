import test from 'node:test'
import assert from 'node:assert/strict'
import {render} from './src/worker.js'
import {guestReviews} from './src/reviews.js'

test('localized Booking summary without empty review cards',()=>{
 for(const [lang,count] of [['el','4 κριτικές'],['de','4 Bewertungen'],['en','4 reviews']]){
  const html=render(lang)
  assert.ok(html.includes(count))
  assert.ok(html.includes('nea-smirni2.html#tab-reviews'))
  assert.ok(!html.includes('class="review-list"'))
 }
})
test('unabridged text, original language and platform scales',()=>{
 const text='a'.repeat(2000)+'\n<end>'
 const html=guestReviews('el',s=>s.replaceAll('<','&lt;'),[
  {source:'booking',language:'de',text,score:9},
  {source:'airbnb',language:'en',text,score:5}
 ])
 assert.equal(html.split(text.replace('<','&lt;')).length,3)
 for(const s of ['Booking.com · 9 / 10','Airbnb · 5 / 5','lang="de"','lang="en"'])assert.ok(html.includes(s))
})
