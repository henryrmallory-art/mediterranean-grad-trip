// landmarks.js — curated landmarks along the driving route.
// Each marker shows a tilted, semi-transparent photo icon (Apple-Maps-ish vibe)
// that brightens on hover and opens a popup on click.

const LANDMARKS = [

  // ===== Tarragona → Andorra =====
  {
    id: "solsona",
    name: "Solsona Cathedral",
    kind: "Medieval cathedral",
    lat: 41.99417, lng: 1.51944,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Catedral_de_Solsona.JPG/500px-Catedral_de_Solsona.JPG",
    blurb: "A walled medieval town on the road to Andorra. The cathedral holds a 12th-century Romanesque Black Virgin; the arcaded Plaça Major is one of Catalonia's prettiest squares."
  },
  {
    id: "seu-urgell",
    name: "La Seu d'Urgell",
    kind: "Romanesque cathedral",
    lat: 42.358, lng: 1.456,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Catedral_seu_d%27urgell.jpg/500px-Catedral_seu_d%27urgell.jpg",
    blurb: "The last Spanish town before Andorra. Its 12th-c. cathedral of Santa Maria is the only complete Romanesque cathedral in Catalonia — and its bishop is, by 700-year tradition, one of Andorra's two co-princes."
  },

  // ===== Inside Andorra =====
  {
    id: "caldea",
    name: "Caldea Spa",
    kind: "Thermal spa · glass cathedral",
    lat: 42.5117, lng: 1.5368,
    photo: "https://upload.wikimedia.org/wikipedia/en/2/2c/Caldea_spa_resort%2C_May_2016.jpg",
    blurb: "Europe's largest thermal spa, an 80-meter glass tower in Escaldes-Engordany. The outdoor Roman lagoon faces straight into the Pyrenees."
  },
  {
    id: "sant-joan-caselles",
    name: "Sant Joan de Caselles",
    kind: "11th-c. Romanesque church",
    lat: 42.57083, lng: 1.60778,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Esgl%C3%A9sia_de_Sant_Joan_de_Caselles_-_10.jpg/500px-Esgl%C3%A9sia_de_Sant_Joan_de_Caselles_-_10.jpg",
    blurb: "A small stone church with a square Lombard bell tower. Behind the Renaissance altar, restorers in 1963 found a 12th-c. stucco Christ — now displayed alongside its replacement fresco in the same room."
  },

  // ===== Andorra → Carcassonne =====
  {
    id: "foix",
    name: "Château de Foix",
    kind: "Medieval castle",
    lat: 42.96556, lng: 1.605,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Chateau_de_Foix_FRA_001.JPG/500px-Chateau_de_Foix_FRA_001.JPG",
    blurb: "Three medieval towers perched on a limestone outcrop above the Ariège river. Counts of Foix, Cathars, Templars — the who's-who of Pyrenean medieval politics all held this castle."
  },
  {
    id: "mirepoix",
    name: "Mirepoix",
    kind: "Medieval bastide square",
    lat: 43.0897, lng: 1.8744,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Vue_Mirepoix_%28Ari%C3%A8ge%29.jpg/500px-Vue_Mirepoix_%28Ari%C3%A8ge%29.jpg",
    blurb: "A 13th-c. bastide built around a perfect colonnaded square. The wooden beams of the *place des couverts* are grotesquely carved with monkeys, lutes, and screaming faces."
  },
  {
    id: "saint-lizier",
    name: "Saint-Lizier",
    kind: "Romanesque cloister",
    lat: 43.0028, lng: 1.1375,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Saint-Lizier-_Clo%C3%AEtre.jpg/500px-Saint-Lizier-_Clo%C3%AEtre.jpg",
    blurb: "Two cathedrals in one village — the only place in France that has that — built on top of a Roman wall. The cloister has astonishing 12th-c. capitals carved with biblical scenes and grotesques."
  },

  // ===== Around Carcassonne / heading east =====
  {
    id: "lagrasse",
    name: "Lagrasse Abbey",
    kind: "8th-c. monastery",
    lat: 43.09056, lng: 2.61694,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/LagrasseAbad4.jpg/500px-LagrasseAbad4.jpg",
    blurb: "An 8th-century abbey founded by Charlemagne, still a working monastery today. The stone bridge over the Orbieu river is one of the most photographed in the Corbières."
  },
  {
    id: "narbonne",
    name: "Narbonne Cathedral",
    kind: "Unfinished Gothic",
    lat: 43.18472, lng: 3.00389,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Narbonne_Cathedrale_Saint_Just_et_Saint_Pasteur.jpg/500px-Narbonne_Cathedrale_Saint_Just_et_Saint_Pasteur.jpg",
    blurb: "Begun in 1272 and never finished — only the choir was built before the city ran out of money. What stands is still one of the tallest Gothic structures in southern France."
  },

  // ===== Carcassonne → St-Rémy =====
  {
    id: "pont-du-gard",
    name: "Pont du Gard",
    kind: "Roman aqueduct (UNESCO)",
    lat: 43.94722, lng: 4.53556,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Pont_du_Gard_BLS.jpg/500px-Pont_du_Gard_BLS.jpg",
    blurb: "A 1st-century Roman aqueduct in three tiers, 49 meters tall, still impossibly intact 2,000 years later. You can swim in the Gardon river directly beneath the arches."
  },
  {
    id: "nimes-arena",
    name: "Arena of Nîmes",
    kind: "Roman amphitheater",
    lat: 43.835, lng: 4.36,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Arenes_de_Nimes_Alt_1.jpg/1280px-Arenes_de_Nimes_Alt_1.jpg",
    blurb: "Built around 70 CE, smaller than the Colosseum but better preserved. Bullfights and concerts still happen here — same arena Roman crowds watched gladiators in."
  },
  {
    id: "avignon",
    name: "Palais des Papes",
    kind: "14th-c. Gothic palace",
    lat: 43.9508, lng: 4.8075,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Avignon_Palais_des_Papes_2013.jpg/500px-Avignon_Palais_des_Papes_2013.jpg",
    blurb: "The fortified palace where seven popes lived during the Avignon Papacy (1309–1377), when the seat of the Catholic Church moved from Rome to France. Largest Gothic palace in Europe."
  },
  {
    id: "les-baux",
    name: "Les Baux-de-Provence",
    kind: "Clifftop village",
    lat: 43.7444, lng: 4.7953,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Baux_de_Provence.jpg/500px-Baux_de_Provence.jpg",
    blurb: "A medieval village welded to a limestone cliff in the Alpilles. The old bauxite quarry below now hosts Carrières des Lumières — enormous projected art shows on 50-foot walls."
  },

  // ===== St-Rémy → Cassis =====
  {
    id: "aix-cathedral",
    name: "Aix Cathedral",
    kind: "Roman → Gothic cathedral",
    lat: 43.53194, lng: 5.44722,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Aix-Cath%C3%A9drale-bjs180807-02.jpg/500px-Aix-Cath%C3%A9drale-bjs180807-02.jpg",
    blurb: "A cathedral built in layers from the 5th to 17th century, directly on top of the Roman forum of Aquae Sextiae. Its baptistery is still the original 5th-century structure."
  },
  {
    id: "notre-dame-garde",
    name: "Notre-Dame de la Garde",
    kind: "Basilica · Marseille",
    lat: 43.2841, lng: 5.371,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Notre-Dame_de_la_Garde_aerial_view_2020.jpeg/500px-Notre-Dame_de_la_Garde_aerial_view_2020.jpeg",
    blurb: "The 19th-c. Romanesque-Byzantine basilica perched on Marseille's highest hill, topped by a 9-meter gilded Madonna visible from 50 km out at sea. Marseillais call her *la Bonne Mère*."
  },

  // ===== Cassis → Nice =====
  {
    id: "saint-paul-vence",
    name: "Saint-Paul-de-Vence",
    kind: "Walled hilltop village",
    lat: 43.698, lng: 7.122,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/France-002626B_-_Saint-Paul-de-Vence_%2815745144948%29.jpg/1280px-France-002626B_-_Saint-Paul-de-Vence_%2815745144948%29.jpg",
    blurb: "A 16th-century walled village above the Côte d'Azur. Chagall is buried in the cemetery here; the Fondation Maeght just outside is one of Europe's great modern art museums."
  },
  {
    id: "antibes",
    name: "Antibes · Fort Carré",
    kind: "Fortress · Picasso museum",
    lat: 43.5808, lng: 7.1239,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Antibesbordmer.JPG/500px-Antibesbordmer.JPG",
    blurb: "Greek-founded Antipolis, then Vauban-fortified by Louis XIV. The 16th-c. seafront castle houses the Musée Picasso — Picasso lived and worked here in 1946."
  },

  // ===== Nice → Cinque Terre =====
  {
    id: "eze",
    name: "Èze",
    kind: "Clifftop village",
    lat: 43.7286, lng: 7.3617,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/%C3%88ze_Alpes_Maritimes_France_%28261171069%29.jpeg/500px-%C3%88ze_Alpes_Maritimes_France_%28261171069%29.jpeg",
    blurb: "A stone medieval village clinging to a 400-meter cliff over the Mediterranean. The Jardin Exotique at the very top — built on the ruins of a 12th-c. castle — is one of the great viewpoints of the coast."
  },
  {
    id: "monte-carlo",
    name: "Monte Carlo Casino",
    kind: "Belle Époque casino · Monaco",
    lat: 43.73944, lng: 7.42889,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Monte_Carlo_Casino%2C_Monaco_%28Riviera%29-LCCN2002707976.jpg/500px-Monte_Carlo_Casino%2C_Monaco_%28Riviera%29-LCCN2002707976.jpg",
    blurb: "Charles Garnier's 1879 Belle Époque casino — same architect as the Paris Opera. The Salle Garnier inside still hosts opera; the surrounding *Place du Casino* is where the supercars idle."
  },
  {
    id: "genoa-lanterna",
    name: "Lanterna di Genova",
    kind: "1543 lighthouse",
    lat: 44.4042, lng: 8.9047,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Genova%2C_A_Lanterna.jpg/500px-Genova%2C_A_Lanterna.jpg",
    blurb: "Genoa's 77-meter lighthouse, in continuous operation since 1543. The second-tallest masonry lighthouse in the world — and Genoa's defining symbol, on coins and football crests."
  },
  {
    id: "portofino",
    name: "Portofino",
    kind: "Fishing harbor",
    lat: 44.30389, lng: 9.20778,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Portofino%2C_Italy_2025.jpg/500px-Portofino%2C_Italy_2025.jpg",
    blurb: "The world's most photographed fishing village. Pastel houses curve around a tiny natural harbor; the surrounding peninsula has been a regional park since 1935."
  },
  {
    id: "portovenere",
    name: "Porto Venere",
    kind: "UNESCO village · San Pietro",
    lat: 44.0497, lng: 9.8344,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Porto_Venere_from_Lerici.jpg/1280px-Porto_Venere_from_Lerici.jpg",
    blurb: "The Cinque Terre's southern cousin and a UNESCO site of its own. The black-and-white striped Church of San Pietro stands on the cliff where a Roman temple to Venus once did."
  },

  // ===== Cinque Terre → Milan =====
  {
    id: "parma",
    name: "Parma Cathedral",
    kind: "12th-c. Romanesque",
    lat: 44.80333, lng: 10.33111,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Duomo_e_Battistero_di_Parma.jpg/500px-Duomo_e_Battistero_di_Parma.jpg",
    blurb: "An 11th-c. Romanesque cathedral with Correggio's mind-bending *Assumption of the Virgin* painted across the dome in 1530 — the first dome fresco to use full illusionistic perspective."
  },
  {
    id: "pavia-certosa",
    name: "Certosa di Pavia",
    kind: "Carthusian monastery",
    lat: 45.257, lng: 9.148,
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/2014-01-01-Pavia_Certosa.jpg/500px-2014-01-01-Pavia_Certosa.jpg",
    blurb: "A Carthusian monastery begun in 1396 by the Viscontis as a family mausoleum. Its terracotta-and-marble facade is one of the great works of Italian Renaissance architecture."
  }
];
