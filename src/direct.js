const labels={
 el:['Κλείστε απευθείας στο Captain’s Suite','Επιλέξτε ημερομηνίες για να δείτε στη Roompanda τη συνολική τιμή και τους όρους ακύρωσης.','Ιδιωτική στάθμευση · 10 € / ημέρα','Κατόπιν κράτησης, εφόσον υπάρχει διαθέσιμη θέση.','Λεπτομέρειες στάθμευσης','Θέλετε διαφορετική ώρα άφιξης;','Ρωτήστε μας στο WhatsApp','Καλησπέρα! Θα ήθελα πληροφορίες για διαμονή στο Captain’s Suite στη Νέα Σμύρνη.'],
 en:['Book directly with Captain’s Suite','Choose your dates to see the total price and cancellation terms on Roompanda.','Private parking · €10 per day','Advance reservation required, subject to availability.','Parking details','Need a different check-in time?','Ask us on WhatsApp','Hello! I’d like to ask about a stay at Captain’s Suite in Nea Smyrni.'],
 de:['Direkt bei Captain’s Suite buchen','Wählen Sie Ihre Reisedaten, um den Gesamtpreis und die Stornobedingungen bei Roompanda zu sehen.','Privatparkplatz · 10 € pro Tag','Nach Verfügbarkeit und nur mit vorheriger Reservierung.','Details zum Parkplatz','Sie möchten zu einer anderen Zeit anreisen?','Auf WhatsApp fragen','Hallo! Ich interessiere mich für einen Aufenthalt in der Captain’s Suite in Nea Smyrni.']
}
export function whatsapp(lang,placement){
 const text=labels[lang]
 const url='https://wa.me/491739541407?text='+encodeURIComponent(text[7])
 const floating=placement==='floating'
 const icon=`<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32">
 <path d="M5 22.4a12.6 12.6 0 1 1 4.7 4.6L3 29Z" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
 <path fill="currentColor" stroke="none" d="M11 9c-.8 0-2.4 1.8-2.4 3.8 0 3.9 6.4 10.4 11 10.4 2.1 0 3.8-1.6 3.8-3.6 0-.5-3.5-2.2-4-2.2-.6 0-1.6 2.1-2.2 2-1.6-.5-4-2.6-4.9-4.4-.2-.5 1.5-1.6 1.5-2.4 0-.4-1.2-3.6-1.7-3.6Z"/>
 </svg><span>WhatsApp</span>`
 return `<a data-contact="${placement}" href="${url}" target="_blank" rel="noopener noreferrer"${floating?` class="cs-whatsapp" aria-label="${text[6]}" title="${text[6]}"`:''}>${floating?icon:text[6]+' ↗'}</a>`
}
export function directBooking(lang){
 const [title,terms,parking,conditions,details,question]=labels[lang]
 return `<section class="benefits" aria-labelledby="direct-heading">
 <div><h2 id="direct-heading">${title}</h2><p>${terms}</p></div>
 <div><strong>${parking}</strong><p>${conditions}</p><a href="#parking">${details}</a></div>
 <div><strong>${question}</strong>${whatsapp(lang,'booking')}</div>
 </section>`
}
