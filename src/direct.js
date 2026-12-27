const labels={
 el:['Κλείστε απευθείας στο Captain’s Suite','Επιλέξτε ημερομηνίες για να δείτε στη Roompanda τη συνολική τιμή και τους όρους ακύρωσης.','Ιδιωτική στάθμευση · 10 € / ημέρα','Κατόπιν κράτησης, εφόσον υπάρχει διαθέσιμη θέση.','Λεπτομέρειες στάθμευσης','Θέλετε διαφορετική ώρα άφιξης;','Ρωτήστε μας στο WhatsApp','Καλησπέρα! Θα ήθελα πληροφορίες για διαμονή στο Captain’s Suite στη Νέα Σμύρνη.'],
 en:['Book directly with Captain’s Suite','Choose your dates to see the total price and cancellation terms on Roompanda.','Private parking · €10 per day','Advance reservation required, subject to availability.','Parking details','Need a different check-in time?','Ask us on WhatsApp','Hello! I’d like to ask about a stay at Captain’s Suite in Nea Smyrni.'],
 de:['Direkt bei Captain’s Suite buchen','Wählen Sie Ihre Reisedaten, um den Gesamtpreis und die Stornobedingungen bei Roompanda zu sehen.','Privatparkplatz · 10 € pro Tag','Nach Verfügbarkeit und nur mit vorheriger Reservierung.','Details zum Parkplatz','Sie möchten zu einer anderen Zeit anreisen?','Auf WhatsApp fragen','Hallo! Ich interessiere mich für einen Aufenthalt in der Captain’s Suite in Nea Smyrni.']
}
export function whatsapp(lang,placement){
 const text=labels[lang]
 return `<a data-contact="${placement}" href="https://wa.me/306976713377?text=${encodeURIComponent(text[7])}" target="_blank" rel="noopener noreferrer">${text[6]} ↗</a>`
}
export function directBooking(lang){
 const [title,terms,parking,conditions,details,question]=labels[lang]
 return `<section class="benefits" aria-labelledby="direct-heading">
 <div><h2 id="direct-heading">${title}</h2><p>${terms}</p></div>
 <div><strong>${parking}</strong><p>${conditions}</p><a href="#parking">${details}</a></div>
 <div><strong>${question}</strong>${whatsapp(lang,'booking')}</div>
 </section>`
}
