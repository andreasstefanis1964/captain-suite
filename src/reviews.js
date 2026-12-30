const labels={
 el:['Κριτικές επισκεπτών','4 κριτικές','Δεκέμβριος 2026'],
 en:['Guest reviews','4 reviews','December 2026'],
 de:['Gästebewertungen','4 Bewertungen','Dezember 2026']
}
const booking='https://www.booking.com/hotel/gr/captains-luxury-suite-nea-smirni2.html#tab-reviews'
const platforms={booking:['Booking.com',10],airbnb:['Airbnb',5]}
// Only public guest text, verbatim in its original language. No booking identifiers.
const reviews=[]

export function guestReviews(lang,escape,entries=reviews){
 const [title,count,date]=labels[lang]
 const cards=entries.map(({source,language,text,score})=>{
  if(!Object.hasOwn(platforms,source)||!text?.trim())return ''
  const [name,max]=platforms[source]
  const rating=Number.isFinite(score)&&score>0&&score<=max?' · '+score.toLocaleString(lang)+' / '+max:''
  return `<figure><figcaption>${name}${rating}</figcaption><blockquote lang="${escape(language||'')}" dir="auto">${escape(text)}</blockquote></figure>`
 }).join('')
 return `<section id="reviews" aria-labelledby="reviews-title">
 <div class="review-summary"><h2 id="reviews-title">${title}</h2>
 <a href="${booking}" target="_blank" rel="noopener noreferrer"><strong>${(9.8).toLocaleString(lang)} / 10</strong><span>Booking.com ↗<br><small>${count} · ${date}</small></span></a></div>
 ${cards?'<div class="review-list">'+cards+'</div>':''}</section>`
}
