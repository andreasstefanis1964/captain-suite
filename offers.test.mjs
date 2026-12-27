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
