import {pins,mapText,extras,categories,mapActions} from './map-data.js'
const labels={
el:['Οδηγός','Από τη γειτονιά στη θάλασσα','Νέα Σμύρνη','Αθήνα','Αττική & παραλίες','με τα πόδια','οδικώς','Διαδρομή','Περισσότεροι προορισμοί','Λιγότεροι προορισμοί','Οι αποστάσεις από τη σουίτα είναι ενδεικτικές. Στους πεζόδρομους και τους αρχαιολογικούς χώρους η οδική διαδρομή τελειώνει κοντά στον προορισμό.','χλμ.','Η Νέα Σμύρνη πήρε το όνομά της από τους πρόσφυγες της Σμύρνης που εγκαταστάθηκαν εδώ τη δεκαετία του 1920. Σήμερα η ζωή της γειτονιάς απλώνεται γύρω από την πλατεία, από τους πρωινούς πάγκους της λαϊκής μέχρι τα βραδινά τραπέζια στα καφέ.','Ακολουθήστε τη Διονυσίου Αρεοπαγίτου από το Μουσείο Ακρόπολης έως το Ηρώδειο. Για μια δεύτερη βόλτα, ξεκινήστε από το Σύνταγμα και κατηφορίστε την Ερμού ως το Μοναστηράκι.','Για μια σύντομη βουτιά επιλέξτε τον Άλιμο. Για ολοήμερη εκδρομή, ακολουθήστε την παραλιακή προς τη Βουλιαγμένη και συνεχίστε στο Σούνιο. Ο Σχινιάς βρίσκεται στη βορειοανατολική Αττική, σε διαφορετική διαδρομή.'],
en:['Explore','From the neighbourhood to the sea','Nea Smyrni','Athens','Attica & beaches','on foot','by car','Directions','More places','Show fewer','Distances from the suite are approximate. For pedestrian areas and archaeological sites, driving distances are to a nearby access point.','km','Nea Smyrni takes its name from the refugees from Smyrna who settled here in the 1920s. Life still revolves around the square, from morning visits to the weekly market to late evenings at pavement cafés.','Follow Dionysiou Areopagitou from the Acropolis Museum to the Odeon of Herodes Atticus. For a second walk, start at Syntagma and head down Ermou Street to Monastiraki.','For a quick swim, head to Alimos. For a full day out, follow the coastal road to Vouliagmeni and continue to Cape Sounion. Schinias lies on a separate route in northeastern Attica.'],
de:['Entdecken','Vom Viertel ans Meer','Nea Smyrni','Athen','Attika & Strände','zu Fuß','mit dem Auto','Route','Weitere Ziele','Weniger anzeigen','Die Entfernungen ab der Suite sind Richtwerte. Bei Fußgängerzonen und Ausgrabungsstätten endet die Autofahrt an einem Zugang in der Nähe.','km','Nea Smyrni verdankt seinen Namen den Flüchtlingen aus Smyrna, die sich hier in den 1920er-Jahren niederließen. Rund um den Platz spielt sich das Leben ab, vom morgendlichen Besuch auf dem Wochenmarkt bis zum Abend im Straßencafé.','Folgen Sie der Dionysiou Areopagitou vom Akropolismuseum bis zum Odeon des Herodes Atticus. Für einen zweiten Spaziergang geht es vom Syntagma-Platz über die Ermou-Straße nach Monastiraki.','Für ein kurzes Bad bietet sich Alimos an. Für einen Tagesausflug fahren Sie die Küste entlang über Vouliagmeni bis zum Kap Sounion. Schinias liegt auf einer anderen Route im Nordosten Attikas.']}
export const hostPhotos={
 nam:['national-archaeological-museum','Η πρόσοψη του Εθνικού Αρχαιολογικού Μουσείου της Αθήνας','Façade of the National Archaeological Museum in Athens','Fassade des Archäologischen Nationalmuseums in Athen'],
 '4183':['megalou-alexandrou','Η στάση του τραμ Μεγάλου Αλεξάνδρου','Megalou Alexandrou tram stop','Tramhaltestelle Megalou Alexandrou'],
 lefteris:['souvlaki','Σουβλάκια με πατάτες','Souvlaki skewers with fries','Souvlaki mit Pommes frites'],
 amigos:['taco','Τάκο με λαχανικά και σάλσα','Taco with vegetables and salsa','Taco mit Gemüse und Salsa'],
 pasteria:['carbonara','Σπαγγέτι καρμπονάρα','Spaghetti carbonara','Spaghetti Carbonara'],
 acrometro:['akropoli-metro','Η είσοδος του σταθμού Ακρόπολη στην οδό Μακρυγιάννη','Entrance to Acropoli metro station on Makrygianni Street','Eingang zur Metrostation Akropoli an der Makrygianni-Straße'],
 kosmos:['neos-kosmos-metro','Οι αποβάθρες του σταθμού Νέος Κόσμος','Platforms at Neos Kosmos metro station','Bahnsteige der Metrostation Neos Kosmos'],
 syntagma:['syntagma-metro','Πύλες εισιτηρίων και κυλιόμενες σκάλες στον σταθμό Συντάγματος του μετρό της Αθήνας','Ticket gates and escalators at Syntagma station on the Athens Metro','Ticketschranken und Rolltreppen in der Athener Metrostation Syntagma'],
 astir:['astir','Ομπρέλες και ξαπλώστρες στον Αστέρα Βουλιαγμένης το ηλιοβασίλεμα','Parasols and sun loungers at Astir Beach at sunset','Sonnenschirme und Liegen am Astir Beach bei Sonnenuntergang'],
 lake:['lake','Τα γαλαζοπράσινα νερά και οι βράχοι της Λίμνης Βουλιαγμένης','Turquoise water and cliffs at Lake Vouliagmeni','Türkisfarbenes Wasser und Felswände am Vouliagmeni-See'],
 schinias:['schinias','Η αμμουδιά του Σχινιά με τα πεύκα δίπλα στη θάλασσα','Pine trees along the sandy beach at Schinias','Pinien am Sandstrand von Schinias'],
 '6503':['acropolis-museum','Η γυάλινη πρόσοψη και η είσοδος του Μουσείου Ακρόπολης','The glass façade and entrance of the Acropolis Museum','Glasfassade und Eingang des Akropolismuseums'],
 '79':['national-gallery','Η φωτισμένη είσοδος της Εθνικής Πινακοθήκης το σούρουπο','The illuminated entrance to the National Gallery at dusk','Der beleuchtete Eingang der Nationalgalerie in der Abenddämmerung'],
 alimos:['alimos-beach','Ομπρέλες και ναυαγοσωστικός πύργος στην Ακτή του Ήλιου','Parasols and a lifeguard tower at Akti tou Iliou','Sonnenschirme und Rettungsturm am Strand Akti tou Iliou'],
 '80':['snfcc','Το φωτισμένο Κέντρο Πολιτισμού Ίδρυμα Σταύρος Νιάρχος δίπλα στο κανάλι το σούρουπο','The illuminated Stavros Niarchos Foundation Cultural Center beside the canal at dusk','Das beleuchtete Stavros Niarchos Kulturzentrum am Kanal in der Abenddämmerung'],
 '688':['ermou','Πεζοί και καταστήματα στην οδό Ερμού','Shoppers and storefronts along Ermou Street','Passanten und Geschäfte in der Ermou-Straße'],
 '463-map':['syntagma','Η Βουλή των Ελλήνων και ο Εθνικός Κήπος από ψηλά','The Hellenic Parliament and National Garden seen from above','Das griechische Parlament und der Nationalgarten von oben'],
 '677-extra':['monastiraki-square','Η πλατεία Μοναστηρακίου με την Ακρόπολη στο βάθος','Monastiraki Square with the Acropolis in the background','Der Monastiraki-Platz mit der Akropolis im Hintergrund'],
 '72':['herodeion','Οι πέτρινες καμάρες του Ωδείου Ηρώδου Αττικού με τον Παρθενώνα στο βάθος','The stone arches of the Odeon of Herodes Atticus with the Parthenon in the background','Die Steinbögen des Odeons des Herodes Atticus mit dem Parthenon im Hintergrund'],
 gulfView:['saronic-gulf','Ο Παρθενώνας με φόντο τον Σαρωνικό','The Parthenon and the Saronic Gulf','Der Parthenon vor dem Saronischen Golf'],
 hillView:['lycabettus-hill','Ο Λυκαβηττός στο απογευματινό φως','Lycabettus Hill in the afternoon light','Der Lykabettus im Nachmittagslicht'],
 kallimarmaro:['kallimarmaro','Ο στίβος και οι μαρμάρινες κερκίδες του Καλλιμάρμαρου κάτω από συννεφιασμένο ουρανό','The track and marble stands of the Panathenaic Stadium under a cloudy sky','Die Laufbahn und die Marmortribünen des Panathenäischen Stadions unter bewölktem Himmel'],
 '4185':['nea-smyrni-grove','Δέντρα, παγκάκια και παιδική χαρά στο Άλσος Νέας Σμύρνης','Trees, benches and a playground in Nea Smyrni Grove','Bäume, Bänke und ein Spielplatz im Park von Nea Smyrni'],
 zappeion:['zappeion','Η πρόσοψη του Ζαππείου Μεγάρου ανάμεσα στα κυπαρίσσια','The façade of Zappeion Hall framed by cypress trees','Die Fassade des Zappeions zwischen Zypressen'],
 '84':['parthenon','Οι κίονες του Παρθενώνα πάνω από τα τείχη της Ακρόπολης στο απογευματινό φως','The columns of the Parthenon above the Acropolis walls in the afternoon light','Die Säulen des Parthenons über den Mauern der Akropolis im Nachmittagslicht'],
 lycabettus:['athens-sunset','Ηλιοβασίλεμα στην Αθήνα με τη φωτισμένη Ακρόπολη και πλοία στον Σαρωνικό','Sunset over Athens with the illuminated Acropolis and ships in the Saronic Gulf','Sonnenuntergang über Athen mit der beleuchteten Akropolis und Schiffen im Saronischen Golf'],
 'lycabettus-map':['lycabettus-sunset','Η Ακρόπολη και ο Σαρωνικός στο ηλιοβασίλεμα από τον Λυκαβηττό','The Acropolis and the Saronic Gulf at sunset from Lycabettus Hill','Blick vom Lykabettus auf die Akropolis und den Saronischen Golf bei Sonnenuntergang'],
 '463':['parliament-winter','Αθήνα τον χειμώνα – Η Βουλή των Ελλήνων με χιόνι στο Σύνταγμα','Athens in winter – Snow in front of the Hellenic Parliament at Syntagma Square','Athen im Winter – Schnee vor dem griechischen Parlament am Syntagma-Platz'],
 glyfada:['glyfada','Βιτρίνες και πεζοί στην αγορά της Γλυφάδας','Shoppers and shop windows in central Glyfada','Passanten und Schaufenster im Zentrum von Glyfada'],
 glyfadaTram:['glyfada-tram','Το πορτοκαλί τραμ Τ7 περνά από το κέντρο της Γλυφάδας','The orange T7 tram passing through central Glyfada','Die orangefarbene T7 im Zentrum von Glyfada'],
 '677-map':['monastiraki-night','Φωτισμένα μαγαζιά στην αγορά του Μοναστηρακίου το βράδυ','Shops lit up at night in Monastiraki market','Beleuchtete Geschäfte am Abend auf dem Markt in Monastiraki'],
 kavouri:['kavouri','Τραπέζι με μπλε καρέκλες μπροστά στην παραλία Καβούρι στη Βουλιαγμένη','A table with blue chairs overlooking Kavouri Beach in Vouliagmeni','Tisch mit blauen Stühlen und Blick auf den Strand von Kavouri in Vouliagmeni'],
 plaka:['plaka','Στενό της Πλάκας με πολύχρωμες προσόψεις και σιδερένια μπαλκόνια','A lane in Plaka with colourful façades and wrought-iron balconies','Gasse in der Plaka mit bunten Fassaden und schmiedeeisernen Balkonen'],
 '677':['monastiraki','Δρόμος με καταστήματα στο Μοναστηράκι με θέα στην Ακρόπολη','A shopping street in Monastiraki overlooking the Acropolis','Einkaufsstraße in Monastiraki mit Blick auf die Akropolis'],
 fotini:['agia-fotini','Η αποβάθρα του τραμ στη στάση Αγίας Φωτεινής – Πλατεία στη Νέα Σμύρνη','Tram platform at Agia Fotini by Nea Smyrni Square','Bahnsteig der Tramhaltestelle Agia Fotini am zentralen Platz von Nea Smyrni'],
 neighbourhood:['nea-smyrni','Η κεντρική πλατεία της Νέας Σμύρνης από ψηλά','Nea Smyrni’s central square from above','Blick auf den zentralen Platz von Nea Smyrni'],
 '0502':['fountain','Σιντριβάνι και φοίνικες στην Πλατεία Νέας Σμύρνης','Fountain and palm trees in Nea Smyrni Square','Brunnen und Palmen auf dem zentralen Platz von Nea Smyrni'],
 sounio:['sounio','Ο φωτισμένος ναός του Ποσειδώνα στο Σούνιο το σούρουπο','The illuminated Temple of Poseidon at Cape Sounion at dusk','Der beleuchtete Poseidontempel am Kap Sounion in der Dämmerung'],
 '35':['academy','Η πρόσοψη της Ακαδημίας Αθηνών στην Πανεπιστημίου','The façade of the Academy of Athens on Panepistimiou Street','Die Fassade der Akademie von Athen an der Panepistimiou-Straße'],
 '84-map':['acropolis','Ο Παρθενώνας και τα Προπύλαια στην Ακρόπολη το σούρουπο','The Parthenon and the Propylaea on the Acropolis at dusk','Parthenon und Propyläen auf der Akropolis in der Dämmerung']
}
const originals=[
[
['0502',0.75,'37.94504,23.71416','Πλατεία Νέας Σμύρνης|Καφές δίπλα στα σιντριβάνια και φαγητό στα στενά γύρω από την πεζοδρομημένη πλατεία.','Nea Smyrni Square|Have coffee by the fountains, then explore the restaurants on the lanes around the pedestrian square.','Platz von Nea Smyrni|Trinken Sie Kaffee am Brunnen und entdecken Sie die Lokale in den Gassen rund um den autofreien Platz.'],
['4185',1.1,'37.94946,23.71621','Άλσος Νέας Σμύρνης|Μια πρωινή διαδρομή για τρέξιμο ή περίπατο στη σκιά των πεύκων, λίγο πιο πέρα από την πλατεία.','Nea Smyrni Grove|Just beyond the square, shaded paths under the pines make a pleasant morning walk or run.','Park von Nea Smyrni|Hinter dem Platz laden schattige Wege unter Pinien zum Morgenspaziergang oder Joggen ein.'],
['4183',0.83,'37.942775,23.713860','Τραμ Μεγάλου Αλεξάνδρου|Με το Τ6 πηγαίνετε στο Σύνταγμα ή προς την ακτή. Στην Πικροδάφνη αλλάζετε στο Τ7 για τον Άλιμο.','Megalou Alexandrou tram stop|Take the T6 to Syntagma or towards the coast. Change at Pikrodafni for the T7 to Alimos.','Haltestelle Megalou Alexandrou|Die T6 fährt zum Syntagma-Platz oder zur Küste. In Pikrodafni steigen Sie in die T7 nach Alimos um.']
],[
['84',4.6,'Acropolis of Athens Greece','Ακρόπολη & Παρθενώνας|Ανεβείτε νωρίς στον βράχο για να δείτε τον Παρθενώνα, το Ερέχθειο και την Αθήνα από ψηλά.','Acropolis & Parthenon|Climb the hill early to see the Parthenon, the Erechtheion and the city stretching out below.','Akropolis & Parthenon|Steigen Sie früh hinauf zum Parthenon und zum Erechtheion und genießen Sie den Blick über die Stadt.'],
['6503',4.2,'Acropolis Museum Athens','Μουσείο Ακρόπολης|Δείτε τις Καρυάτιδες και ανεβείτε στην αίθουσα του Παρθενώνα με θέα στον ίδιο τον ναό.','Acropolis Museum|See the Caryatids, then head upstairs to the Parthenon Gallery overlooking the temple itself.','Akropolismuseum|Besichtigen Sie die Karyatiden und anschließend die Parthenon-Galerie mit Blick auf den Tempel.'],
['463',4.9,'Syntagma Square Athens','Σύνταγμα & Βουλή|Δείτε την αλλαγή φρουράς στο Μνημείο του Άγνωστου Στρατιώτη και περπατήστε στον Εθνικό Κήπο.','Syntagma & Parliament|Watch the changing of the guard at the Tomb of the Unknown Soldier, then stroll in the National Garden.','Syntagma & Parlament|Erleben Sie die Wachablösung am Grab des unbekannten Soldaten und spazieren Sie durch den Nationalgarten.'],
['72',4.6,'Odeon of Herodes Atticus Athens','Ηρώδειο|Στη νότια πλαγιά της Ακρόπολης, σταθείτε μπροστά στην πέτρινη πρόσοψη του ρωμαϊκού ωδείου.','Odeon of Herodes Atticus|Pause by the stone arches of this Roman theatre on the southern slope of the Acropolis.','Odeon des Herodes Atticus|Am Südhang der Akropolis stehen die mächtigen Steinbögen des römischen Theaters.'],
['677',5.9,'Monastiraki Square Athens','Μοναστηράκι|Από την πλατεία περάστε στη Ρωμαϊκή Αγορά και χαθείτε στα στενά της Πλάκας.','Monastiraki|Walk from the square to the Roman Agora and explore the winding lanes of Plaka.','Monastiraki|Gehen Sie vom Platz zur Römischen Agora und weiter durch die Gassen der Plaka.'],
['688',5.6,'Kapnikarea Church Athens','Οδός Ερμού|Ανάμεσα στις βιτρίνες του εμπορικού πεζόδρομου θα βρείτε τη βυζαντινή Καπνικαρέα.','Ermou Street|Look for the Byzantine church of Kapnikarea among the shopfronts on this pedestrian street.','Ermou-Straße|Zwischen den Geschäften der Fußgängerzone steht die byzantinische Kirche Kapnikarea.'],
['35',5.4,'Academy of Athens Greece','Ακαδημία Αθηνών|Περπατήστε στην Πανεπιστημίου για να δείτε την Ακαδημία, το Πανεπιστήμιο και την παλιά Εθνική Βιβλιοθήκη.','Academy of Athens|Walk along Panepistimiou to see the Academy, the University and the old National Library.','Akademie von Athen|An der Panepistimiou stehen die Akademie, die Universität und die alte Nationalbibliothek nebeneinander.'],
['79',6.1,'National Gallery Athens Greece','Εθνική Πινακοθήκη|Ανακαλύψτε τη νεότερη ελληνική ζωγραφική στη μόνιμη συλλογή, κοντά στον Ευαγγελισμό.','National Gallery|Explore modern Greek painting in the permanent collection near Evangelismos metro station.','Nationalgalerie|Entdecken Sie moderne griechische Malerei in der Dauerausstellung nahe der Metrostation Evangelismos.'],
['80',4.4,'Stavros Niarchos Foundation Cultural Center','Κέντρο Πολιτισμού Ίδρυμα Σταύρος Νιάρχος|Περπατήστε δίπλα στο κανάλι και ανεβείτε στο πάρκο για θέα προς το Φάληρο.','Stavros Niarchos Foundation Cultural Center|Follow the canal, then walk up through the park for views towards Faliro.','Stavros Niarchos Kulturzentrum|Spazieren Sie am Kanal entlang und durch den Park hinauf zum Aussichtspunkt über Faliro.']
],[
['alimos',5.2,'Akti tou Iliou Alimos','Άλιμος · Ακτή του Ήλιου|Οργανωμένη παραλία με άμμο και πρόσβαση με τραμ για μια γρήγορη απόδραση από την πόλη.','Alimos · Akti tou Iliou|A sandy beach with facilities and a tram connection for an easy swim close to the city.','Alimos · Akti tou Iliou|Ein Sandstrand mit Liegen und Straßenbahnanbindung für einen kurzen Badeausflug.'],
['kavouri',16.6,'37.8197,23.7688','Μεγάλο Καβούρι|Συνδυάστε το μπάνιο στον κόλπο με μια βόλτα στο παραλιακό μονοπάτι και φαγητό δίπλα στη θάλασσα.','Megalo Kavouri|Swim in the bay, follow the waterfront path and stop for a meal by the sea.','Megalo Kavouri|Verbinden Sie ein Bad in der Bucht mit einem Spaziergang an der Küste und einem Essen am Meer.'],
['astir',17.5,'Astir Beach Vouliagmeni','Βουλιαγμένη · Αστέρας|Οργανωμένη πλαζ με εισιτήριο στη χερσόνησο της Βουλιαγμένης. Ελέγξτε τιμές και διαθεσιμότητα πριν ξεκινήσετε.','Vouliagmeni · Astir Beach|A private beach on the Vouliagmeni peninsula. Check admission prices and availability before setting out.','Vouliagmeni · Astir Beach|Ein kostenpflichtiger Strand auf der Halbinsel Vouliagmeni. Prüfen Sie vorab Preise und Verfügbarkeit.'],
['lake',17.8,'Lake Vouliagmeni Attica','Λίμνη Βουλιαγμένης|Εναλλακτική στη θάλασσα για κολύμπι σε νερά που τροφοδοτούνται από θερμές πηγές. Η είσοδος είναι με εισιτήριο.','Lake Vouliagmeni|For a change from the sea, swim in a lake fed by thermal springs. An admission fee applies.','Vouliagmeni-See|Als Alternative zum Meer bietet sich ein Bad im See mit seinen Thermalquellen an. Der Eintritt ist kostenpflichtig.'],
['schinias',48.8,'38.14352,24.03043','Παραλία Σχινιά|Μεγάλη αμμουδιά δίπλα στο πευκοδάσος του Εθνικού Πάρκου Σχινιά Μαραθώνα. Μείνετε στα σηματοδοτημένα μονοπάτια.','Schinias Beach|A long stretch of sand beside the pine forest of Schinias National Park near Marathon. Stay on marked paths.','Strand von Schinias|Langer Sandstrand am Pinienwald im Nationalpark Schinias bei Marathon. Bleiben Sie auf den markierten Wegen.'],
['sounio',69.5,'Temple of Poseidon Cape Sounion','Σούνιο · Ναός του Ποσειδώνα|Κλείστε τη μέρα με θέα στο Αιγαίο από το ακρωτήρι. Ελέγξτε την ώρα τελευταίας εισόδου στον ναό.','Cape Sounion · Temple of Poseidon|End the day with views over the Aegean from the cape. Check the last admission time for the temple.','Kap Sounion · Poseidontempel|Lassen Sie den Tag mit Blick auf die Ägäis ausklingen. Beachten Sie die letzte Einlasszeit zum Tempel.']
]]
export const guideTitle=l=>labels[l][0]
const commonsPhotos={
 nam:['Facade of the National Archaeological Museum of Athens','Yair-haklai','licenses/by-sa/4.0','CC BY-SA 4.0',480],
 '4183':['Megalou Alexandrou tram stop','Argybz','licenses/by-sa/4.0','CC BY-SA 4.0',480],
 lefteris:['Souvlaki and potato fries','Andrew Davidoff','licenses/by-sa/2.0','CC BY-SA 2.0',480],
 amigos:['Tacos Mexican Meal','VinaConstanze (Pixabay)','publicdomain/zero/1.0','CC0 1.0',480],
 pasteria:['Spaghetti alla carbonara','Amin','licenses/by-sa/4.0','CC BY-SA 4.0',480],
 acrometro:['Akropoli metro station entrance Makrygianni','Argybz','licenses/by-sa/4.0','CC BY-SA 4.0',480],
 kosmos:['Neos Kosmos metro platforms','Argybz','licenses/by-sa/4.0','CC BY-SA 4.0',480],
 syntagma:['DSC 3160 syntagma metro station july 2018','Rakoon','publicdomain/zero/1.0','CC0 1.0',640],
 astir:['Sunset at Astir Beach, Vouliagmeni, Athens, Greece','Vouliagmeni'],
 lake:['Vouliagmeni lake','GeorgeBRAINiac'],
 schinias:['Σχινιάς Αττικής 5','Zirintsis'],
 alimos:['Alimos - panoramio (13)','Mister No','licenses/by/3.0','CC BY 3.0',720]
}
function creditFor(id,idx){
 const details=commonsPhotos[id]
 if(!details)return ''
 const [title,author,license='licenses/by-sa/4.0',label='CC BY-SA 4.0',width=640]=details
 const source='https://commons.wikimedia.org/wiki/File:'+encodeURI(title.replaceAll(' ','_'))+'.jpg'
 const attribution=label==='CC0 1.0'?['Φωτογραφία','Photo','Foto'][idx]+' ·':'©'
 const changes=['Σμίκρυνση και μετατροπή σε WebP','Resized and converted to WebP','Verkleinert und in WebP umgewandelt'][idx]
 const example=['lefteris','amigos','pasteria'].includes(id)
  ? ['Ενδεικτικό πιάτο. Η φωτογραφία τραβήχτηκε αλλού.','Example dish photographed elsewhere.','Beispielgericht. Das Foto entstand an einem anderen Ort.'][idx]
  : ''
 return `<div class="photo-credit">${example?'<b>'+example+'</b><br>':''}<a href="${source}" target="_blank" rel="noopener noreferrer">${escapeText(id==='syntagma'?'Syntagma metro station':title)}</a> ${attribution} ${escapeText(author)} · <a href="https://creativecommons.org/${license}/" target="_blank" rel="noopener noreferrer">${label}</a> · ${changes} (${width} px)</div>`
}
const escapeText=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
export function guide(l,data){
 const t=[...labels[l]],n=['el','en','de'].indexOf(l)+3
 const groups=['nea','athens','attica'].map((category,i)=>{
  const region=data?.regions?.find(r=>r.category===category)
  if(region?.name)t[2+i]=escapeText(region.name)
  if(region?.intro)t[12+i]=escapeText(region.intro)
  if(!Array.isArray(data?.places))return originals[i].map(item=>{
   const [name,copy]=item[n].split('|')
   return {id:item[0],name,copy,meters:Math.round(item[1]*1000),walking:i===0,target:item[2]}
  })
  return data.places.filter(p=>p.category===category&&p.name).map(p=>{
   const id=p._id.replace(/^guide-/,'')
   // Older CMS entries group both neighbourhoods under the Monastiraki pin.
   const name=id==='677'?p.name.replace(/ & (Πλάκα|Plaka)$/,''):p.name
   return {...p,id,name,walking:p.walking??i===0}
  })
 })
 const idx=n-3
 const views=[hostPhotos.gulfView,hostPhotos.hillView].map(view=>
  `<figure><img src="/locations/${view[0]}.webp" width="960" height="640" alt="" loading="lazy" decoding="async"><figcaption>${escapeText(view[idx+1])}</figcaption></figure>`
 ).join('')
 const [every,expand,close,short,results]=mapActions[idx]
 for(const row of extras){
  const [id,area,lat,lon,tags]=row
  groups[area].push({id,name:row[5+idx],copy:row[8+idx],target:row[11]||lat+','+lon,walking:area===0,transit:area===1&&tags==='transport'})
 }
 const m=mapText[l]
 return `<section class="explore" id="guide"><small>${t[0]}</small><h2>${m[0]}</h2>
 <div class="guide-tools">
 <div class="switches" hidden><button aria-pressed="false">${every}</button>${groups.map((_,i)=>`<button aria-controls="places-${i}" aria-pressed="${!i}">${t[i+2]}</button>`).join('')}</div>
 <div id="activity" hidden aria-label="${m[2]}" role="group">${Object.entries(categories).map(([key,label])=>`<button value="${key}" aria-pressed="${key==='all'}">${label[idx]}</button>`).join('')}</div></div>
 <div class="guide-layout">
 <div class="atlas" hidden>
 <div id="atlas" role="region" aria-label="${m[1]}" data-plus="${m[11]}" data-minus="${m[12]}"></div>
 <button class="overview" type="button">${m[8]}</button>
 <button type="button" class="map-size" aria-label="${expand}" data-open="${expand}" data-close="${close}" aria-pressed="false">⛶</button>
 <p hidden role="status">${m[10]}</p>
 </div>
 <div class="guide-list" aria-label="${results}">
 ${groups.map((places,i)=>`<section id="places-${i}" class="destinations"><h3>${t[2+i]}</h3><p>${t[12+i]}</p>
 ${i===1?'<div class="athens-views">'+views+'</div>':''}
 <div class="places">${places.map(item=>{
 const name=escapeText(item.name),copy=escapeText(item.copy),meters=item.meters
 const dist=meters<1000?Math.round(meters)+' m':(meters/1000).toLocaleString(l)+' '+t[11]
 const badge=Number.isFinite(meters)&&meters>=0?`<span>≈ ${dist} · ${t[item.walking?5:6]}</span>`:''
 const url='https://www.google.com/maps/dir/?api=1&amp;origin=37.9433427,23.7205627&amp;destination='+encodeURIComponent(item.target||item.name)+'&amp;travelmode='+(item.walking?'walking':item.transit?'transit':'driving')
 const [lat,lon,tags]=pins[item.id]||['','','']
 const photo=hostPhotos[item.id]
 const extraPhoto=hostPhotos[item.id+'-extra']
 const secondImage=extraPhoto?`<img src="/locations/${extraPhoto[0]}.webp" alt="${escapeText(extraPhoto[idx+1])}" loading="lazy" decoding="async">`:''
 const mapPhoto=hostPhotos[item.id+'-map']
 const popup=mapPhoto?` data-popup-src="/locations/${mapPhoto[0]}.webp" data-popup-alt="${escapeText(mapPhoto[idx+1])}"`:''
 const urlImage=photo?'/locations/'+photo[0]+'.webp':'/postcards/'+item.id+'.svg'
 const credit=creditFor(item.id,idx)
 const visual=(photo||originals[i].some(row=>row[0]===item.id))?`<div><img src="${urlImage}" alt="${photo?escapeText(photo[idx+1]):''}" loading="lazy" decoding="async"${popup}>${secondImage}${badge}</div>`:''
 return `<article data-point="${lat},${lon}" data-tags="${tags}">${visual}<h4>${name}</h4><p>${copy}</p><a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${t[7]} — ${name}">${t[7]} <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></a><button type="button" class="locate" hidden aria-label="${m[9]} · ${name}">${short}</button>${credit}</article>`
 }).join('')}</div></section>`).join('')}
 </div></div>
 <p class="note">${t[10]} <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a> · OSRM</p></section>`
}
