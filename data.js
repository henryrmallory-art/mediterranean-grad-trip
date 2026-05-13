// Mediterranean Grad Trip — June 21–28, 2026
// All stop data: coordinates, history, photos, activities, food, hotels.

const TRIP = {
  title: "Mediterranean Grad Trip",
  subtitle: "Barcelona → Tarragona → Andorra → Carcassonne → Provence → Côte d'Azur → Cinque Terre → Milan",
  dates: "June 17 – 28, 2026",
  stops: [
    {
      id: "barcelona",
      name: "Barcelona",
      country: "Spain",
      dates: "Arrival — June 17, 2026",
      day: -4,
      lat: 41.3851,
      lng: 2.1734,
      radiusKm: 5,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Sagrada_Familia_6-12-25_%28cropped%29.jpg/1280px-Sagrada_Familia_6-12-25_%28cropped%29.jpg",
      history: [
        "Barcelona was founded by the Romans around 15 BCE as *Barcino*, a small walled colony grafted onto an even older Iberian settlement. The Roman wall is still visible in chunks beneath the Gothic Quarter — you can walk past 2,000-year-old stonework on your way to dinner. The city was held in turn by Visigoths, the Umayyad Caliphate (briefly), and the Frankish Counts of Barcelona, who in 1137 married into the royal house of Aragon and turned the city into a Mediterranean trading power.",
        "The Catalan golden age came in the 13th–14th centuries: Barcelona built the great Gothic Cathedral, the Drassanes shipyards (still standing), and Santa Maria del Mar — funded by the city's merchants and dockworkers in just 55 years. After Spain's center of gravity shifted to Madrid in the 1700s, Catalonia spent two centuries chafing against royal rule. The 19th-century Renaixença — the cultural revival that gave the world Antoni Gaudí, Domènech i Montaner, and Catalan modernisme — was an explicit reassertion of Catalan identity in steel, ceramic, and stone.",
        "The 1992 Olympics rebuilt the waterfront and turned Barcelona into one of Europe's great visitor cities. You're here for a night before driving south to Tarragona — enough time for a tapas dinner in El Born or Gràcia, a walk past the Sagrada Família at night, and a *vermut* the next morning at the Boqueria market."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Aerial_view_of_Barcelona%2C_Spain_%2851227309370%29_edited.jpg/500px-Aerial_view_of_Barcelona%2C_Spain_%2851227309370%29_edited.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Casa_Mil%C3%A0%2C_general_view.jpg/500px-Casa_Mil%C3%A0%2C_general_view.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Parc_guell_-_panoramio.jpg/500px-Parc_guell_-_panoramio.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Arc_de_Triomf%2C_domingo_de_Ramos.jpg/500px-Arc_de_Triomf%2C_domingo_de_Ramos.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/15-10-27-Vista_des_de_l%27est%C3%A0tua_de_Colom_a_Barcelona-WMA_2800.jpg/500px-15-10-27-Vista_des_de_l%27est%C3%A0tua_de_Colom_a_Barcelona-WMA_2800.jpg"
      ],
      activities: [
        "Land at BCN — taxi or Aerobús (€6.75) into the city",
        "Sagrada Família at dusk — book the timed-entry ticket online",
        "Tapas in El Born or Gràcia",
        "Walk the Gothic Quarter — Roman wall fragments, the Cathedral cloister with its 13 geese, Plaça Reial",
        "Morning vermut at La Boqueria before the drive south"
      ],
      food: [
        { name: "El Xampanyet (El Born)", note: "Cava bar in business since 1929, anchovies and pa amb tomàquet at the marble counter." },
        { name: "Bar del Pla (El Born)", note: "Small plates done right — try the oxtail brioche and the patatas bravas." },
        { name: "Cal Pep (Born)", note: "Seafood tapas at the bar, no reservations — get there at 7pm or 10pm." }
      ],
      hotel: { name: "Hotel in El Born or Gràcia (one night)", price: "—", note: "Pick something walkable to the Sagrada Família or Passeig de Gràcia. Mercer Hotel, Casa Camper, and Hotel Brummell are all solid mid–splurge options." },
      driveTo: null
    },

    {
      id: "tarragona",
      name: "Tarragona",
      country: "Spain",
      dates: "June 18–20, 2026 · 3 nights",
      day: 0,
      lat: 41.121,
      lng: 1.183,
      radiusKm: 4,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Roman_circus_of_Tarraco_01.jpg/1280px-Roman_circus_of_Tarraco_01.jpg",
      history: [
        "Tarragona — Roman Tarraco — was the first Roman settlement on the Iberian peninsula and once the capital of Hispania Citerior. Founded as a military camp during the Second Punic War in 218 BCE, it grew into one of the most important cities of the western Empire. Augustus himself wintered here in 26 BCE while convalescing from the Cantabrian Wars.",
        "The amphitheater, where you'll see the ruins built into a hillside above the Mediterranean, hosted gladiator combats and the executions of early Christian bishops — including Saint Fructuosus in 259 CE. The whole Roman ensemble (walls, circus, forum, aqueduct) is a UNESCO World Heritage site.",
        "You're staying three nights at **La Casa Boella**, a 12th-century stone *masia* in La Canonja just west of Tarragona, restored as a Relais & Châteaux hotel and folded into the Infinitum Stay & Play package — three top-100 golf courses, two saltwater pools, and an olive-press restaurant. The road trip departs from here on June 21st."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Tarragona_-_Amfiteatre_06_2016-08-31.jpg/500px-Tarragona_-_Amfiteatre_06_2016-08-31.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Tarragona_Ponte_del_Diablo.jpg/500px-Tarragona_Ponte_del_Diablo.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Catedral_de_Santa_Maria_%28Tarragona%29_-_17.jpg/500px-Catedral_de_Santa_Maria_%28Tarragona%29_-_17.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Amphith%C3%A9%C3%A2tre_de_Tarragona.jpg/500px-Amphith%C3%A9%C3%A2tre_de_Tarragona.jpg"
      ],
      activities: [
        "Golf at Infinitum — three courses (Lakes, Hills, Ruins) included with Stay & Play",
        "Tarragona old town — walk the Roman amphitheater, Part Alta, the cathedral, Devil's Bridge aqueduct",
        "Salou + Cambrils beach day — Costa Daurada's best swimming",
        "Reus — Gaudí's birthplace, the Centre Gaudí museum and the modernista route",
        "Priorat wine country (1h inland) — Scala Dei or Mas Doix for a tasting",
        "Leave Infinitum after breakfast on June 21st to start the road trip"
      ],
      food: [
        { name: "Restaurant La Boella", note: "On-property at the hotel — modern Catalan cuisine inside the olive-press building. Their own olive oil is on every table." },
        { name: "Arcs (Tarragona)", note: "In a medieval stone vaulted dining room near the cathedral. Modern Catalan tasting menu." },
        { name: "El Llagut (Tarragona port)", note: "Seafood at the port — order whatever's on the chalkboard." }
      ],
      hotel: { name: "La Casa Boella · Infinitum Stay & Play", price: "Paid", note: "Relais & Châteaux property in La Canonja. 3 nights with golf access to all three Infinitum courses and the resort's pools." },
      driveTo: { distanceKm: 100, hours: 1.25, notes: "AP-7 south from Barcelona along the Costa Daurada — about an hour and a quarter" }
    },

    {
      id: "andorra",
      name: "Andorra la Vella",
      country: "Andorra",
      dates: "Days 1–2 · June 21–22, 2026",
      day: 1,
      lat: 42.5063,
      lng: 1.5218,
      radiusKm: 6,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Andorra_la_Vella_-_view2.jpg/1280px-Andorra_la_Vella_-_view2.jpg",
      history: [
        "Andorra is a tiny landlocked Pyrenean principality — 468 km², about a quarter the size of Rhode Island — and one of the strangest political constructions in Europe. It has two heads of state (co-princes): the President of France and the Catholic Bishop of Urgell in Spain. The arrangement dates from the 1278 *paréage* treaty between the Count of Foix and the Bishop, written to settle a feud over who controlled these valleys.",
        "The country has no airport, no railway, no army, and until 1993 no formal constitution. Catalan is the only official language. Andorra is also famously tax-free — no VAT, low income tax — which is why the highway down from Pas de la Casa is lined with duty-free shops and you should bring an empty wine bag on the way out.",
        "Above the capital sits the Madriu-Perafita-Claror Valley, the only UNESCO-listed entire-country cultural landscape in the world. Stone shepherd huts (*bordas*), iron-forge ruins, and summer pastures fill 9% of Andorra's territory, accessible only on foot."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Refuge_perafita_andorra.jpg/500px-Refuge_perafita_andorra.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Comapedrosa01.jpg/500px-Comapedrosa01.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Andorra1.jpg/500px-Andorra1.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Way_to_the_top_of_top_of_Andorra_%28_Coma_Pedrosa%29.jpg/500px-Way_to_the_top_of_top_of_Andorra_%28_Coma_Pedrosa%29.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Andorra_la_Vieja_%281%29_06.jpg/500px-Andorra_la_Vieja_%281%29_06.jpg"
      ],
      activities: [
        "Caldea Inúu — Europe's largest thermal spa, outdoor lagoon facing the mountains (€56/3h)",
        "Hike the Madriu-Perafita-Claror UNESCO valley (2–5h depending on stamina)",
        "Casa de la Vall — 16th-c. former parliament, one of the world's smallest",
        "Sant Joan de Caselles — 11th-c. Romanesque church with rediscovered stucco Christ",
        "Pont de la Margineda — perfect medieval stone arch at golden hour",
        "Ordino village — slate-roofed UNESCO Biosphere Reserve parish",
        "Tobotronc — the world's longest mountain coaster (5.3 km of forest descent)"
      ],
      food: [
        { name: "Borda Estevet", note: "Stone-walled mountain farmhouse. Order the trinxat (cabbage-potato cake with pork belly). €40–55/head." },
        { name: "Can Manel", note: "Old-town classic, third-generation family. Wild boar civet in winter, river trout in summer. €30–45/head." },
        { name: "La Borda Pairal 1630", note: "Splurge — grilled meats on hot stones in a 17th-c. stone interior. €55–75/head." }
      ],
      hotel: { name: "Roc Blanc Hotel & Spa", price: "€140–170", note: "Across the square from Caldea. Own small spa included." },
      driveTo: { distanceKm: 270, hours: 3, notes: "Cross into Andorra at La Seu d'Urgell — passports out, customs is light but real" }
    },

    {
      id: "carcassonne",
      name: "Carcassonne",
      country: "France",
      dates: "Day 3 · June 23, 2026",
      day: 3,
      lat: 43.2130,
      lng: 2.3530,
      radiusKm: 4,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/1_carcassonne_aerial_2016.jpg/1280px-1_carcassonne_aerial_2016.jpg",
      history: [
        "Carcassonne's *Cité* is the largest intact medieval fortified town in Europe — 52 towers, two concentric rings of walls, and three kilometers of ramparts spiraling up a hill above the Aude river. The site has been fortified since the 6th century BCE; Romans, Visigoths, Saracens, and Cathars have all held it.",
        "In 1209, Carcassonne fell to Simon de Montfort during the Albigensian Crusade — the brutal northern French campaign against the Cathar heresy of the Languedoc. The city's viscount, Raymond-Roger Trencavel, died in his own dungeon. The walls you see today, though, are largely a 19th-century reconstruction by Eugène Viollet-le-Duc, the architect who also restored Notre-Dame de Paris. His critics accused him of inventing a romanticized 'medieval' style that never quite existed.",
        "Inside the walls, *cassoulet* — the slow-cooked bean and confit-duck stew that is the local dish — is everywhere. The Cité empties at 6pm when the day-trip buses leave; that's your window. Stay inside the walls overnight to walk the ramparts after dark when the whole stone city glows gold."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Carcassonne_-_Pont_Neuf_-_View_SSE_on_Old_Bridge_%26_Citadel_-_Porte_d%27Aude.jpg/500px-Carcassonne_-_Pont_Neuf_-_View_SSE_on_Old_Bridge_%26_Citadel_-_Porte_d%27Aude.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Ciudadela%2C_Carcasona%2C_Francia%2C_2023-01-07%2C_DD_216-218_HDR.jpg/500px-Ciudadela%2C_Carcasona%2C_Francia%2C_2023-01-07%2C_DD_216-218_HDR.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/The_Ramparts_of_Carcassonne_MET_DP150967.jpg/500px-The_Ramparts_of_Carcassonne_MET_DP150967.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Beaux-Arts_de_Carcassonne_-_La_Cit%C3%A9_de_Carcassonne_-_Emile_Roumens.jpg/500px-Beaux-Arts_de_Carcassonne_-_La_Cit%C3%A9_de_Carcassonne_-_Emile_Roumens.jpg"
      ],
      activities: [
        "Walk the ramparts after 9pm — lit from below, almost empty",
        "Château Comtal — 12th-c. citadel inside the citadel (€9.50)",
        "Stops on the drive: Foix castle, Mirepoix's colonnaded medieval square",
        "Detour: Limoux for a Blanquette tasting (sparkling wine older than Champagne)",
        "Lagrasse Abbey — 8th-c. monastery founded by Charlemagne"
      ],
      food: [
        { name: "Comte Roger", note: "Inside the citadel. The classic cassoulet address. €25–35." },
        { name: "Auberge des Lices", note: "Inside the citadel, courtyard seating, refined cassoulet. €30–40." },
        { name: "La Marquière", note: "The non-cassoulet option — pigeon, duck, regional cheeses. €40–55." }
      ],
      hotel: { name: "Hôtel Le Donjon", price: "€130–160", note: "INSIDE the walls. Breakfast terrace faces the citadel." },
      driveTo: { distanceKm: 280, hours: 3.5, notes: "Pas de la Casa pass at 2,000m, then A61 west via Foix" }
    },

    {
      id: "st-remy",
      name: "St-Rémy-de-Provence",
      country: "France",
      dates: "Day 4 · June 24, 2026",
      day: 4,
      lat: 43.7889,
      lng: 4.8316,
      radiusKm: 4,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Saint_Remy_Les_Antiques_R01.jpg/1280px-Saint_Remy_Les_Antiques_R01.jpg",
      history: [
        "St-Rémy-de-Provence sits at the foot of the Alpilles, a low chalky ridge in central Provence. The Romans called the place *Glanum* and built a complete city here — temples, baths, a triumphal arch, all still visible in the ruins just south of town. The settlement was abandoned after Visigoth raids in the 3rd century and forgotten for fifteen centuries.",
        "In May 1889 Vincent van Gogh voluntarily checked himself into the Saint-Paul-de-Mausole asylum on the edge of town. In just over a year there he painted *Starry Night*, *Irises*, *Olive Trees*, and over 150 other works — many of which now hang in MoMA and the Musée d'Orsay. You can still walk into the room where he slept and look out the barred window at the wheat field he painted.",
        "The town is also a center of Provençal cuisine — Wednesday's market in St-Rémy is one of the biggest in the region — and Nostradamus was born here in 1503. Your fourth night is with Ben's mom at her villa just outside town."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Site_de_Glanum_Nord_2006-07-16.jpg/500px-Site_de_Glanum_Nord_2006-07-16.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/The_Mausoleum_of_the_Julii%2C_about_40_BC%2C_Glanum_%2814791749704%29.jpg/500px-The_Mausoleum_of_the_Julii%2C_about_40_BC%2C_Glanum_%2814791749704%29.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/500px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Vincent_van_Gogh_-_Irises_%281889%29.jpg/500px-Vincent_van_Gogh_-_Irises_%281889%29.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Vincent_van_Gogh_-_Olive_Trees_-_Google_Art_Project_%28Minneapolis_Institute_of_Arts%29.jpg/500px-Vincent_van_Gogh_-_Olive_Trees_-_Google_Art_Project_%28Minneapolis_Institute_of_Arts%29.jpg"
      ],
      activities: [
        "Stops on the drive: Pont du Gard (Roman aqueduct, swim in the Gardon)",
        "Nîmes — Roman arena better preserved than the Colosseum",
        "Châteauneuf-du-Pape — one cellar (Domaine de la Janasse)",
        "Saint-Paul de Mausole — Van Gogh's asylum room (€7)",
        "Glanum — Roman city ruins next door (€9)",
        "Les Baux + Carrières des Lumières — immersive art in a quarry"
      ],
      food: [
        { name: "Dinner at the villa", note: "Ben's mom is hosting. Show up with Andorran tupí cheese + a bottle of Banyuls or Sciacchetrà." }
      ],
      hotel: { name: "Ben's mom's villa", price: "—", note: "One night, home-cooked dinner with the moms." },
      driveTo: { distanceKm: 320, hours: 3, notes: "A61 east → A9 along the coast → A54 north" }
    },

    {
      id: "cassis",
      name: "Cassis (Calanques)",
      country: "France",
      dates: "Day 5 morning · June 25, 2026",
      day: 5,
      lat: 43.2148,
      lng: 5.5384,
      radiusKm: 3,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/En-Vau_calanque_4.jpg/1280px-En-Vau_calanque_4.jpg",
      history: [
        "The Calanques are a 20-km stretch of limestone fjords between Marseille and Cassis — narrow inlets where the white Provençal cliffs plunge straight into turquoise Mediterranean water. The rock is Urgonian limestone, the same Cretaceous formation that built the Vercors and the Verdon Gorge; the *calanques* themselves were carved by river systems during the Ice Age when the Mediterranean sea level was 120 meters lower than today.",
        "In 1985, divers found a sea cave near Cassis whose entrance now lies 37 meters below the surface. Inside — the Cosquer Cave — were Paleolithic paintings of bison, ibex, seals, and penguin-like auks, dating to 27,000 BCE. The rising sea drowned the cave's entrance about 9,000 years ago, sealing the art until a free-diver named Henri Cosquer happened to swim through.",
        "The whole massif became Calanques National Park in 2012 — France's only national park that borders a major city. In summer the park closes entirely on red-flag fire-risk days (check the 'Mes Calanques' app the night before). Cassis itself is a tiny fishing port famous for its AOC white wine, made only within the commune — bone-dry, mineral, and almost never exported."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Calanque_de_Sugiton_vue_d%27en_haut.JPG/500px-Calanque_de_Sugiton_vue_d%27en_haut.JPG",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Vue_de_la_calanque_d%27En-Vau.jpg/500px-Vue_de_la_calanque_d%27En-Vau.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Calanques_depuis_le_sentier_de_randonn%C3%A9e.jpg/500px-Calanques_depuis_le_sentier_de_randonn%C3%A9e.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Cassis_%28cropped%29.jpg/500px-Cassis_%28cropped%29.jpg"
      ],
      activities: [
        "Hike Cassis → Port-Miou → Port-Pin → En-Vau (4 hrs round trip)",
        "Swim at Port-Pin (the easy one) or En-Vau (the dramatic one)",
        "Lunch on the rocks — picnic from the Cassis bakery",
        "Mandatory: check Mes Calanques app the night before for fire-risk closure"
      ],
      food: [
        { name: "La Vieille Auberge / Chez Gilbert", note: "Port-side classics — sea urchins, grilled rouget, Cassis AOC white." }
      ],
      hotel: null,
      driveTo: { distanceKm: 200, hours: 1.75, notes: "A54 → A7 → A50. Park at Gorguettes free lot + €1.60 shuttle into town" }
    },

    {
      id: "nice",
      name: "Nice",
      country: "France",
      dates: "Day 5 evening · June 25, 2026",
      day: 5,
      lat: 43.7102,
      lng: 7.2620,
      radiusKm: 4,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Nice_from_Castle_Hill_01.jpg/1280px-Nice_from_Castle_Hill_01.jpg",
      history: [
        "Nice was founded around 350 BCE by Greek colonists from Marseille, who named it *Nikaia* after Nike, the goddess of victory, to mark a battle they'd just won against the Ligurians. The Romans built a separate town next door, Cemenelum (modern Cimiez), whose amphitheater and baths still sit on the hill above the city.",
        "For most of its history Nice belonged to Italy, not France — specifically to the House of Savoy, who ruled it from 1388 until 1860. That's why the old town still feels Italian: ochre Genoese facades, narrow streets ending in shaded *piazzas*, and the local language (*Niçard*) is closer to Ligurian than to French. Garibaldi was born here in 1807 and never forgave France for the 1860 plebiscite that handed Nice over.",
        "By the late 19th century Nice had become the winter playground of European aristocracy. Queen Victoria came nine times; the Russian aristocracy built Orthodox cathedrals and gardens; the British paid for the Promenade des Anglais. Matisse moved here in 1917 and never really left — his blue cutouts in the Cimiez museum were made in his apartment a few blocks away."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Promenade_des_Anglais_Nice_IMG_1255.jpg/500px-Promenade_des_Anglais_Nice_IMG_1255.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Cathedrale_Sainte-Reparate_Nice.jpg/500px-Cathedrale_Sainte-Reparate_Nice.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Place-Mass%C3%A9na_01.jpg/500px-Place-Mass%C3%A9na_01.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Avenue_Jean_Medecin_Nice.jpg/500px-Avenue_Jean_Medecin_Nice.jpg"
      ],
      activities: [
        "Walk Vieux Nice — Cours Saleya to Place Garibaldi",
        "Sunset at Castle Hill (~9:15 pm in late June)",
        "Villa Masséna garden at twilight",
        "Cimiez archaeological park — Roman ruins next to Matisse's grave",
        "Swim from the rocks east of the port"
      ],
      food: [
        { name: "La Merenda", note: "Tiny, no phone — book online via lamerenda.net. Pasta with pesto, daube niçoise, pissaladière. €35/head." },
        { name: "Chez Pipo", note: "Socca — Niçois chickpea-flour pancake, hot off the griddle. €3/slice, cash only." },
        { name: "Acchiardo", note: "Pure Niçois, fourth-generation. Try the daube. €40/head." },
        { name: "Le Plongeoir", note: "Sunset cocktail on a converted diving platform over the water. €15 cocktails." }
      ],
      hotel: { name: "Hôtel Le Genève", price: "€160", note: "Quiet street near Cours Saleya market, refurbished 2024." },
      driveTo: { distanceKm: 230, hours: 2.25, notes: "A50 → A8 east, after the Calanques hike" }
    },

    {
      id: "cinque-terre",
      name: "Cinque Terre",
      country: "Italy",
      dates: "Days 6–7 · June 26–27, 2026",
      day: 6,
      lat: 44.1351,
      lng: 9.6843,
      radiusKm: 5,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Cinque_Terre_%28Italy%2C_October_2020%29_-_24_%2850543603956%29.jpg/1280px-Cinque_Terre_%28Italy%2C_October_2020%29_-_24_%2850543603956%29.jpg",
      history: [
        "The Cinque Terre — Monterosso, Vernazza, Corniglia, Manarola, Riomaggiore — are five medieval fishing villages stitched into a 12-km stretch of nearly vertical Ligurian coast. The land between them is impossible to farm by ordinary means, so over a thousand years the locals built about 7,000 km of dry-stone terrace walls — enough, end to end, to reach from Italy to Mongolia. The terraces hold the vineyards that produce *Sciacchetrà*, a passito dessert wine made from grapes dried on the cliffs above the sea.",
        "For most of the medieval and modern period the villages were reachable only by boat or footpath; a railway tunnel finally connected them to the rest of Italy in 1874. Cars are still banned inside the villages today — you park in La Spezia or Levanto and ride the local train, which weaves in and out of cliff-face tunnels in 4-minute hops between stops.",
        "The whole coast became a UNESCO World Heritage Site in 1997 and Italy's first marine national park in 1999. A devastating 2011 flash flood destroyed parts of Vernazza and Monterosso; the rebuild is largely complete but you can still see the high-water marks. Vernazza's harbor is the most photographed in Italy."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/1_vernazza_2012.jpg/500px-1_vernazza_2012.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Vernazza_and_the_sea%2C_Cinque_Terre%2C_Italy.jpg/500px-Vernazza_and_the_sea%2C_Cinque_Terre%2C_Italy.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Terraces_Manarola_Volastra_Cinque_Terre_Sep23_A7C_06874.jpg/500px-Terraces_Manarola_Volastra_Cinque_Terre_Sep23_A7C_06874.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Monterosso_CinqueTerre.JPG/500px-Monterosso_CinqueTerre.JPG",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/ISS067-E-152539_-_View_of_Cinque_Terre_coast%2C_Gulf_of_La_Spezia%2C_Italy_%28cropped%29.jpg/500px-ISS067-E-152539_-_View_of_Cinque_Terre_coast%2C_Gulf_of_La_Spezia%2C_Italy_%28cropped%29.jpg"
      ],
      activities: [
        "BOAT DAY — rent a license-free gommone from La Spezia, drive yourself up the coast",
        "Swim cove south of Punta Mesco, Palmaria Island grottoes, anchor off Riomaggiore",
        "Lunch detour: Portovenere — pasta with mussels at Antica Osteria Carugio",
        "Aperitivo above the harbor at Belforte (Vernazza) or Miky bar (Monterosso)",
        "Hike Monterosso → Vernazza (1h50, the most scenic stretch of the Blue Trail)"
      ],
      food: [
        { name: "Miky (Monterosso, splurge)", note: "Fish baked in salt — table-side break. €70–90/head." },
        { name: "Belforte (Vernazza)", note: "Cliffside terrace over the harbor. €50/head." },
        { name: "Trattoria dal Billy (Manarola)", note: "Seafood pasta + tasting menus. €55/head." }
      ],
      hotel: { name: "Hotel Pasquale (Monterosso)", price: "€180–220", note: "On the beachfront in the old town. Family-run, exceptional service." },
      driveTo: { distanceKm: 285, hours: 3.5, notes: "A10 → A12 along the Ligurian coast. Genoa focaccia stop is worth 30 min" }
    },

    {
      id: "milan",
      name: "Milan",
      country: "Italy",
      dates: "Day 8 · June 28, 2026",
      day: 8,
      lat: 45.4642,
      lng: 9.1900,
      radiusKm: 6,
      hero: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/1280px-Milan_Cathedral_from_Piazza_del_Duomo.jpg",
      history: [
        "Milan was founded by Celts around 600 BCE and conquered by Rome in 222 BCE. Under Diocletian it became the western capital of the Roman Empire — Constantine issued the *Edict of Milan* here in 313 CE, legalizing Christianity across the empire. Through the Middle Ages it was ruled in succession by the Visconti, the Sforza, the Spanish Habsburgs, the Austrians, the French, the Austrians again, and finally united with Italy in 1859.",
        "The Duomo took nearly 600 years to finish. Construction began in 1386 under Gian Galeazzo Visconti and the final touches were added in 1965. It has 3,400 statues, 135 spires, and is the largest Gothic cathedral in Italy. The rooftop walk between the spires is unmissable — book the elevator ticket online (€16) and skip the line.",
        "Modern Milan is Italy's industrial and financial capital, home to the Borsa Italiana, La Scala opera house, and the country's fashion houses. Leonardo da Vinci painted *The Last Supper* here in 1495–98 in the refectory of Santa Maria delle Grazie — the original is fading badly and tickets sell out weeks in advance. Tonight or tomorrow morning you fly home from Malpensa or Linate."
      ],
      gallery: [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Inside_Arcade_Galleria_Vittorio_EmanueleII_Milan.jpg/500px-Inside_Arcade_Galleria_Vittorio_EmanueleII_Milan.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Milan_-_Scala_-_Facade.jpg/500px-Milan_-_Scala_-_Facade.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Milano_Castello_Sforzesco_S%C3%BCdostseite_12.jpg/500px-Milano_Castello_Sforzesco_S%C3%BCdostseite_12.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Milano_Duomo_Interno_1.jpg/500px-Milano_Duomo_Interno_1.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Milan_skyline_skyscrapers_of_Porta_Nuova_business_district_%28cropped%29.jpg/500px-Milan_skyline_skyscrapers_of_Porta_Nuova_business_district_%28cropped%29.jpg"
      ],
      activities: [
        "Duomo rooftop walk (€16, book online)",
        "Aperitivo in Navigli — canal district south of the center",
        "Galleria Vittorio Emanuele II — the world's oldest shopping mall (1877)",
        "Cimitero Monumentale — 19th-c. outdoor sculpture garden disguised as a cemetery"
      ],
      food: [
        { name: "Risotto alla milanese", note: "Saffron-yellow, served with ossobuco. Try Trattoria del Nuovo Macello or Ratanà." },
        { name: "Cotoletta", note: "Veal cutlet pounded thin, breaded, fried. La Pesa or Antica Trattoria della Pesa." }
      ],
      hotel: { name: "Room Mate Giulia", price: "€180", note: "Right next to the Duomo, modern. Only if you fly Jun 29." },
      driveTo: { distanceKm: 230, hours: 3, notes: "A15 / A7 north. Drop the car at Malpensa or Linate" }
    }
  ]
};

// Compute cumulative distances between stops for the HUD
TRIP.stops.forEach((s, i) => {
  s.index = i;
  s.visited = false;
});
