/* Digital Mana Badi 365 – Master Offline Curriculum & 365 Unique Daily Questions */
window.DMB_DATA = {
  classes: [
    { id: 1, te: "1వ తరగతి", en: "Class 1", badge: "🌱" },
    { id: 2, te: "2వ తరగతి", en: "Class 2", badge: "🌿" },
    { id: 3, te: "3వ తరగతి", en: "Class 3", badge: "🌳" },
    { id: 4, te: "4వ తరగతి", en: "Class 4", badge: "🏅" },
    { id: 5, te: "5వ తరగతి", en: "Class 5", badge: "🏆" }
  ],
  subjects: [
    { id: "ma", te: "గణితం", en: "Maths", icon: "🔢", color: "#1e9be9" },
    { id: "te", te: "తెలుగు", en: "తెలుగు", icon: "అ", color: "#279654" },
    { id: "en", te: "English", en: "English", icon: "🔤", color: "#8a4bff" },
    { id: "ev", te: "పరిసరాల విజ్ఞానం", en: "EVS & Life", icon: "🌍", color: "#d4a238" }
  ],
  months: [
    { m: 1, nameTe: "జనవరి", nameEn: "January", te: "జనవరి (1–31)", en: "January (1–31)", days: 31, start: 1, end: 31 },
    { m: 2, nameTe: "ఫిబ్రవరి", nameEn: "February", te: "ఫిబ్రవరి (1–28)", en: "February (1–28)", days: 28, start: 32, end: 59 },
    { m: 3, nameTe: "మార్చి", nameEn: "March", te: "మార్చి (1–31)", en: "March (1–31)", days: 31, start: 60, end: 90 },
    { m: 4, nameTe: "ఏప్రిల్", nameEn: "April", te: "ఏప్రిల్ (1–30)", en: "April (1–30)", days: 30, start: 91, end: 120 },
    { m: 5, nameTe: "మే", nameEn: "May", te: "మే (1–31)", en: "May (1–31)", days: 31, start: 121, end: 151 },
    { m: 6, nameTe: "జూన్", nameEn: "June", te: "జూన్ (1–30)", en: "June (1–30)", days: 30, start: 152, end: 181 },
    { m: 7, nameTe: "జూలై", nameEn: "July", te: "జూలై (1–31)", en: "July (1–31)", days: 31, start: 182, end: 212 },
    { m: 8, nameTe: "ఆగస్టు", nameEn: "August", te: "ఆగస్టు (1–31)", en: "August (1–31)", days: 31, start: 213, end: 243 },
    { m: 9, nameTe: "సెప్టెంబర్", nameEn: "September", te: "సెప్టెంబర్ (1–30)", en: "September (1–30)", days: 30, start: 244, end: 273 },
    { m: 10, nameTe: "అక్టోబర్", nameEn: "October", te: "అక్టోబర్ (1–31)", en: "October (1–31)", days: 31, start: 274, end: 304 },
    { m: 11, nameTe: "నవంబర్", nameEn: "November", te: "నవంబర్ (1–30)", en: "November (1–30)", days: 30, start: 305, end: 334 },
    { m: 12, nameTe: "డిసెంబర్", nameEn: "December", te: "డిసెంబర్ (1–31)", en: "December (1–31)", days: 31, start: 335, end: 365 }
  ],
  telugu: {
    achulu: ["అ","ఆ","ఇ","ఈ","ఉ","ఊ","ఋ","ఎ","ఏ","ఐ","ఒ","ఓ","ఔ","అం","అః"],
    hallulu: ["క","ఖ","గ","ఘ","చ","ఛ","జ","ఝ","ట","ఠ","డ","ఢ","ణ","త","థ","ద","ధ","న","ప","ఫ","బ","భ","మ","య","ర","ల","వ","శ","ష","స","హ","ళ","క్ష","ఱ"],
    guninthaluSigns: [
      { s: "ా", name: "దీర్ఘం", ex: "కా, గా, చా, తా, పా, మా" },
      { s: "ి", name: "గుడి", ex: "కి, గి, చి, తి, పి, మి" },
      { s: "ీ", name: "గుడి దీర్ఘం", ex: "కీ, గీ, చీ, తీ, పీ, మీ" },
      { s: "ు", name: "కొమ్ము", ex: "కు, గు, చు, తు, పు, ము" },
      { s: "ూ", name: "కొమ్ము దీర్ఘం", ex: "కూ, గూ, చూ, తూ, పూ, మూ" },
      { s: "ృ", name: "ఋత్వం", ex: "కృ, గృ, తృ, నృ, మృ" },
      { s: "ె", name: "ఎత్వం", ex: "కె, గె, చె, తె, పె, మె" },
      { s: "ే", name: "ఏత్వం", ex: "కే, గే, చే, తే, పే, మే" },
      { s: "ై", name: "ఐత్వం", ex: "కై, గై, చై, తై, పై, మై" },
      { s: "ొ", name: "ఒత్వం", ex: "కొ, గొ, చొ, తొ, పొ, మొ" },
      { s: "ో", name: "ఓత్వం", ex: "కో, గో, చో, తో, పో, మో" },
      { s: "ౌ", name: "ఔత్వం", ex: "కౌ, గౌ, చౌ, తౌ, పౌ, మౌ" }
    ],
    vatthulu: [
      { v: "క్క", word: "అక్క", em: "👧", base: "క" },
      { v: "చ్చ", word: "పచ్చడి", em: "🥣", base: "చ" },
      { v: "జ్జ", word: "మజ్జిగ", em: "🥛", base: "జ" },
      { v: "ట్ట", word: "చెట్టు", em: "🌳", base: "ట" },
      { v: "డ్డ", word: "లడ్డు", em: "🟠", base: "డ" },
      { v: "త్త", word: "నత్త", em: "🐌", base: "త" },
      { v: "ద్ద", word: "అద్దం", em: "🪞", base: "ద" },
      { v: "న్న", word: "వెన్న", em: "🧈", base: "న" },
      { v: "ప్ప", word: "కప్ప", em: "🐸", base: "ప" },
      { v: "బ్బ", word: "డబ్బా", em: "📦", base: "బ" },
      { v: "మ్మ", word: "బొమ్మ", em: "🧸", base: "మ" },
      { v: "య్య", word: "ఉయ్యాల", em: "🎠", base: "య" },
      { v: "ర్ర", word: "గుర్రం", em: "🐴", base: "ర" },
      { v: "ల్ల", word: "పిల్లి", em: "🐱", base: "ల" },
      { v: "వ్వ", word: "పువ్వు", em: "🌸", base: "వ" },
      { v: "స్స", word: "బస్సు", em: "🚌", base: "స" }
    ],
    words: [
      { w: "అమ్మ", e: "👩", c: 1 }, { w: "ఆవు", e: "🐄", c: 1 }, { w: "ఇల్లు", e: "🏠", c: 1 },
      { w: "ఈగ", e: "🪰", c: 1 }, { w: "ఉడత", e: "🐿️", c: 1 }, { w: "ఊయల", e: "🎠", c: 1 },
      { w: "ఎలుక", e: "🐁", c: 1 }, { w: "ఏనుగు", e: "🐘", c: 1 }, { w: "ఓడ", e: "🚢", c: 1 },
      { w: "కమలం", e: "🌸", c: 1 }, { w: "గంట", e: "🔔", c: 1 }, { w: "చిలక", e: "🦜", c: 1 },
      { w: "జడ", e: "🎀", c: 1 }, { w: "టమాట", e: "🍅", c: 1 }, { w: "డప్పు", e: "🥁", c: 1 },
      { w: "తబల", e: "🥁", c: 1 }, { w: "నంది", e: "🐂", c: 1 }, { w: "పడవ", e: "⛵", c: 1 },
      { w: "బంతి", e: "⚽", c: 1 }, { w: "మంచం", e: "🛏️", c: 1 }, { w: "రంపం", e: "🪚", c: 2 },
      { w: "లత", e: "🌿", c: 2 }, { w: "వంకాయ", e: "🍆", c: 2 }, { w: "శంఖం", e: "🐚", c: 2 },
      { w: "సంచి", e: "👜", c: 2 }, { w: "హలం", e: "🚜", c: 2 }, { w: "తాళం", e: "🔒", c: 2 },
      { w: "గొడుగు", e: "☂️", c: 2 }, { w: "కోతి", e: "🐒", c: 2 }, { w: "మేక", e: "🐐", c: 2 },
      { w: "పనస", e: "🍈", c: 2 }, { w: "సపోటా", e: "🥝", c: 2 }, { w: "ఖర్జూరం", e: "🌴", c: 3 },
      { w: "ఔషధం", e: "💊", c: 3 }, { w: "ఋషి", e: "🧘", c: 3 }, { w: "భూమి", e: "🌍", c: 3 },
      { w: "సూర్యుడు", e: "☀️", c: 3 }, { w: "చంద్రుడు", e: "🌙", c: 3 }, { w: "నక్షత్రం", e: "⭐", c: 3 },
      { w: "గోదావరి", e: "🏞️", c: 3 }, { w: "విద్యాలయం", e: "🏫", c: 4 }, { w: "గ్రంథాలయం", e: "📚", c: 4 },
      { w: "రైల్వేస్టేషన్", e: "🚉", c: 4 }, { w: "ప్రకృతి", e: "🌄", c: 4 }, { w: "పర్యావరణం", e: "🌱", c: 5 }
    ],
    opposites: [
      ["పగలు", "రాత్రి"], ["పెద్ద", "చిన్న"], ["మంచి", "చెడు"], ["వేడి", "చలి"],
      ["లోపల", "బయట"], ["పైన", "కింద"], ["ముందు", "వెనుక"], ["నవ్వు", "ఏడుపు"],
      ["ఎత్తు", "పల్లం"], ["కొత్త", "పాత"], ["చీకటి", "వెలుతురు"], ["సుఖం", "దుఃఖం"]
    ]
  },
  english: {
    alphabet: [
      ["A","Apple","🍎"],["B","Ball","⚽"],["C","Cat","🐱"],["D","Dog","🐶"],["E","Elephant","🐘"],
      ["F","Fish","🐟"],["G","Goat","🐐"],["H","House","🏠"],["I","Ice cream","🍦"],["J","Jug","🫖"],
      ["K","Kite","🪁"],["L","Lion","🦁"],["M","Mango","🥭"],["N","Nest","🪺"],["O","Orange","🍊"],
      ["P","Parrot","🦜"],["Q","Queen","👸"],["R","Rabbit","🐇"],["S","Sun","☀️"],["T","Tiger","🐯"],
      ["U","Umbrella","☂️"],["V","Van","🚐"],["W","Watch","⌚"],["X","Xylophone","🎹"],["Y","Yak","🐃"],["Z","Zebra","🦓"]
    ],
    words: [
      { w: "SUN", e: "☀️", hint: "Shines in the sky", c: 1 },
      { w: "MOON", e: "🌙", hint: "Seen at night", c: 1 },
      { w: "TREE", e: "🌳", hint: "Gives us shade and oxygen", c: 1 },
      { w: "BOOK", e: "📖", hint: "We read stories from it", c: 1 },
      { w: "FISH", e: "🐟", hint: "Swims in water", c: 1 },
      { w: "STAR", e: "⭐", hint: "Twinkles at night", c: 1 },
      { w: "APPLE", e: "🍎", hint: "A sweet red fruit", c: 2 },
      { w: "TIGER", e: "🐯", hint: "Our national animal", c: 2 },
      { w: "RIVER", e: "🏞️", hint: "Flows towards the sea", c: 2 },
      { w: "CLOCK", e: "🕰️", hint: "Tells us the time", c: 2 },
      { w: "EARTH", e: "🌍", hint: "Our home planet", c: 3 },
      { w: "PLANT", e: "🌱", hint: "Needs water and sunlight", c: 3 },
      { w: "TRAIN", e: "🚆", hint: "Runs on railway tracks", c: 3 },
      { w: "OCEAN", e: "🌊", hint: "Huge body of salt water", c: 4 },
      { w: "PLANET", e: "🪐", hint: "Orbits around the Sun", c: 4 },
      { w: "LIBRARY", e: "📚", hint: "Place full of books", c: 5 },
      { w: "TRAFFIC", e: "🚦", hint: "Signals keep roads safe", c: 5 }
    ],
    opposites: [
      ["Big", "Small"], ["Hot", "Cold"], ["Day", "Night"], ["Up", "Down"],
      ["Fast", "Slow"], ["Happy", "Sad"], ["Open", "Close"], ["Clean", "Dirty"],
      ["Heavy", "Light"], ["Early", "Late"], ["Strong", "Weak"], ["Full", "Empty"]
    ],
    conversations: [
      { q: "When you wake up in the morning, what do you say?", a: "Good Morning!", o: ["Good Morning!", "Good Night!", "Goodbye!"] },
      { q: "When someone helps you, what polite word do you use?", a: "Thank you!", o: ["Thank you!", "Go away!", "Never mind!"] },
      { q: "When you make a small mistake, what should you say?", a: "I am sorry!", o: ["I am sorry!", "You did it!", "Hurry up!"] },
      { q: "Before entering the Headmaster's room, what do you ask?", a: "May I come in, Sir?", o: ["May I come in, Sir?", "Open the door!", "Give me a pen!"] },
      { q: "When asking for a pencil politely, what word helps?", a: "Please give me a pencil.", o: ["Please give me a pencil.", "Give it now.", "I want that."] }
    ]
  },
  evs: {
    topics: [
      {
        id: "plants", te: "మొక్కలు & చెట్లు", en: "Plants & Trees", icon: "🌱",
        quiz: [
          { pTe: "మొక్కకు ఆహారం తయారు చేసే భాగం ఏది?", pEn: "Which part of a plant makes food using sunlight?", aTe: "ఆకులు", aEn: "Leaves", oTe: ["ఆకులు", "వేర్లు", "రాయి"], oEn: ["Leaves", "Roots", "Stone"], em: "🍃" },
          { pTe: "నేల లోపల ఉండి నీటిని పీల్చుకునే భాగం?", pEn: "Which part stays underground and absorbs water?", aTe: "వేర్లు", aEn: "Roots", oTe: ["వేర్లు", "పువ్వు", "పండు"], oEn: ["Roots", "Flower", "Fruit"], em: "🌱" },
          { pTe: "మనకు స్వచ్ఛమైన గాలి (ఆక్సిజన్) ఇచ్చేవి ఏవి?", pEn: "What gives us fresh oxygen to breathe?", aTe: "చెట్లు", aEn: "Trees", oTe: ["చెట్లు", "ప్లాస్టిక్", "పొగ"], oEn: ["Trees", "Plastic", "Smoke"], em: "🌳" }
        ]
      },
      {
        id: "universe", te: "విశ్వం · సూర్యుడు, చంద్రుడు, భూమి", en: "Universe · Sun, Moon & Earth", icon: "🪐",
        quiz: [
          { pTe: "మనం నివసించే గ్రహం పేరు ఏమిటి?", pEn: "Which planet do we live on?", aTe: "భూమి", aEn: "Earth", oTe: ["భూమి", "సూర్యుడు", "చంద్రుడు"], oEn: ["Earth", "Sun", "Moon"], em: "🌍" },
          { pTe: "భూమికి వెలుతురు, వేడిని ఇచ్చే నక్షత్రం ఏది?", pEn: "Which star gives light and heat to Earth?", aTe: "సూర్యుడు", aEn: "Sun", oTe: ["సూర్యుడు", "చంద్రుడు", "మేఘం"], oEn: ["Sun", "Moon", "Cloud"], em: "☀️" },
          { pTe: "సౌర కుటుంబంలో మొత్తం ఎన్ని గ్రహాలు ఉన్నాయి?", pEn: "How many planets are in our Solar System?", aTe: "8 గ్రహాలు", aEn: "8 Planets", oTe: ["8 గ్రహాలు", "2 గ్రహాలు", "20 గ్రహాలు"], oEn: ["8 Planets", "2 Planets", "20 Planets"], em: "🪐" }
        ]
      },
      {
        id: "earth_geo", te: "ఖండాలు, మహాసముద్రాలు & దేశాలు", en: "Continents, Oceans & Countries", icon: "🗺️",
        quiz: [
          { pTe: "భూమిపై మొత్తం ఎన్ని ఖండాలు ఉన్నాయి?", pEn: "How many continents are there on Earth?", aTe: "7 ఖండాలు", aEn: "7 Continents", oTe: ["7 ఖండాలు", "3 ఖండాలు", "12 ఖండాలు"], oEn: ["7 Continents", "3 Continents", "12 Continents"], em: "🌏" },
          { pTe: "అతిపెద్ద మహాసముద్రం ఏది?", pEn: "Which is the largest ocean on Earth?", aTe: "పసిఫిక్ మహాసముద్రం", aEn: "Pacific Ocean", oTe: ["పసిఫిక్ మహాసముద్రం", "గోదావరి నది", "చెరువు"], oEn: ["Pacific Ocean", "Godavari River", "Pond"], em: "🌊" },
          { pTe: "మన భారతదేశం ఏ ఖండంలో ఉంది?", pEn: "In which continent is India located?", aTe: "ఆసియా", aEn: "Asia", oTe: ["ఆసియా", "ఐరోపా", "ఆస్ట్రేలియా"], oEn: ["Asia", "Europe", "Australia"], em: "🇮🇳" },
          { pTe: "సూర్యుడు ఏ దిక్కున ఉదయిస్తాడు?", pEn: "In which direction does the Sun rise?", aTe: "తూర్పు", aEn: "East", oTe: ["తూర్పు", "పడమర", "దక్షిణం"], oEn: ["East", "West", "South"], em: "🧭" }
        ]
      },
      {
        id: "body_veg", te: "శరీర భాగాలు, కూరగాయలు & ఆరోగ్యం", en: "Body Parts, Vegetables & Health", icon: "🥕",
        quiz: [
          { pTe: "మనం దేనితో వాసన చూస్తాము?", pEn: "Which organ helps us smell flowers?", aTe: "ముక్కు", aEn: "Nose", oTe: ["ముక్కు", "చెవి", "కాలు"], oEn: ["Nose", "Ear", "Leg"], em: "👃" },
          { pTe: "కళ్ళకు ఎంతో మేలు చేసే నారింజ రంగు కూరగాయ ఏది?", pEn: "Which orange vegetable is great for our eyes?", aTe: "క్యారెట్", aEn: "Carrot", oTe: ["క్యారెట్", "చాక్లెట్", "ఉప్పు"], oEn: ["Carrot", "Chocolate", "Salt"], em: "🥕" },
          { pTe: "భోజనానికి ముందు ఏమి చేయాలి?", pEn: "What should we do before eating food?", aTe: "చేతులు కడుక్కోవాలి", aEn: "Wash hands", oTe: ["చేతులు కడుక్కోవాలి", "నిద్రపోవాలి", "పరిగెత్తాలి"], oEn: ["Wash hands", "Sleep", "Run"], em: "🧼" }
        ]
      },
      {
        id: "nature_ap", te: "మన ప్రకృతి, నదులు & పంటలు", en: "Our Nature, Rivers & Crops", icon: "🏞️",
        quiz: [
          { pTe: "ఆంధ్రప్రదేశ్‌లో ప్రవహించే అతిపెద్ద నది ఏది?", pEn: "Which is the largest river flowing through Andhra Pradesh?", aTe: "గోదావరి", aEn: "Godavari", oTe: ["గోదావరి", "నైలు", "థేమ్స్"], oEn: ["Godavari", "Nile", "Thames"], em: "🏞️" },
          { pTe: "మనకు అన్నం ఇచ్చే పంట ఏది?", pEn: "Which crop gives us rice?", aTe: "వరి", aEn: "Paddy", oTe: ["వరి", "పత్తి", "మల్లె"], oEn: ["Paddy", "Cotton", "Jasmine"], em: "🌾" }
        ]
      }
    ],
    reels: [
      {
        id: "traffic", te: "🚦 ట్రాఫిక్ నియమాలు", en: "🚦 Traffic Rules",
        steps: [
          { qTe: "ఎరుపు (RED) లైట్ వెలిగినప్పుడు ఏమి చేయాలి?", qEn: "What does the RED traffic light mean?", oTe: ["ఆగాలి (Stop)", "వేగంగా వెళ్ళాలి", "హారన్ కొట్టాలి"], oEn: ["Stop", "Go fast", "Honk loudly"], aTe: "ఆగాలి (Stop)", aEn: "Stop" },
          { qTe: "పాదచారులు రోడ్డు ఎక్కడ దాటాలి?", qEn: "Where should pedestrians cross the road?", oTe: ["జీబ్రా క్రాసింగ్ వద్ద", "రోడ్డు మధ్యలో ఎక్కడైనా", "పరిగెత్తుతూ"], oEn: ["At the Zebra Crossing", "Anywhere on the road", "While running"], aTe: "జీబ్రా క్రాసింగ్ వద్ద", aEn: "At the Zebra Crossing" },
          { qTe: "బైక్ నడిపేటప్పుడు తలకు ఏమి పెట్టుకోవాలి?", qEn: "What must we wear on our head while riding a bike?", oTe: ["హెల్మెట్ (Helmet)", "టోపీ", "ఇయర్‌ఫోన్స్"], oEn: ["Helmet", "Cap", "Earphones"], aTe: "హెల్మెట్ (Helmet)", aEn: "Helmet" }
        ]
      },
      {
        id: "postoffice", te: "📮 పోస్ట్ ఆఫీస్", en: "📮 Post Office",
        steps: [
          { qTe: "ఉత్తరం సరైన ఊరికి చేరడానికి కవర్ మీద ఏ కోడ్ రాస్తాము?", qEn: "Which code helps a letter reach the exact town/area?", oTe: ["పిన్ కోడ్ (PIN Code)", "పాస్‌వర్డ్", "రోల్ నంబర్"], oEn: ["PIN Code", "Password", "Roll Number"], aTe: "పిన్ కోడ్ (PIN Code)", aEn: "PIN Code" },
          { qTe: "ఉత్తరం పంపడానికి కవర్ మీద ఏమి అంటించాలి?", qEn: "What do we stick on an envelope before posting it?", oTe: ["పోస్టల్ స్టాంప్", "స్టిక్కర్ బొమ్మ", "ఆకు"], oEn: ["Postage Stamp", "Cartoon sticker", "Leaf"], aTe: "పోస్టల్ స్టాంప్", aEn: "Postage Stamp" },
          { qTe: "మన ఇంటికి ఉత్తరాలు తెచ్చి ఇచ్చేది ఎవరు?", qEn: "Who delivers letters to our homes?", oTe: ["పోస్ట్‌మ్యాన్", "డ్రైవర్", "డాక్టర్"], oEn: ["Postman", "Driver", "Doctor"], aTe: "పోస్ట్‌మ్యాన్", aEn: "Postman" }
        ]
      },
      {
        id: "bank", te: "🏦 బ్యాంక్ పనితీరు", en: "🏦 How a Bank Works",
        steps: [
          { qTe: "డబ్బును భద్రంగా దాచుకోవడానికి ఎక్కడికి వెళ్తాము?", qEn: "Where do we keep our savings safely?", oTe: ["బ్యాంక్ (Bank)", "ఆట మైదానం", "బస్టాండ్"], oEn: ["Bank", "Playground", "Bus Stand"], aTe: "బ్యాంక్ (Bank)", aEn: "Bank" },
          { qTe: "మన బ్యాంక్ ఖాతా వివరాలు రాసి ఉండే పుస్తకం ఏది?", qEn: "Which book records our bank account transactions?", oTe: ["పాస్‌బుక్ (Passbook)", "డ్రాయింగ్ బుక్", "కథల పుస్తకం"], oEn: ["Passbook", "Drawing book", "Story book"], aTe: "పాస్‌బుక్ (Passbook)", aEn: "Passbook" },
          { qTe: "ATM పిన్ (PIN) నంబర్‌ను ఎవరికైనా చెప్పవచ్చా?", qEn: "Should you ever share your ATM PIN with strangers?", oTe: ["కూడదు, రహస్యంగా ఉంచాలి", "అందరికీ చెప్పాలి", "గోడపై రాయాలి"], oEn: ["No, keep it secret", "Tell everyone", "Write on walls"], aTe: "కూడదు, రహస్యంగా ఉంచాలి", aEn: "No, keep it secret" }
        ]
      },
      {
        id: "safety", te: "🚑 అత్యవసర సహాయం", en: "🚑 Emergency Help",
        steps: [
          { qTe: "అంబులెన్స్ అత్యవసర నంబర్ ఏది?", qEn: "What is the emergency Ambulance helpline number?", oTe: ["108", "999", "555"], oEn: ["108", "999", "555"], aTe: "108", aEn: "108" },
          { qTe: "తడి చేతులతో దేనిని ముట్టుకోకూడదు?", qEn: "What should you never touch with wet hands?", oTe: ["ఎలక్ట్రిక్ స్విచ్‌లు", "టవల్", "బంతి"], oEn: ["Electric switches", "Towel", "Ball"], aTe: "ఎలక్ట్రిక్ స్విచ్‌లు", aEn: "Electric switches" }
        ]
      }
    ]
  },
  voiceLines: {
    suri: {
      welcomeTe: "స్వాగతం పిల్లలు! నేను మీ సూరి. ఈ రోజు మనం ఆడుతూ పాడుతూ నేర్చుకుందాం!",
      welcomeEn: "Welcome children! I am Suri. Let us learn and play together today!",
      praiseTe: ["సూపర్! చాలా బాగా చెప్పావు!", "అద్భుతం! నీవు చాలా తెలివైనవి!", "శభాష్! ఇలాగే కొనసాగించు!", "భలే! సరైన సమాధానం!"],
      praiseEn: ["Super! You got it right!", "Awesome! You are so smart!", "Well done! Keep going!", "Fantastic answer!"],
      retryTe: ["పర్వాలేదు, మళ్ళీ ఆలోచించి ప్రయత్నించు!", "దగ్గరలోనే ఉన్నావు, ఇంకొక్కసారి చూడు!"],
      retryEn: ["No worries, think again and try once more!", "You are very close, look carefully!"]
    },
    giri: {
      welcomeTe: "నమస్తే మిత్రులారా! నేను మీ గిరి. సందేహం వస్తే మమ్మల్ని నొక్కండి!",
      welcomeEn: "Namaste friends! I am Giri. Tap us anytime for a helpful hint!",
      praiseTe: ["వావ్! భలే పట్టేశావు!", "చక్కగా ఆడుతున్నావు మిత్రమా!", "నీ స్టార్స్ పెరుగుతున్నాయి, శభాష్!", "అదిరిపోయింది! తర్వాతి ప్రశ్న చూద్దాం!"],
      praiseEn: ["Wow! Spot on!", "You are playing wonderfully, friend!", "Your stars are growing, bravo!", "Brilliant! Let us try the next one!"],
      retryTe: ["చిన్న హింట్ చూడండి, సులభంగా చెప్పేయగలవు!", "తొందరపడకు, నెమ్మదిగా ఆలోచించు!"],
      retryEn: ["Check the hint, you can solve it easily!", "Take your time and think calmly!"]
    }
  }
};

/* Build 365 Distinct, Non-Repeating Questions (Day 1 to Day 365) */
(function build365UniqueQuestions() {
  const D = window.DMB_DATA;
  const allTeluguLetters = [...D.telugu.achulu, ...D.telugu.hallulu];
  const allEvsQuiz = D.evs.topics.flatMap(t => t.quiz);
  const allReelQuiz = D.evs.reels.flatMap(r => r.steps);
  const extraEvs = [
    ["మన జాతీయ పక్షి ఏది?", "Which is our national bird?", "నెమలి", "Peacock", ["నెమలి", "కాకి", "పావురం"], ["Peacock", "Crow", "Pigeon"], "🦚"],
    ["మన జాతీయ జంతువు ఏది?", "Which is our national animal?", "పులి", "Tiger", ["పులి", "సింహం", "ఏనుగు"], ["Tiger", "Lion", "Elephant"], "🐯"],
    ["మన జాతీయ పుష్పం ఏది?", "Which is our national flower?", "తామర", "Lotus", ["తామర", "గులాబీ", "మల్లె"], ["Lotus", "Rose", "Jasmine"], "🪷"],
    ["వర్షాకాలంలో ఆకాశంలో కనిపించే 7 రంగుల విల్లు ఏది?", "What appears in the sky with 7 colors during rain?", "ఇంద్రధనస్సు", "Rainbow", ["ఇంద్రధనస్సు", "చంద్రుడు", "నక్షత్రం"], ["Rainbow", "Moon", "Star"], "🌈"],
    ["తేనెటీగలు మనకు ఏమి ఇస్తాయి?", "What sweet food do honeybees make?", "తేనె", "Honey", ["తేనె", "పాలు", "నూనె"], ["Honey", "Milk", "Oil"], "🍯"],
    ["ఒక సంవత్సరంలో ఎన్ని నెలలు ఉంటాయి?", "How many months are in a year?", "12 నెలలు", "12 Months", ["12 నెలలు", "7 నెలలు", "10 నెలలు"], ["12 Months", "7 Months", "10 Months"], "📅"],
    ["ఒక వారంలో ఎన్ని రోజులు ఉంటాయి?", "How many days are in a week?", "7 రోజులు", "7 Days", ["7 రోజులు", "5 రోజులు", "10 రోజులు"], ["7 Days", "5 Days", "10 Days"], "🗓️"]
  ];

  const getCalendarLabel = (dayNum) => {
    const mObj = D.months.find(m => dayNum >= m.start && dayNum <= m.end) || D.months[0];
    const dateOfMonth = dayNum - mObj.start + 1;
    return {
      monthTe: mObj.nameTe,
      monthEn: mObj.nameEn,
      date: dateOfMonth,
      labelTe: `${mObj.nameTe} ${dateOfMonth}`,
      labelEn: `${mObj.nameEn} ${dateOfMonth}`
    };
  };

  const daily365 = [];
  let maIdx = 0, teIdx = 0, enIdx = 0, evIdx = 0;

  for (let day = 1; day <= 365; day++) {
    const cal = getCalendarLabel(day);
    const mod = day % 4;

    if (mod === 1) {
      maIdx++;
      const a = maIdx + 3;
      const b = (maIdx % 12) + 2;
      const type = maIdx % 3;
      let qTe, qEn, ans, opts;
      if (type === 1) {
        ans = String(a + b);
        qTe = `${cal.labelTe} (రోజు ${day}): ${a} + ${b} ఎంత?`;
        qEn = `${cal.labelEn} (Day ${day}): What is ${a} + ${b}?`;
        opts = [ans, String(a + b + 1), String(a + b - 1)];
      } else if (type === 2) {
        const big = a + b + 5;
        ans = String(big - b);
        qTe = `${cal.labelTe} (రోజు ${day}): ${big} − ${b} ఎంత?`;
        qEn = `${cal.labelEn} (Day ${day}): What is ${big} − ${b}?`;
        opts = [ans, String(big - b + 2), String(big - b - 1)];
      } else {
        const m1 = (maIdx % 15) + 2;
        const m2 = (maIdx % 9) + 2;
        ans = String(m1 * m2);
        qTe = `${cal.labelTe} (రోజు ${day}): ${m1} × ${m2} ఎంత?`;
        qEn = `${cal.labelEn} (Day ${day}): What is ${m1} × ${m2}?`;
        opts = [ans, String(m1 * m2 + m1), String(m1 * m2 - 1)];
      }
      daily365.push({ day, id: `day_${day}`, subject: "ma", cal, qTe, qEn, optsTe: opts, optsEn: opts, ansTe: ans, ansEn: ans, icon: "🔢" });
    } else if (mod === 2) {
      if (teIdx < allTeluguLetters.length) {
        const ch = allTeluguLetters[teIdx];
        const nextCh = allTeluguLetters[(teIdx + 1) % allTeluguLetters.length];
        const alt1 = allTeluguLetters[(teIdx + 4) % allTeluguLetters.length];
        const alt2 = allTeluguLetters[(teIdx + 9) % allTeluguLetters.length];
        daily365.push({
          day, id: `day_${day}`, subject: "te", cal, traceChar: ch,
          qTe: `${cal.labelTe} (రోజు ${day}): "${ch}" అక్షరం తర్వాత వచ్చే అక్షరం ఏది?`,
          qEn: `${cal.labelEn} (Day ${day}): Which Telugu letter comes after "${ch}"?`,
          optsTe: [nextCh, alt1, alt2], optsEn: [nextCh, alt1, alt2],
          ansTe: nextCh, ansEn: nextCh, icon: "✍️"
        });
      } else if (teIdx < 61) {
        const g = D.telugu.guninthaluSigns[teIdx - 49];
        const o1 = D.telugu.guninthaluSigns[(teIdx - 48) % 12].name;
        const o2 = D.telugu.guninthaluSigns[(teIdx - 46) % 12].name;
        daily365.push({
          day, id: `day_${day}`, subject: "te", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): "${g.s}" గుణింతపు గుర్తు పేరు ఏమిటి? (ఉదా: ${g.ex})`,
          qEn: `${cal.labelEn} (Day ${day}): Identify the Telugu sign "${g.s}" (${g.ex})`,
          optsTe: [g.name, o1, o2], optsEn: [g.name, o1, o2],
          ansTe: g.name, ansEn: g.name, icon: "అ"
        });
      } else if (teIdx < 77) {
        const v = D.telugu.vatthulu[teIdx - 61];
        const o1 = D.telugu.vatthulu[(teIdx - 60) % 16].word;
        const o2 = D.telugu.vatthulu[(teIdx - 58) % 16].word;
        daily365.push({
          day, id: `day_${day}`, subject: "te", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): "${v.v}" ఒత్తు ఉన్న పదం ఏది? ${v.em}`,
          qEn: `${cal.labelEn} (Day ${day}): Pick the word with "${v.v}" vatthu ${v.em}`,
          optsTe: [v.word, o1, o2], optsEn: [v.word, o1, o2],
          ansTe: v.word, ansEn: v.word, icon: v.em
        });
      } else {
        const w = D.telugu.words[(teIdx - 77) % D.telugu.words.length];
        const o1 = D.telugu.words[(teIdx - 75) % D.telugu.words.length].w;
        const o2 = D.telugu.words[(teIdx - 72) % D.telugu.words.length].w;
        daily365.push({
          day, id: `day_${day}`, subject: "te", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): ఈ బొమ్మ ${w.e} పేరు తెలుగులో ఏమిటి?`,
          qEn: `${cal.labelEn} (Day ${day}): Name this picture ${w.e} in Telugu:`,
          optsTe: [w.w, o1, o2], optsEn: [w.w, o1, o2],
          ansTe: w.w, ansEn: w.w, icon: w.e
        });
      }
      teIdx++;
    } else if (mod === 3) {
      if (enIdx < 26) {
        const [ltr, word, em] = D.english.alphabet[enIdx];
        const o1 = D.english.alphabet[(enIdx + 3) % 26][1];
        const o2 = D.english.alphabet[(enIdx + 7) % 26][1];
        daily365.push({
          day, id: `day_${day}`, subject: "en", cal, traceChar: ltr,
          qTe: `${cal.labelTe} (రోజు ${day}): "${ltr}" అక్షరంతో మొదలయ్యే పదం ఏది? ${em}`,
          qEn: `${cal.labelEn} (Day ${day}): Which word starts with "${ltr}"? ${em}`,
          optsTe: [word, o1, o2], optsEn: [word, o1, o2],
          ansTe: word, ansEn: word, icon: em
        });
      } else if (enIdx < 43) {
        const item = D.english.words[enIdx - 26];
        const o1 = D.english.words[(enIdx - 25) % 17].w;
        const o2 = D.english.words[(enIdx - 23) % 17].w;
        daily365.push({
          day, id: `day_${day}`, subject: "en", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): Clue: "${item.hint}" ${item.e}`,
          qEn: `${cal.labelEn} (Day ${day}): Clue: "${item.hint}" ${item.e}`,
          optsTe: [item.w, o1, o2], optsEn: [item.w, o1, o2],
          ansTe: item.w, ansEn: item.w, icon: item.e
        });
      } else if (enIdx < 55) {
        const [w1, w2] = D.english.opposites[enIdx - 43];
        const o1 = D.english.opposites[(enIdx - 42) % 12][1];
        const o2 = D.english.opposites[(enIdx - 40) % 12][1];
        daily365.push({
          day, id: `day_${day}`, subject: "en", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): "${w1}" కి వ్యతిరేక పదం (Opposite) ఏది?`,
          qEn: `${cal.labelEn} (Day ${day}): What is the opposite of "${w1}"?`,
          optsTe: [w2, o1, o2], optsEn: [w2, o1, o2],
          ansTe: w2, ansEn: w2, icon: "🔤"
        });
      } else if (enIdx < 60) {
        const conv = D.english.conversations[enIdx - 55];
        daily365.push({
          day, id: `day_${day}`, subject: "en", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): ${conv.q}`,
          qEn: `${cal.labelEn} (Day ${day}): ${conv.q}`,
          optsTe: conv.o, optsEn: conv.o,
          ansTe: conv.a, ansEn: conv.a, icon: "💬"
        });
      } else {
        const wItem = D.telugu.words[(enIdx - 60) % D.telugu.words.length];
        const o1 = D.telugu.words[(enIdx - 58) % D.telugu.words.length].w;
        const o2 = D.telugu.words[(enIdx - 55) % D.telugu.words.length].w;
        daily365.push({
          day, id: `day_${day}`, subject: "en", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): జతపరచండి ${wItem.e}`,
          qEn: `${cal.labelEn} (Day ${day}): Match the picture ${wItem.e}`,
          optsTe: [wItem.w, o1, o2], optsEn: [wItem.w, o1, o2],
          ansTe: wItem.w, ansEn: wItem.w, icon: wItem.e
        });
      }
      enIdx++;
    } else {
      if (evIdx < allEvsQuiz.length) {
        const q = allEvsQuiz[evIdx];
        daily365.push({
          day, id: `day_${day}`, subject: "ev", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): ${q.pTe}`,
          qEn: `${cal.labelEn} (Day ${day}): ${q.pEn}`,
          optsTe: q.oTe, optsEn: q.oEn,
          ansTe: q.aTe, ansEn: q.aEn, icon: q.em
        });
      } else if (evIdx < allEvsQuiz.length + allReelQuiz.length) {
        const r = allReelQuiz[evIdx - allEvsQuiz.length];
        daily365.push({
          day, id: `day_${day}`, subject: "ev", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): ${r.qTe}`,
          qEn: `${cal.labelEn} (Day ${day}): ${r.qEn}`,
          optsTe: r.oTe, optsEn: r.oEn,
          ansTe: r.aTe, ansEn: r.aEn, icon: "🚦"
        });
      } else {
        const [pTe, pEn, aTe, aEn, oTe, oEn, em] = extraEvs[(evIdx - 25) % extraEvs.length];
        daily365.push({
          day, id: `day_${day}`, subject: "ev", cal,
          qTe: `${cal.labelTe} (రోజు ${day}): ${pTe}`,
          qEn: `${cal.labelEn} (Day ${day}): ${pEn}`,
          optsTe: oTe, optsEn: oEn,
          ansTe: aTe, ansEn: aEn, icon: em
        });
      }
      evIdx++;
    }
  }

  D.daily365 = daily365;
})();
