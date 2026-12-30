const labels={
 el:['Κριτικές επισκεπτών','4 κριτικές','Δεκέμβριος 2026'],
 en:['Guest reviews','4 reviews','December 2026'],
 de:['Gästebewertungen','4 Bewertungen','Dezember 2026']
}
const booking='https://www.booking.com/hotel/gr/captains-luxury-suite-nea-smirni2.html#tab-reviews'
const platforms={booking:['Booking.com',10],airbnb:['Airbnb',5]}
// Only public guest text, verbatim in its original language. No booking identifiers.
const reviews=[
 {
  source:'booking',language:'en',guest:'Lars',date:'2026-09-28',score:10,
  title:'Exceptional',
  text:'I stayed for a second time now and again the appartement fullfilled my expectations to the fullest. I also enjoyed the surrounding area, close enough to downtown Athen, but more quite and with a lot to discover, in particular also when it comes to local cuisine and culture.'
 },
 {
  source:'booking',language:'en',guest:'Lars',date:'2025-08-28',score:10,title:'Exceptional',scoreOnly:true
 },
 {
  source:'booking',language:'en',guest:'Debra',date:'2025-08-17',score:9,
  title:'A lovely clean apartment with plenty of space and everything you might need for your stay',
  text:'Very spacious, clean and extremely well equipped apartment. Really helpful to have 2 bathrooms.\nVery close to a supermarket and a bakery ( too tempting!)\nThe host was easily accessible and very friendly and helpful.',
  negative:'Nothing'
 },
 {
  source:'booking',language:'en',guest:'Andreas',date:'2025-08-12',score:10,
  title:'A modern clean apartment in an excellent location. Andreas was kind, responsive and helpful.',
  text:'The apartment was very clean and modern. It had everything you would need for a short or even long stay. It is spacious and has a large kitchen. I felt at home immediately. Andreas was there to answer any questions. I would highly recommend.'
 }
]

export function guestReviews(lang,escape,entries=reviews){
 const [title,count,date]=labels[lang]
 const cards=entries.map(({source,language,text,score,guest,date,title,negative,scoreOnly})=>{
  if(!Object.hasOwn(platforms,source)||(!scoreOnly&&!text?.trim()))return ''
  const [name,max]=platforms[source]
  const rating=Number.isFinite(score)&&score>0&&score<=max?' · '+score.toLocaleString(lang)+' / '+max:''
  const byline=guest?`<b>${escape(guest)}</b> · <time datetime="${escape(date)}">${new Date(date).toLocaleDateString(lang,{dateStyle:'long',timeZone:'UTC'})}</time>`:''
  const heading=title?'<strong>'+escape(title)+'</strong>':''
  const note=negative?'<div class="review-negative"><span lang="'+lang+'">'+({el:'Τι δεν άρεσε',de:'Nicht gefallen',en:'Disliked'})[lang]+'</span> '+escape(negative)+'</div>':''
  const comment=scoreOnly?'<div lang="'+lang+'">'+({el:'Χωρίς γραπτό σχόλιο',en:'No written comment',de:'Ohne schriftlichen Kommentar'})[lang]+'</div>':escape(text)
  return `<figure><figcaption><div>${byline}</div>${name}${rating}</figcaption><blockquote lang="${escape(language||'')}" dir="auto">${heading}${comment}${note}</blockquote></figure>`
 }).join('')
 return `<section id="reviews" aria-labelledby="reviews-title">
 <div class="review-summary"><h2 id="reviews-title">${title}</h2>
 <a href="${booking}" target="_blank" rel="noopener noreferrer"><strong>${(9.8).toLocaleString(lang)} / 10</strong><span>Booking.com ↗<br><small>${count} · ${date}</small></span></a></div>
 ${cards?'<div class="review-list">'+cards+'</div>':''}</section>`
}
