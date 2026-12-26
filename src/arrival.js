const copy={
 el:['Πώς θα έρθετε','Από το αεροδρόμιο','Πάρτε τη γραμμή 3 του μετρό προς Δημοτικό Θέατρο. Κατεβείτε στο Σύνταγμα και ακολουθήστε τις πινακίδες προς το τραμ.','Από το Σύνταγμα','Πάρτε το τραμ Τ6 προς Πικροδάφνη. Κατεβείτε στη στάση «Μεγάλου Αλεξάνδρου», μία στάση μετά την Αγία Φωτεινή. Από εκεί συνεχίστε με τα πόδια μέχρι τη Δαρδανελλίων 62.','Με τα πόδια από τη στάση','Με ταξί ή αυτοκίνητο','Δώστε στον οδηγό ή πληκτρολογήστε στο GPS τη διεύθυνση Δαρδανελλίων 62, Νέα Σμύρνη.','Οδηγίες στους Χάρτες Google','Χάρτης της Captain’s Suite'],
 en:['Getting here','From Athens Airport','Take Metro Line 3 towards Dimotiko Theatro. Get off at Syntagma and follow the signs to the tram.','From Syntagma Square','Take tram T6 towards Pikrodafni. Get off at Megalou Alexandrou, one stop after Agia Fotini. From there, walk to 62 Dardanellion Street.','Walk from the tram stop','By taxi or car','Tell your driver or enter this address in your navigation app — 62 Dardanellion, Nea Smyrni.','Directions in Google Maps','Map of Captain’s Suite'],
 de:['So finden Sie uns','Vom Flughafen Athen','Nehmen Sie die Metrolinie 3 Richtung Dimotiko Theatro. Steigen Sie am Syntagma-Platz aus und folgen Sie den Schildern zur Straßenbahn.','Vom Syntagma-Platz','Nehmen Sie die Straßenbahn T6 Richtung Pikrodafni. Steigen Sie an der Haltestelle Megalou Alexandrou aus, eine Station nach Agia Fotini. Gehen Sie von dort zu Fuß zur Dardanellion 62.','Fußweg ab der Haltestelle','Mit dem Taxi oder Auto','Nennen Sie dem Fahrer die Adresse Dardanellion 62, Nea Smyrni, oder geben Sie sie ins Navi ein.','Route in Google Maps','Karte der Captain’s Suite']
}
export function arrival(lang,address,parking){
 const c=copy[lang]
 const map='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3146.447234009025!2d23.717996577231414!3d37.94334210242999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1bdb23ad3503b%3A0xa91b9c288e664b76!2sDardanellion%2062%2C%20Nea%20Smirni%20171%2024%2C%20Greece!5e0!3m2!1sen!2sde!4v1710007880879!5m2!1sen!2sde'.replaceAll('!1sen!2sde','!1s'+lang+'!2sgr')
 const link='https://www.google.com/maps/dir/?api=1&amp;destination=37.9433427,23.7205627'
 return `<section class="arrival" id="location"><div><h2>${c[0]}</h2><strong>${address}</strong>
 <h3>${c[1]}</h3><p>${c[2]}</p><h3>${c[3]}</h3><p>${c[4]}</p>
 <a class="walk" target="_blank" rel="noopener noreferrer" href="${link}&amp;origin=37.942775,23.713860&amp;travelmode=walking">${c[5]} <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
 <h3>${c[6]}</h3><p>${c[7]} ${parking}</p></div>
 <div class="map"><iframe title="${c[9]}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${map}" allowfullscreen></iframe>
 <a class="cta" target="_blank" rel="noopener noreferrer" href="${link}">${c[8]} <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></a></div></section>`
}
