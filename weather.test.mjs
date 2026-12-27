import test from 'node:test'
import assert from 'node:assert/strict'
import {current,weatherBox} from './src/weather.js'
const time='2027-01-03T22:00:00Z'
const data={meta:{updated_at:time},timeseries:[{time,data:{instant:{details:{air_temperature:9.9,wind_speed:8.4,relative_humidity:79.6}},next_1_hours:{summary:{symbol_code:'partlycloudy_night'}}}}]}
test('Current hour, night symbol and metric units',()=>{
 const now=Date.parse(time)
 assert.deepEqual(current(data,now+3599999),{updated:now,hour:now,index:2,night:true,temp:10,wind:30,humidity:80})
 assert.throws(()=>current(data,now+3600000))
 assert.throws(()=>current({...data,meta:{updated_at:'2026-12-31T23:00:00Z'}},now))
})
test('Weather translations and attribution',()=>{
 for(const lang of ['el','en','de']){
  const html=weatherBox(lang)
  assert.ok(html.includes('MET Norway'))
  assert.equal(html.match(/data-conditions="([^"]+)"/)[1].split('|').length,9)
 }
})
