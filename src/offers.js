import {stories} from './offer-copy.js'
export const campaign='brueckentage-2027'
const offers=[
 ['getaway','03-01','03-15',3,10,'Απόδραση στην Αθήνα','Athens Getaway','Kurzurlaub in Athen'],
 ['week','03-01','03-15',7,15,'Μια εβδομάδα στην Αθήνα','Weekly Escape','Eine Woche in Athen'],
 ['easter','03-26','03-29',3,10,'Πάσχα στην Αθήνα','Easter in Athens','Ostern in Athen'],
 ['long','05-06','05-17',11,15,'Έντεκα νύχτες στην Αθήνα','Ascension to Pentecost','Von Himmelfahrt bis Pfingsten'],
 ['ascension','05-06','05-09',3,10,'Ανοιξιάτικο τετραήμερο','Ascension weekend','Christi Himmelfahrt in Athen'],
 ['pentecost','05-14','05-17',3,10,'Αθήνα στα μέσα Μαΐου','Pentecost weekend','Pfingstwochenende in Athen'],
 ['corpus','05-27','05-30',3,10,'Τετραήμερο στα τέλη Μαΐου','Corpus Christi weekend','Fronleichnam in Athen']
]
const labels={
 el:['Προσφορές 2027','Διαλέξτε ημερομηνίες','νύχτες','Επιλογή ημερομηνιών','Η έκπτωση εφαρμόζεται αυτόματα στη διαμονή, ανάλογα με τη διαθεσιμότητα. Εξαιρούνται ο καθαρισμός και το περιβαλλοντικό τέλος.','Άνοιξη στην Αθήνα','Ανακαλύψτε τη Νέα Σμύρνη και την Αθηναϊκή Ριβιέρα με αφετηρία το δικό σας διαμέρισμα.','Επιλέξτε ελεύθερα ημερομηνίες στη φόρμα για να δείτε τις διαθέσιμες τιμές.'],
 en:['2027 offers','Choose your dates','nights','Select dates','Discounts apply automatically to accommodation, subject to availability. Cleaning and environmental fees are excluded.','Spring in Athens','Explore Nea Smyrni and the Athenian Riviera from your own two-bedroom apartment.','Check the booking form for current rates on your preferred dates.'],
 de:['Angebote 2027','Reisezeit auswählen','Nächte','Daten wählen','Der Rabatt gilt automatisch für die Übernachtungen, je nach Verfügbarkeit. Reinigung und Umweltabgabe sind ausgenommen.','Brückentage 2027 in Athen','Frühstück auf dem Balkon, ein Spaziergang durch die Altstadt und am Nachmittag ans Meer. Planen Sie Ihre Auszeit in Nea Smyrni.','Prüfen Sie im Buchungsformular die aktuellen Preise für Ihre Wunschdaten.']
}
const day=86400000
export function offersFor(lang,holiday=false,now=new Date()){
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Athens'}).format(now)
 const [label,heading,nights,choose,note,title,intro,empty]=labels[lang]
 const fmt=new Intl.DateTimeFormat(lang,{month:'short',day:'numeric',timeZone:'UTC'})
 const rows=[]
 let maxDiscount=0
 for(const [index,item] of offers.entries()){
  if(holiday&&index<2)continue
  const [key,from,to,min,pct]=item
  const {photo,[lang]:[alt,copy]}=stories[key]
  const start='2027-'+from,end='2027-'+to
  const checkin=today>start?today:start
  const checkout=new Date(Date.parse(checkin)+min*day).toISOString().slice(0,10)
  if(checkout>end)continue
  maxDiscount=Math.max(maxDiscount,pct)
  const flexible=checkout<end
  const name=item[{el:5,en:6,de:7}[lang]]
  const range=fmt.formatRange(new Date(checkin),new Date(end))
  const card=`<li><div class="offer-photo"><img loading="lazy" decoding="async" src="/img/${photo}.webp" alt="${alt}"><b>−${pct}%</b></div>
  <div class="offer-body"><span>${range} · ${min}${flexible?'+':''} ${nights}</span><h3>${name}</h3><p>${copy}</p>
  <a href="#book" data-in="${checkin}" data-out="${checkout}" aria-label="${choose} · ${name}">${choose} ↗</a></div></li>`
  if(key==='long')rows.unshift(card)
  else rows.push(card)
 }
 const linked=lang==='de'&&!holiday&&today<='2027-05-27'
 const html=rows.length?`<section class="offers" id="offers"><small>${label}</small><h2>${heading}</h2><p>${note}</p><ul>${rows.join('')}</ul>${linked?'<a class="bridge" href="/de/'+campaign+'/">Brückentage in Athen planen →</a>':''}</section>`:''
 const saving={el:`Έως ${maxDiscount}% έκπτωση`,en:`Up to ${maxDiscount}% off`,de:`Bis zu ${maxDiscount}% Rabatt`}[lang]
 const banner=html?`<a class="offer-banner" href="#offers">
 <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4a1 1 0 0 1 1-1h8l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1.5"/></svg>
 <strong>${label}</strong><span>${saving}</span>
 <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 4v16m-7-7 7 7 7-7"/></svg></a>`:''
 return {html,label,title,intro:html?intro:empty,banner}
}
