// Course lessons. The first 2 lessons of each premium course are here in full; later lessons are stubs (title, summary, goals).
// The full premium lessons live on the server and in the private source repo (see README, "Premium courses").
export const courseLessons = [
 {
  "course": "first-conversations",
  "number": 1,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 6,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/cs-fc-01-greetings-through-the-day-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/cs-fc-01-greetings-through-the-day-v2.thumbnail.png",
   "vtt": "assets/video/cs-fc-01-greetings-through-the-day-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "👋"
  },
  "id": "greetings-through-the-day",
  "title": "Greetings Through the Day",
  "fr": "Les salutations",
  "topics": [
   "Absolute Beginner",
   "Greetings and Introductions"
  ],
  "description": "Say hello, ask how someone is and say goodbye at any time of day.",
  "objectives": [
   "Greet people with bonjour, bonsoir and salut",
   "Ask and answer Ça va ?",
   "Say goodbye with au revoir, à demain and bonne nuit"
  ],
  "intro": "Marinette and Adrien meet in the morning, again in the evening, and then say goodbye. Read each line aloud, then cover the English to test yourself.",
  "dialogue": [
   {
    "scene": "In the morning"
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, Adrien !",
    "en": "Hello, Adrien!"
   },
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Ça va ?",
    "en": "Hello, Marinette! How are you?"
   },
   {
    "who": "Marinette",
    "fr": "Ça va bien, merci. Et toi ?",
    "en": "I'm fine, thanks. And you?"
   },
   {
    "who": "Adrien",
    "fr": "Ça va très bien !",
    "en": "I'm doing very well!"
   },
   {
    "scene": "In the evening"
   },
   {
    "who": "Adrien",
    "fr": "Bonsoir, Marinette !",
    "en": "Good evening, Marinette!"
   },
   {
    "who": "Marinette",
    "fr": "Bonsoir ! À demain ?",
    "en": "Good evening! See you tomorrow?"
   },
   {
    "who": "Adrien",
    "fr": "Oui, à demain. Bonne nuit !",
    "en": "Yes, see you tomorrow. Good night!"
   },
   {
    "who": "Marinette",
    "fr": "Bonne nuit, Adrien. Salut !",
    "en": "Good night, Adrien. Bye!"
   }
  ],
  "vocab": [
   {
    "fr": "bonsoir",
    "en": "good evening",
    "say": "bohn-SWAHR",
    "cat": "Greetings",
    "ex": "Bonsoir, madame !",
    "exEn": "Good evening, madam!"
   },
   {
    "fr": "salut",
    "en": "hi / bye (informal)",
    "say": "sah-LEW",
    "cat": "Greetings",
    "ex": "Salut, Adrien !",
    "exEn": "Hi, Adrien!"
   },
   {
    "fr": "ça va ?",
    "en": "how are you? / how's it going?",
    "say": "sah VAH",
    "cat": "Greetings",
    "ex": "Salut ! Ça va ?",
    "exEn": "Hi! How are you?"
   },
   {
    "fr": "ça va bien",
    "en": "I'm fine",
    "say": "sah vah BYAN",
    "cat": "Greetings",
    "ex": "Ça va bien, merci.",
    "exEn": "I'm fine, thanks."
   },
   {
    "fr": "et toi ?",
    "en": "and you? (to a friend)",
    "say": "ay TWAH",
    "cat": "Greetings",
    "ex": "Ça va bien. Et toi ?",
    "exEn": "I'm fine. And you?"
   },
   {
    "fr": "au revoir",
    "en": "goodbye",
    "say": "oh ruh-VWAHR",
    "cat": "Greetings",
    "ex": "Au revoir, madame !",
    "exEn": "Goodbye, madam!"
   },
   {
    "fr": "à demain",
    "en": "see you tomorrow",
    "say": "ah duh-MAN",
    "cat": "Greetings",
    "ex": "Merci, à demain !",
    "exEn": "Thanks, see you tomorrow!"
   },
   {
    "fr": "bonne nuit",
    "en": "good night",
    "say": "bun NWEE",
    "cat": "Greetings",
    "ex": "Bonne nuit, Marinette !",
    "exEn": "Good night, Marinette!"
   }
  ],
  "grammar": [
   {
    "title": "Bonjour, bonsoir or salut?",
    "body": "Say bonjour from morning until evening, then bonsoir. Salut is relaxed, means both “hi” and “bye”, and is for friends and family only. With a shopkeeper or someone older, use bonjour and au revoir. Bonne nuit is different: you say it only when someone is going to bed.",
    "examples": [
     {
      "fr": "Bonjour, madame !",
      "en": "Hello, madam!"
     },
     {
      "fr": "Salut, Adrien !",
      "en": "Hi, Adrien!"
     }
    ]
   },
   {
    "title": "Ça va ? — asking and answering",
    "body": "The same two words ask and answer: Ça va ? (How are you?) Ça va. (Fine.) Say more with ça va bien or ça va très bien, then hand the question back with et toi ?",
    "examples": [
     {
      "fr": "Ça va ? — Ça va bien, merci.",
      "en": "How are you? — I'm fine, thanks."
     },
     {
      "fr": "Et toi ?",
      "en": "And you?"
     }
    ]
   },
   {
    "title": "Toi or vous?",
    "body": "Toi goes with tu, the friendly “you”. To a stranger or an older person, say et vous ? instead. The rest of the sentence stays the same.",
    "examples": [
     {
      "fr": "Et toi ?",
      "en": "And you? (friend)"
     },
     {
      "fr": "Et vous ?",
      "en": "And you? (polite)"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "You arrive at a friend's house at 8 pm. What do you say?",
    "options": [
     "Bonsoir !",
     "Bonne nuit !",
     "Au revoir !"
    ],
    "answer": "Bonsoir !",
    "explain": "Bonsoir is “good evening”. Bonne nuit is only for going to bed."
   },
   {
    "type": "mc",
    "q": "What does “Ça va ?” mean?",
    "options": [
     "Where are you?",
     "How are you?",
     "What's your name?"
    ],
    "answer": "How are you?",
    "explain": "Ça va ? asks how someone is."
   },
   {
    "type": "fill",
    "q": "Complete: Au ___, Adrien !",
    "hint": "“goodbye” — au re…",
    "answer": "revoir",
    "explain": "Au revoir means goodbye."
   },
   {
    "type": "mc",
    "q": "Which greeting is informal and works for both hello and goodbye?",
    "options": [
     "Bonsoir",
     "Au revoir",
     "Salut",
     "Bonne nuit"
    ],
    "answer": "Salut",
    "explain": "Salut is for friends: it means both hi and bye."
   },
   {
    "type": "mc",
    "q": "What does “À demain” mean?",
    "options": [
     "See you soon",
     "Good night",
     "Good morning",
     "See you tomorrow"
    ],
    "answer": "See you tomorrow",
    "explain": "Demain means tomorrow."
   },
   {
    "type": "fill",
    "q": "Complete: Ça va très ___, merci.",
    "hint": "“well”",
    "answer": "bien",
    "explain": "Ça va très bien = I'm doing very well."
   }
  ]
 },
 {
  "course": "first-conversations",
  "number": 2,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/cs-fc-02-introducing-yourself-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/cs-fc-02-introducing-yourself-v2.thumbnail.png",
   "vtt": "assets/video/cs-fc-02-introducing-yourself-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🙋"
  },
  "id": "introducing-yourself",
  "title": "Introducing Yourself",
  "fr": "Se présenter",
  "topics": [
   "Absolute Beginner",
   "Greetings and Introductions"
  ],
  "description": "Say your name, where you live and where you come from, and ask a new friend the same questions.",
  "objectives": [
   "Ask and say a name with Comment tu t'appelles ?",
   "Say where you live with J'habite à…",
   "Say where you are from with Je viens de… and speak about languages"
  ],
  "intro": "Adrien and Marinette are meeting properly for the first time. You will hear the questions everyone asks at a first meeting.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Salut ! Comment tu t'appelles ?",
    "en": "Hi! What's your name?"
   },
   {
    "who": "Marinette",
    "fr": "Je m'appelle Marinette. Et toi ?",
    "en": "My name is Marinette. And you?"
   },
   {
    "who": "Adrien",
    "fr": "Moi, c'est Adrien. Tu es française ?",
    "en": "Me, I'm Adrien. Are you French?"
   },
   {
    "who": "Marinette",
    "fr": "Oui, je suis française. J'habite à Paris.",
    "en": "Yes, I'm French. I live in Paris."
   },
   {
    "who": "Marinette",
    "fr": "Et toi ? Tu viens d'où ?",
    "en": "And you? Where are you from?"
   },
   {
    "who": "Adrien",
    "fr": "Je viens du Canada, mais j'habite à Lyon.",
    "en": "I come from Canada, but I live in Lyon."
   },
   {
    "who": "Marinette",
    "fr": "Tu parles anglais ?",
    "en": "Do you speak English?"
   },
   {
    "who": "Adrien",
    "fr": "Oui ! Je parle anglais et français.",
    "en": "Yes! I speak English and French."
   },
   {
    "who": "Marinette",
    "fr": "Moi, je parle français et un peu anglais.",
    "en": "Me, I speak French and a little English."
   }
  ],
  "vocab": [
   {
    "fr": "comment tu t'appelles ?",
    "en": "what's your name? (to a friend)",
    "say": "koh-mahn tew tah-PEL",
    "cat": "Introductions",
    "ex": "Salut ! Comment tu t'appelles ?",
    "exEn": "Hi! What's your name?"
   },
   {
    "fr": "moi, c'est…",
    "en": "me, I'm… / I'm…",
    "say": "mwah SEH",
    "cat": "Introductions",
    "ex": "Moi, c'est Adrien.",
    "exEn": "I'm Adrien."
   },
   {
    "fr": "je suis français / française",
    "en": "I am French (man / woman)",
    "say": "zhuh swee frahn-SEH / frahn-SEHZ",
    "cat": "Introductions",
    "ex": "Je suis française.",
    "exEn": "I am French."
   },
   {
    "fr": "j'habite à…",
    "en": "I live in…",
    "say": "zhah-BEET ah",
    "cat": "Introductions",
    "ex": "J'habite à Paris.",
    "exEn": "I live in Paris."
   },
   {
    "fr": "tu viens d'où ?",
    "en": "where are you from? (to a friend)",
    "say": "tew VYAN doo",
    "cat": "Introductions",
    "ex": "Tu viens d'où, Adrien ?",
    "exEn": "Where are you from, Adrien?"
   },
   {
    "fr": "je viens de…",
    "en": "I come from…",
    "say": "zhuh VYAN duh",
    "cat": "Introductions",
    "ex": "Je viens de Montréal.",
    "exEn": "I come from Montreal."
   },
   {
    "fr": "je parle",
    "en": "I speak",
    "say": "zhuh PARL",
    "cat": "Common Verbs",
    "ex": "Je parle français.",
    "exEn": "I speak French."
   },
   {
    "fr": "un peu",
    "en": "a little",
    "say": "uhn PUH",
    "cat": "Everyday Expressions",
    "ex": "Je parle un peu anglais.",
    "exEn": "I speak a little English."
   }
  ],
  "grammar": [
   {
    "title": "Je suis + nationality",
    "body": "Nationalities are adjectives. For a woman add an -e. Français becomes française, canadien becomes canadienne. The masculine and feminine often sound different here, because the final consonant is pronounced in the feminine.",
    "examples": [
     {
      "fr": "Je suis français.",
      "en": "I am French. (a man)"
     },
     {
      "fr": "Je suis française.",
      "en": "I am French. (a woman)"
     },
     {
      "fr": "Je suis canadienne.",
      "en": "I am Canadian. (a woman)"
     }
    ]
   },
   {
    "title": "J'habite à… and je viens de…",
    "body": "Use à with a city to say where you live (J'habite à Lyon) and de with a city to say where you come from (Je viens de Paris). Countries have a gender: with a feminine one use de (Je viens de France); with a masculine one de + le becomes du (Je viens du Canada).",
    "examples": [
     {
      "fr": "J'habite à Lyon.",
      "en": "I live in Lyon."
     },
     {
      "fr": "Je viens de Paris.",
      "en": "I come from Paris."
     },
     {
      "fr": "Je viens du Canada.",
      "en": "I come from Canada."
     }
    ]
   },
   {
    "title": "Je parle + language",
    "body": "Use je parle with the name of a language, with no word for “the”. Add un peu to be modest.",
    "examples": [
     {
      "fr": "Je parle français.",
      "en": "I speak French."
     },
     {
      "fr": "Je parle un peu anglais.",
      "en": "I speak a little English."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "How do you ask a friend their name?",
    "options": [
     "Tu viens d'où ?",
     "Comment tu t'appelles ?",
     "Tu parles anglais ?"
    ],
    "answer": "Comment tu t'appelles ?",
    "explain": "Comment tu t'appelles ? literally asks how you call yourself."
   },
   {
    "type": "fill",
    "q": "Complete: J'___ à Paris.",
    "hint": "“I live”",
    "answer": "habite",
    "explain": "J'habite à Paris = I live in Paris."
   },
   {
    "type": "mc",
    "q": "Marinette is a woman. How does she say she is French?",
    "options": [
     "Je suis français",
     "Je suis habite",
     "Je suis française"
    ],
    "answer": "Je suis française",
    "explain": "Add -e for a woman: française."
   },
   {
    "type": "mc",
    "q": "What does “Tu viens d'où ?” mean?",
    "options": [
     "Where are you from?",
     "Where do you live?",
     "What is your name?"
    ],
    "answer": "Where are you from?",
    "explain": "D'où means “from where”."
   },
   {
    "type": "fill",
    "q": "Complete: Je ___ du Canada.",
    "hint": "“I come”",
    "answer": "viens",
    "explain": "Je viens du Canada = I come from Canada."
   },
   {
    "type": "mc",
    "q": "What does “Je parle un peu anglais” mean?",
    "options": [
     "I speak English well",
     "I speak a little English",
     "I don't speak English"
    ],
    "answer": "I speak a little English",
    "explain": "Un peu means a little."
   }
  ]
 },
 {
  "course": "first-conversations",
  "number": 3,
  "id": "numbers-and-prices",
  "title": "Numbers and Prices",
  "fr": "Les nombres et les prix",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Absolute Beginner",
   "Numbers and Time",
   "Everyday French"
  ],
  "description": "Count from zero to twenty and ask how much something costs at a market stall.",
  "objectives": [
   "Count from 0 to 20 in French",
   "Ask the price with C'est combien ?",
   "Buy fruit and say Je prends…"
  ],
  "art": {
   "emoji": "🔢"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "first-conversations",
  "number": 4,
  "id": "ordering-at-the-cafe",
  "title": "Ordering at the Café",
  "fr": "Commander au café",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Absolute Beginner",
   "Food and Cafés",
   "Everyday French"
  ],
  "description": "Order drinks and a snack politely and ask for the bill.",
  "objectives": [
   "Order politely with Je voudrais…",
   "Use vous with a waiter",
   "Ask for the bill with L'addition, s'il vous plaît"
  ],
  "art": {
   "emoji": "☕"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "first-conversations",
  "number": 5,
  "id": "asking-for-directions",
  "title": "Asking for Directions",
  "fr": "Demander son chemin",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Absolute Beginner",
   "Travel French",
   "Everyday French"
  ],
  "description": "Ask where a place is and understand left, right and straight ahead.",
  "objectives": [
   "Get attention politely with Excusez-moi",
   "Ask Où est… ?",
   "Understand tout droit, à gauche and à droite"
  ],
  "art": {
   "emoji": "🧭"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "first-conversations",
  "number": 6,
  "id": "family-and-friends",
  "title": "Family and Friends",
  "fr": "La famille et les amis",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Absolute Beginner",
   "Greetings and Introductions",
   "Family"
  ],
  "description": "Talk about your family, say how many brothers and sisters you have and use mon, ma and mes.",
  "objectives": [
   "Name the main family members",
   "Say J'ai un frère / une sœur",
   "Use mon, ma and mes for “my”"
  ],
  "art": {
   "emoji": "👨‍👩‍👧"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "first-conversations",
  "number": 7,
  "id": "buying-a-train-ticket",
  "title": "Buying a Train Ticket",
  "fr": "Acheter un billet de train",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Absolute Beginner",
   "Travel French",
   "Everyday French"
  ],
  "description": "Buy a one-way or return train ticket and ask which platform the train leaves from.",
  "objectives": [
   "Ask for a ticket with Je voudrais un billet pour…",
   "Tell aller simple from aller-retour",
   "Ask about the day, the time and the platform"
  ],
  "art": {
   "emoji": "🚆"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-sounds-starter",
  "number": 1,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fs-01-accents-and-the-alphabet-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fs-01-accents-and-the-alphabet-v2.thumbnail.png",
   "vtt": "assets/video/fs-01-accents-and-the-alphabet-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🔤"
  },
  "topics": [
   "Absolute Beginner",
   "Vocabulary",
   "Listening and Conversation"
  ],
  "id": "accents-and-the-alphabet",
  "title": "Accents and the Alphabet",
  "fr": "Les accents et l'alphabet",
  "description": "Learn the letter names, spell your name aloud and recognise the five French accents.",
  "objectives": [
   "Say the French letter names and spell a word",
   "Ask Comment ça s'écrit ?",
   "Recognise é, è, ê, ç and ë"
  ],
  "intro": "Marinette asks Adrien to spell his name. Spelling aloud is useful at hotels, on the phone and at the doctor's.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "Comment ça s'écrit, Adrien ?",
    "en": "How do you spell that, Adrien?"
   },
   {
    "who": "Adrien",
    "fr": "A, D, R, I, E, N.",
    "en": "A, D, R, I, E, N."
   },
   {
    "who": "Marinette",
    "fr": "Et ton nom de famille ?",
    "en": "And your surname?"
   },
   {
    "who": "Adrien",
    "fr": "Martin. M, A, R, T, I, N.",
    "en": "Martin. M, A, R, T, I, N."
   },
   {
    "who": "Adrien",
    "fr": "Et toi ? Comment ça s'écrit, Marinette ?",
    "en": "And you? How do you spell Marinette?"
   },
   {
    "who": "Marinette",
    "fr": "M, A, R, I, N, E, T, T, E. Il y a deux T.",
    "en": "M, A, R, I, N, E, T, T, E. There are two Ts."
   },
   {
    "who": "Adrien",
    "fr": "Il y a un accent ?",
    "en": "Is there an accent?"
   },
   {
    "who": "Marinette",
    "fr": "Non. Mais « café » s'écrit avec un é : un accent aigu.",
    "en": "No. But “café” is written with an é: an acute accent."
   }
  ],
  "vocab": [
   {
    "fr": "comment ça s'écrit ?",
    "en": "how do you spell that?",
    "say": "koh-mahn sah say-KREE",
    "cat": "Sounds & Spelling",
    "ex": "Comment ça s'écrit, Adrien ?",
    "exEn": "How do you spell that, Adrien?"
   },
   {
    "fr": "une lettre",
    "en": "a letter",
    "say": "ewn LEH-truh",
    "cat": "Sounds & Spelling",
    "ex": "Il y a six lettres.",
    "exEn": "There are six letters."
   },
   {
    "fr": "l'alphabet",
    "en": "the alphabet",
    "say": "lahl-fah-BEH",
    "cat": "Sounds & Spelling",
    "ex": "L'alphabet a vingt-six lettres.",
    "exEn": "The alphabet has twenty-six letters."
   },
   {
    "fr": "un accent aigu (é)",
    "en": "an acute accent",
    "say": "uhn ahk-SAHN eh-GEW",
    "cat": "Sounds & Spelling",
    "ex": "Café s'écrit avec un accent aigu.",
    "exEn": "Café is written with an acute accent."
   },
   {
    "fr": "un accent grave (è, à)",
    "en": "a grave accent",
    "say": "uhn ahk-SAHN GRAHV",
    "cat": "Sounds & Spelling",
    "ex": "Très a un accent grave.",
    "exEn": "Très has a grave accent."
   },
   {
    "fr": "un accent circonflexe (ê)",
    "en": "a circumflex accent",
    "say": "uhn ahk-SAHN seer-kohn-FLEX",
    "cat": "Sounds & Spelling",
    "ex": "Fête a un accent circonflexe.",
    "exEn": "Fête has a circumflex accent."
   },
   {
    "fr": "une cédille (ç)",
    "en": "a cedilla",
    "say": "ewn say-DEEY",
    "cat": "Sounds & Spelling",
    "ex": "Garçon s'écrit avec une cédille.",
    "exEn": "Garçon is written with a cedilla."
   },
   {
    "fr": "un nom de famille",
    "en": "a surname",
    "say": "uhn nohm duh fah-MEEY",
    "cat": "Introductions",
    "ex": "Mon nom de famille est Martin.",
    "exEn": "My surname is Martin."
   }
  ],
  "grammar": [
   {
    "title": "The French letter names",
    "body": "A (ah), B (bay), C (say), D (day), E (uh), F (eff), G (zhay), H (ash), I (ee), J (zhee), K (kah), L (ell), M (emm), N (enn), O (oh), P (pay), Q (kew), R (air), S (ess), T (tay), U (ew), V (vay), W (doo-bluh-VAY), X (eeks), Y (ee-GREK), Z (zed). Practise by spelling your own name.",
    "examples": [
     {
      "fr": "A, D, R, I, E, N",
      "en": "ah, day, air, ee, uh, enn"
     }
    ]
   },
   {
    "title": "What accents do",
    "body": "Accents change how a letter sounds. É sounds like “ay” (café). È and ê sound like “eh” (très, fête). Ç sounds like “s” before a, o or u (garçon). The accent on à only separates words: a (has) and à (to) sound the same, as do ou (or) and où (where).",
    "examples": [
     {
      "fr": "un café",
      "en": "a coffee — say “kah-FAY”"
     },
     {
      "fr": "un garçon",
      "en": "a boy — say “gar-SOHN”"
     }
    ]
   },
   {
    "title": "Double letters",
    "body": "When spelling, say deux before a double letter: deux T. The doubled consonant is still pronounced just once in normal speech.",
    "examples": [
     {
      "fr": "Il y a deux T.",
      "en": "There are two Ts."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which symbol is a “cédille”?",
    "options": [
     "ç",
     "é",
     "ë",
     "ê"
    ],
    "answer": "ç",
    "explain": "The cedilla is the small hook under the c."
   },
   {
    "type": "mc",
    "q": "How is “é” pronounced?",
    "options": [
     "Like “ee” in “see”",
     "Like “uh” in “cut”",
     "Like “ay” in “day”"
    ],
    "answer": "Like “ay” in “day”",
    "explain": "É is a closed “ay” sound."
   },
   {
    "type": "fill",
    "q": "Complete: Comment ça s'___ ?",
    "hint": "“is written”",
    "answer": "écrit",
    "explain": "Comment ça s'écrit ? = How do you spell that?"
   },
   {
    "type": "mc",
    "q": "The letter ç sounds like…",
    "options": [
     "k",
     "ch",
     "s",
     "z"
    ],
    "answer": "s",
    "explain": "Garçon is “gar-SOHN”."
   },
   {
    "type": "mc",
    "q": "What does “Il y a deux T” mean?",
    "options": [
     "It has two accents",
     "There are two Ts",
     "It has two letters"
    ],
    "answer": "There are two Ts",
    "explain": "Deux T = two Ts."
   }
  ]
 },
 {
  "course": "french-sounds-starter",
  "number": 2,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fs-02-silent-letters-and-liaison-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fs-02-silent-letters-and-liaison-v2.thumbnail.png",
   "vtt": "assets/video/fs-02-silent-letters-and-liaison-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🤫"
  },
  "topics": [
   "Absolute Beginner",
   "Vocabulary",
   "Listening and Conversation"
  ],
  "id": "silent-letters-and-liaison",
  "title": "Silent Letters and Liaison",
  "fr": "Les lettres muettes et la liaison",
  "description": "Learn why many final letters are silent and how liaison links words together.",
  "objectives": [
   "Know that most final consonants are silent",
   "Remember the exceptions: c, r, f, l",
   "Hear liaison in les amis and vous avez"
  ],
  "intro": "Three friends arrive at a restaurant. Their short conversation is full of silent letters and liaison.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "Bonjour ! Vous êtes combien ?",
    "en": "Hello! How many are you?"
   },
   {
    "who": "Adrien",
    "fr": "Nous sommes trois amis.",
    "en": "There are three of us friends."
   },
   {
    "who": "Marinette",
    "fr": "Entrez, les amis ! Il y a une table ici.",
    "en": "Come in, friends! There's a table here."
   },
   {
    "who": "Adrien",
    "fr": "Merci. Nous avons très faim !",
    "en": "Thanks. We're very hungry!"
   },
   {
    "who": "Marinette",
    "fr": "Vous avez de la chance. La cuisine est ouverte.",
    "en": "You're lucky. The kitchen is open."
   }
  ],
  "vocab": [
   {
    "fr": "les amis",
    "en": "the friends",
    "say": "lay zah-MEE",
    "cat": "Sounds & Spelling",
    "ex": "Entrez, les amis !",
    "exEn": "Come in, friends!"
   },
   {
    "fr": "trois amis",
    "en": "three friends",
    "say": "trwah zah-MEE",
    "cat": "Sounds & Spelling",
    "ex": "Nous sommes trois amis.",
    "exEn": "There are three of us friends."
   },
   {
    "fr": "vous avez",
    "en": "you have",
    "say": "voo zah-VAY",
    "cat": "Common Verbs",
    "ex": "Vous avez de la chance.",
    "exEn": "You're lucky."
   },
   {
    "fr": "nous avons",
    "en": "we have",
    "say": "noo zah-VOHN",
    "cat": "Common Verbs",
    "ex": "Nous avons très faim.",
    "exEn": "We're very hungry."
   },
   {
    "fr": "petit",
    "en": "small",
    "say": "puh-TEE",
    "cat": "Sounds & Spelling",
    "ex": "Un petit café, s'il vous plaît.",
    "exEn": "A small coffee, please."
   },
   {
    "fr": "beaucoup",
    "en": "a lot / very much",
    "say": "boh-KOO",
    "cat": "Everyday Expressions",
    "ex": "Merci beaucoup !",
    "exEn": "Thank you very much!"
   },
   {
    "fr": "très",
    "en": "very",
    "say": "TREH",
    "cat": "Everyday Expressions",
    "ex": "C'est très bon !",
    "exEn": "It's very good!"
   },
   {
    "fr": "un hôtel",
    "en": "a hotel",
    "say": "uhn oh-TEL",
    "cat": "Travel",
    "ex": "Il y a un hôtel ici.",
    "exEn": "There is a hotel here."
   }
  ],
  "grammar": [
   {
    "title": "Final consonants are usually silent",
    "body": "In French the last consonant of a word is often not pronounced: petit, grand, beaucoup, très, vous, trop. Read the word without that last letter and you are usually right.",
    "examples": [
     {
      "fr": "petit",
      "en": "say “puh-TEE”, not “puh-TEET”"
     },
     {
      "fr": "très",
      "en": "say “TREH”"
     }
    ]
   },
   {
    "title": "The exceptions: c, r, f, l",
    "body": "The letters in the word CaReFuL are often pronounced at the end of a word: sac, bonjour, neuf, hôtel. This is a handy rule of thumb, not a law, so keep listening to real French.",
    "examples": [
     {
      "fr": "bonjour",
      "en": "the r is pronounced"
     },
     {
      "fr": "un hôtel",
      "en": "the l is pronounced"
     }
    ]
   },
   {
    "title": "Liaison",
    "body": "A silent final consonant can come back when the next word starts with a vowel sound. That link is called liaison: s and x sound like z (les amis), n stays n (un ami) and t stays t (petit ami). One trap: never link after et (and).",
    "examples": [
     {
      "fr": "les amis",
      "en": "lay zah-MEE"
     },
     {
      "fr": "vous avez",
      "en": "voo zah-VAY"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Is the final t in “petit” pronounced?",
    "options": [
     "Yes, always",
     "Only before a vowel",
     "No, it is silent"
    ],
    "answer": "No, it is silent",
    "explain": "Petit is “puh-TEE”."
   },
   {
    "type": "mc",
    "q": "Which word ends with a pronounced consonant?",
    "options": [
     "petit",
     "bonjour",
     "très",
     "beaucoup"
    ],
    "answer": "bonjour",
    "explain": "R is one of the CaReFuL letters."
   },
   {
    "type": "mc",
    "q": "Which letters are easy to remember with the word CaReFuL?",
    "options": [
     "a, e, i, o",
     "c, r, f, l",
     "b, d, p, t"
    ],
    "answer": "c, r, f, l",
    "explain": "Final c, r, f and l are often pronounced."
   },
   {
    "type": "fill",
    "q": "In “vous avez”, the s sounds like the letter ___.",
    "hint": "a buzzing sound",
    "answer": "z",
    "explain": "Liaison turns s into z: voo-zah-VAY."
   },
   {
    "type": "mc",
    "q": "Liaison happens before…",
    "options": [
     "any word",
     "a word that starts with c",
     "a word that starts with a vowel sound"
    ],
    "answer": "a word that starts with a vowel sound",
    "explain": "The silent consonant comes back before a vowel sound."
   }
  ]
 },
 {
  "course": "french-sounds-starter",
  "number": 3,
  "id": "nasal-vowels",
  "title": "Nasal Vowels",
  "fr": "Les voyelles nasales",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Absolute Beginner",
   "Vocabulary",
   "Listening and Conversation"
  ],
  "description": "Master the three nasal vowel sounds you hear in pain, bon and enfant.",
  "objectives": [
   "Explain what a nasal vowel is",
   "Say an/en, on and in/ain correctly",
   "Tell bon from bonne"
  ],
  "art": {
   "emoji": "👃"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-sounds-starter",
  "number": 4,
  "id": "the-french-u-and-r",
  "title": "The French U and R",
  "fr": "Le u et le r",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Absolute Beginner",
   "Vocabulary",
   "Listening and Conversation"
  ],
  "description": "Practise two sounds that English does not have: the French u and the French r.",
  "objectives": [
   "Tell u (tu) from ou (tout)",
   "Make the French r at the back of the throat",
   "Use the commands écoute, dis and répète"
  ],
  "art": {
   "emoji": "👄"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-sounds-starter",
  "number": 5,
  "id": "reading-signs-and-menus",
  "title": "Reading Signs and Menus",
  "fr": "Lire les panneaux et les menus",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Absolute Beginner",
   "Vocabulary",
   "Listening and Conversation"
  ],
  "description": "Use everything you know about French sounds to read signs and a short menu.",
  "objectives": [
   "Read ouvert, fermé, poussez, tirez and sortie",
   "Read a short menu aloud",
   "Apply the spelling rules from this course"
  ],
  "art": {
   "emoji": "🪧"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-sounds-starter",
  "number": 6,
  "id": "vowel-combinations",
  "title": "Letter Teams: oi, au, eu and ai",
  "fr": "Les groupes de lettres",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Absolute Beginner",
   "Vocabulary",
   "Listening and Conversation"
  ],
  "description": "Learn the vowel teams that appear in nearly every French word: oi, ai, au, eau, eu and ou.",
  "objectives": [
   "Read oi as “wah”",
   "Read au and eau as “oh”",
   "Tell eu from ai and ou"
  ],
  "art": {
   "emoji": "🔠"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-sounds-starter",
  "number": 7,
  "id": "rhythm-and-questions",
  "title": "French Rhythm and Questions",
  "fr": "Le rythme et les questions",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Absolute Beginner",
   "Vocabulary",
   "Listening and Conversation"
  ],
  "description": "Speak with an even French rhythm and turn a sentence into a question with your voice.",
  "objectives": [
   "Say each syllable evenly",
   "Raise your voice for yes / no questions",
   "Use est-ce que to ask a question"
  ],
  "art": {
   "emoji": "🎵"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "everyday-french",
  "number": 1,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 7,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/ef-01-days-and-today-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/ef-01-days-and-today-v2.thumbnail.png",
   "vtt": "assets/video/ef-01-days-and-today-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📅"
  },
  "topics": [
   "Everyday French",
   "Numbers and Time",
   "Listening and Conversation"
  ],
  "id": "days-and-today",
  "title": "Days of the Week",
  "fr": "Les jours de la semaine",
  "description": "Name the seven days and say today, tomorrow and yesterday.",
  "objectives": [
   "Say the seven days of the week",
   "Ask Quel jour sommes-nous ?",
   "Use aujourd'hui, demain and hier"
  ],
  "intro": "Adrien and Marinette check what day it is and talk about the weekend.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Quel jour sommes-nous aujourd'hui ?",
    "en": "What day is it today?"
   },
   {
    "who": "Marinette",
    "fr": "Nous sommes jeudi.",
    "en": "It's Thursday."
   },
   {
    "who": "Adrien",
    "fr": "Et demain ?",
    "en": "And tomorrow?"
   },
   {
    "who": "Marinette",
    "fr": "Demain, c'est vendredi. Hier, c'était mercredi.",
    "en": "Tomorrow is Friday. Yesterday was Wednesday."
   },
   {
    "who": "Adrien",
    "fr": "Tu travailles le samedi ?",
    "en": "Do you work on Saturdays?"
   },
   {
    "who": "Marinette",
    "fr": "Non, le samedi, je ne travaille pas.",
    "en": "No, on Saturdays I don't work."
   },
   {
    "who": "Adrien",
    "fr": "Et le dimanche ?",
    "en": "And on Sundays?"
   },
   {
    "who": "Marinette",
    "fr": "Le dimanche, je dors !",
    "en": "On Sundays I sleep!"
   }
  ],
  "vocab": [
   {
    "fr": "lundi",
    "en": "Monday",
    "say": "luhn-DEE",
    "cat": "Time & Days",
    "ex": "Lundi, je travaille.",
    "exEn": "On Monday I work."
   },
   {
    "fr": "mardi",
    "en": "Tuesday",
    "say": "mar-DEE",
    "cat": "Time & Days",
    "ex": "Mardi, j'ai un cours.",
    "exEn": "On Tuesday I have a class."
   },
   {
    "fr": "mercredi",
    "en": "Wednesday",
    "say": "mehr-kruh-DEE",
    "cat": "Time & Days",
    "ex": "Hier, c'était mercredi.",
    "exEn": "Yesterday was Wednesday."
   },
   {
    "fr": "jeudi",
    "en": "Thursday",
    "say": "zhuh-DEE",
    "cat": "Time & Days",
    "ex": "Nous sommes jeudi.",
    "exEn": "It's Thursday."
   },
   {
    "fr": "vendredi",
    "en": "Friday",
    "say": "vahn-druh-DEE",
    "cat": "Time & Days",
    "ex": "Demain, c'est vendredi.",
    "exEn": "Tomorrow is Friday."
   },
   {
    "fr": "samedi",
    "en": "Saturday",
    "say": "sahm-DEE",
    "cat": "Time & Days",
    "ex": "Samedi, on va au cinéma.",
    "exEn": "On Saturday we're going to the cinema."
   },
   {
    "fr": "dimanche",
    "en": "Sunday",
    "say": "dee-MAHNSH",
    "cat": "Time & Days",
    "ex": "Le dimanche, je dors.",
    "exEn": "On Sundays I sleep."
   },
   {
    "fr": "aujourd'hui",
    "en": "today",
    "say": "oh-zhoor-DWEE",
    "cat": "Time & Days",
    "ex": "Aujourd'hui, c'est jeudi.",
    "exEn": "Today is Thursday."
   },
   {
    "fr": "demain",
    "en": "tomorrow",
    "say": "duh-MAN",
    "cat": "Time & Days",
    "ex": "À demain !",
    "exEn": "See you tomorrow!"
   },
   {
    "fr": "hier",
    "en": "yesterday",
    "say": "YEHR",
    "cat": "Time & Days",
    "ex": "Hier, j'étais à Paris.",
    "exEn": "Yesterday I was in Paris."
   }
  ],
  "grammar": [
   {
    "title": "No capital letters",
    "body": "Days of the week are masculine and are written with a small letter in French: lundi, mardi, jeudi. The week starts on Monday on French calendars.",
    "examples": [
     {
      "fr": "lundi, mardi, mercredi",
      "en": "Monday, Tuesday, Wednesday"
     }
    ]
   },
   {
    "title": "Samedi or le samedi?",
    "body": "A day on its own means this coming day: samedi, on va au cinéma (this Saturday). With le it means every week: le samedi, je dors (on Saturdays).",
    "examples": [
     {
      "fr": "Samedi, je travaille.",
      "en": "This Saturday I'm working."
     },
     {
      "fr": "Le samedi, je ne travaille pas.",
      "en": "On Saturdays I don't work."
     }
    ]
   },
   {
    "title": "Quel jour sommes-nous ?",
    "body": "Ask Quel jour sommes-nous ? or Quel jour est-ce ? and answer Nous sommes + day, or simply C'est + day. Hier c'était means “yesterday it was”.",
    "examples": [
     {
      "fr": "Nous sommes jeudi.",
      "en": "It's Thursday."
     },
     {
      "fr": "Hier, c'était mercredi.",
      "en": "Yesterday was Wednesday."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which day is “jeudi”?",
    "options": [
     "Tuesday",
     "Thursday",
     "Friday",
     "Sunday"
    ],
    "answer": "Thursday",
    "explain": "Jeudi = Thursday."
   },
   {
    "type": "mc",
    "q": "What does “demain” mean?",
    "options": [
     "Today",
     "Tomorrow",
     "Yesterday"
    ],
    "answer": "Tomorrow",
    "explain": "Demain = tomorrow."
   },
   {
    "type": "fill",
    "q": "Complete: ___, c'était mercredi.",
    "hint": "“yesterday”",
    "answer": "hier",
    "explain": "Hier = yesterday."
   },
   {
    "type": "mc",
    "q": "What does “Le samedi, je dors” mean?",
    "options": [
     "This Saturday I'm sleeping",
     "I slept on Saturday",
     "On Saturdays I sleep"
    ],
    "answer": "On Saturdays I sleep",
    "explain": "Le + day means every week."
   },
   {
    "type": "mc",
    "q": "How are days of the week written in French?",
    "options": [
     "With a small letter",
     "With a capital letter",
     "Always in capitals"
    ],
    "answer": "With a small letter",
    "explain": "Lundi, mardi… are not capitalised."
   },
   {
    "type": "fill",
    "q": "Complete: Nous sommes ___. (today is Friday)",
    "hint": "the day before Saturday",
    "answer": "vendredi",
    "explain": "Nous sommes + day."
   }
  ]
 },
 {
  "course": "everyday-french",
  "number": 2,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/ef-02-telling-the-time-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/ef-02-telling-the-time-v2.thumbnail.png",
   "vtt": "assets/video/ef-02-telling-the-time-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "⏰"
  },
  "topics": [
   "Everyday French",
   "Numbers and Time",
   "Listening and Conversation"
  ],
  "id": "telling-the-time",
  "title": "Telling the Time",
  "fr": "Dire l'heure",
  "description": "Ask the time and say o'clock, half past, quarter past and quarter to.",
  "objectives": [
   "Ask Quelle heure est-il ?",
   "Say the time with Il est… heures",
   "Say et demie, et quart and moins le quart"
  ],
  "intro": "Marinette and Adrien are running late for the cinema, so the clock matters.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "Excuse-moi, tu as l'heure ?",
    "en": "Excuse me, do you have the time?"
   },
   {
    "who": "Adrien",
    "fr": "Oui, il est trois heures et demie.",
    "en": "Yes, it's half past three."
   },
   {
    "who": "Marinette",
    "fr": "Oh non ! Le film commence à quatre heures moins le quart !",
    "en": "Oh no! The film starts at quarter to four!"
   },
   {
    "who": "Adrien",
    "fr": "Pas de panique, on a encore un quart d'heure.",
    "en": "Don't panic, we still have a quarter of an hour."
   },
   {
    "who": "Marinette",
    "fr": "À quelle heure finit le film ?",
    "en": "What time does the film end?"
   },
   {
    "who": "Adrien",
    "fr": "À cinq heures et quart.",
    "en": "At quarter past five."
   },
   {
    "who": "Marinette",
    "fr": "Parfait. On mange à sept heures ?",
    "en": "Perfect. Shall we eat at seven?"
   },
   {
    "who": "Adrien",
    "fr": "Oui, à sept heures !",
    "en": "Yes, at seven!"
   }
  ],
  "vocab": [
   {
    "fr": "quelle heure est-il ?",
    "en": "what time is it?",
    "say": "kehl UHR eh-TEEL",
    "cat": "Time & Days",
    "ex": "Quelle heure est-il ?",
    "exEn": "What time is it?"
   },
   {
    "fr": "il est… heures",
    "en": "it is … o'clock",
    "say": "eel eh … UHR",
    "cat": "Time & Days",
    "ex": "Il est trois heures.",
    "exEn": "It's three o'clock."
   },
   {
    "fr": "et demie",
    "en": "and a half (half past)",
    "say": "ay duh-MEE",
    "cat": "Time & Days",
    "ex": "Il est trois heures et demie.",
    "exEn": "It's half past three."
   },
   {
    "fr": "et quart",
    "en": "and a quarter (quarter past)",
    "say": "ay KAR",
    "cat": "Time & Days",
    "ex": "Il est cinq heures et quart.",
    "exEn": "It's quarter past five."
   },
   {
    "fr": "moins le quart",
    "en": "minus a quarter (quarter to)",
    "say": "mwan luh KAR",
    "cat": "Time & Days",
    "ex": "Quatre heures moins le quart.",
    "exEn": "Quarter to four."
   },
   {
    "fr": "midi",
    "en": "noon",
    "say": "mee-DEE",
    "cat": "Time & Days",
    "ex": "On mange à midi.",
    "exEn": "We eat at noon."
   },
   {
    "fr": "minuit",
    "en": "midnight",
    "say": "mee-NWEE",
    "cat": "Time & Days",
    "ex": "Il est minuit.",
    "exEn": "It's midnight."
   },
   {
    "fr": "à quelle heure ?",
    "en": "at what time?",
    "say": "ah kehl UHR",
    "cat": "Time & Days",
    "ex": "À quelle heure est le film ?",
    "exEn": "What time is the film?"
   }
  ],
  "grammar": [
   {
    "title": "Il est + number + heure(s)",
    "body": "The time always starts with il est. Use heure for one o'clock (une heure) and heures for the rest. The h is silent, so there is liaison: trois heures sounds like “trwah-ZUHR”.",
    "examples": [
     {
      "fr": "Il est une heure.",
      "en": "It's one o'clock."
     },
     {
      "fr": "Il est sept heures.",
      "en": "It's seven o'clock."
     }
    ]
   },
   {
    "title": "Half, quarter and “to”",
    "body": "Add et demie for half past and et quart for quarter past. For quarter to, subtract: moins le quart. For minutes to the hour use moins cinq, moins dix. Midi and minuit take et demi without the final -e.",
    "examples": [
     {
      "fr": "Il est deux heures et demie.",
      "en": "It's half past two."
     },
     {
      "fr": "Il est trois heures moins le quart.",
      "en": "It's quarter to three."
     }
    ]
   },
   {
    "title": "À + time for “at”",
    "body": "To say when something happens, use à + the time: à sept heures, à midi, à quatre heures moins le quart.",
    "examples": [
     {
      "fr": "Le film est à huit heures.",
      "en": "The film is at eight o'clock."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What time is “Il est trois heures et demie”?",
    "options": [
     "3:15",
     "3:30",
     "2:30",
     "3:45"
    ],
    "answer": "3:30",
    "explain": "Et demie = half past."
   },
   {
    "type": "mc",
    "q": "What does “À quelle heure ?” ask?",
    "options": [
     "What day is it?",
     "How much is it?",
     "At what time?"
    ],
    "answer": "At what time?",
    "explain": "Heure = hour / time."
   },
   {
    "type": "fill",
    "q": "Complete: Il est quatre heures moins le ___.",
    "hint": "a quarter",
    "answer": "quart",
    "explain": "Moins le quart = quarter to."
   },
   {
    "type": "mc",
    "q": "“Midi” means…",
    "options": [
     "Noon",
     "Midnight",
     "Morning"
    ],
    "answer": "Noon",
    "explain": "Midi = 12 noon, minuit = midnight."
   },
   {
    "type": "fill",
    "q": "Complete: Il est une ___. (1 o'clock)",
    "hint": "singular for one o'clock",
    "answer": "heure",
    "explain": "Une heure for one o'clock."
   },
   {
    "type": "mc",
    "q": "What time is “quatre heures moins le quart”?",
    "options": [
     "3:45",
     "4:15",
     "4:45",
     "3:15"
    ],
    "answer": "3:45",
    "explain": "Quatre heures moins le quart = quarter to four."
   }
  ]
 },
 {
  "course": "everyday-french",
  "number": 3,
  "id": "likes-and-dislikes",
  "title": "Likes and Dislikes",
  "fr": "J'aime, je n'aime pas",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Everyday French",
   "Numbers and Time",
   "Listening and Conversation"
  ],
  "description": "Say what you like, love, prefer and dislike, and agree or disagree.",
  "objectives": [
   "Say J'aime, j'adore, je déteste and je préfère",
   "Make a sentence negative with ne … pas",
   "Say moi aussi and moi non plus"
  ],
  "art": {
   "emoji": "❤️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "everyday-french",
  "number": 4,
  "id": "making-plans",
  "title": "Making Plans",
  "fr": "Faire des projets",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Everyday French",
   "Numbers and Time",
   "Listening and Conversation"
  ],
  "description": "Invite a friend, agree a time and place and use the verb aller.",
  "objectives": [
   "Invite someone with Tu es libre ? and On va… ?",
   "Agree with D'accord and bonne idée",
   "Use aller: je vais, tu vas, on va"
  ],
  "art": {
   "emoji": "🎬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "everyday-french",
  "number": 5,
  "id": "asking-for-help",
  "title": "Asking for Help",
  "fr": "Demander de l'aide",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Everyday French",
   "Numbers and Time",
   "Listening and Conversation"
  ],
  "description": "Say you don't understand, ask someone to repeat or slow down and ask for help politely.",
  "objectives": [
   "Say Je ne comprends pas",
   "Ask Pouvez-vous répéter ? and Plus lentement, s'il vous plaît",
   "Ask Vous parlez anglais ?"
  ],
  "art": {
   "emoji": "🆘"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "everyday-french",
  "number": 6,
  "id": "weather-and-seasons",
  "title": "Weather and Seasons",
  "fr": "Le temps et les saisons",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Everyday French",
   "Numbers and Time",
   "Listening and Conversation"
  ],
  "description": "Talk about the weather and the four seasons, and learn the il fait… pattern.",
  "objectives": [
   "Ask Quel temps fait-il ?",
   "Say il fait beau, chaud, froid and il pleut",
   "Use au printemps, en été, en automne, en hiver"
  ],
  "art": {
   "emoji": "⛅"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "everyday-french",
  "number": 7,
  "id": "at-the-hotel",
  "title": "At the Hotel",
  "fr": "À l'hôtel",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Everyday French",
   "Numbers and Time",
   "Listening and Conversation"
  ],
  "description": "Check in at a hotel: give your name, ask about your room, breakfast and the floor.",
  "objectives": [
   "Say J'ai une réservation au nom de…",
   "Understand une chambre pour deux nuits",
   "Ask when breakfast is and say de … à …"
  ],
  "art": {
   "emoji": "🏨"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-grammar-starter",
  "number": 1,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fg-01-the-verb-etre-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fg-01-the-verb-etre-v2.thumbnail.png",
   "vtt": "assets/video/fg-01-the-verb-etre-v2.vtt",
   "uploaded": "2026-12-28",
   "note": "Animated grammar lesson with Marinette: the rules explained in English, a real conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🙋"
  },
  "topics": [
   "Beginner Grammar",
   "Everyday French",
   "Listening and Conversation"
  ],
  "id": "the-verb-etre",
  "title": "The Verb Être (to be)",
  "fr": "Le verbe être",
  "description": "Say who you are and what things are with je suis, tu es and il est.",
  "objectives": [
   "Use all six forms of être: je suis, tu es, il est, nous sommes, vous êtes, ils sont",
   "Describe people with être plus an adjective or a job",
   "Choose between tu and vous, and between c'est and il est"
  ],
  "intro": "Marinette and Adrien meet at a party. Marinette's brother and his friend Léa are across the room. Listen for every form of être.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "Salut Adrien ! Je suis contente de te voir.",
    "en": "Hi Adrien! I'm happy to see you."
   },
   {
    "who": "Adrien",
    "fr": "Moi aussi, je suis très content ! Vous êtes fatigués ?",
    "en": "Me too, I'm very happy! Are you (all) tired?"
   },
   {
    "who": "Marinette",
    "fr": "Nous sommes un peu fatigués, mais c'est une belle soirée.",
    "en": "We're a little tired, but it's a lovely evening."
   },
   {
    "who": "Adrien",
    "fr": "Qui est la fille avec ton frère ?",
    "en": "Who is the girl with your brother?"
   },
   {
    "who": "Marinette",
    "fr": "C'est Léa. Elle est étudiante. Elle est canadienne.",
    "en": "That's Léa. She's a student. She's Canadian."
   },
   {
    "who": "Adrien",
    "fr": "Et ton frère ? Il est étudiant aussi ?",
    "en": "And your brother? Is he a student too?"
   },
   {
    "who": "Marinette",
    "fr": "Non, il est professeur. Ils sont amis depuis l'école.",
    "en": "No, he's a teacher. They've been friends since school."
   },
   {
    "who": "Adrien",
    "fr": "Super ! Tu es prête ? On va leur dire bonjour.",
    "en": "Great! Are you ready? Let's go and say hello to them."
   }
  ],
  "vocab": [
   {
    "fr": "je suis",
    "en": "I am",
    "say": "zhuh SWEE",
    "cat": "Common Verbs",
    "ex": "Je suis français.",
    "exEn": "I am French."
   },
   {
    "fr": "tu es",
    "en": "you are (informal)",
    "say": "tew EH",
    "cat": "Common Verbs",
    "ex": "Tu es mon ami.",
    "exEn": "You are my friend."
   },
   {
    "fr": "il est / elle est",
    "en": "he is / she is",
    "say": "eel EH / ehl EH",
    "cat": "Common Verbs",
    "ex": "Elle est étudiante.",
    "exEn": "She is a student."
   },
   {
    "fr": "nous sommes",
    "en": "we are",
    "say": "noo SOM",
    "cat": "Common Verbs",
    "ex": "Nous sommes amis.",
    "exEn": "We are friends."
   },
   {
    "fr": "vous êtes",
    "en": "you are (formal or plural)",
    "say": "vooz EHT",
    "cat": "Common Verbs",
    "ex": "Vous êtes madame Dupont ?",
    "exEn": "Are you Mrs Dupont?"
   },
   {
    "fr": "ils sont / elles sont",
    "en": "they are",
    "say": "eel SOHN / ehl SOHN",
    "cat": "Common Verbs",
    "ex": "Ils sont de Paris.",
    "exEn": "They are from Paris."
   },
   {
    "fr": "content / contente",
    "en": "happy",
    "say": "kohn-TAHN / kohn-TAHNT",
    "cat": "Everyday Expressions",
    "ex": "Je suis contente de te voir.",
    "exEn": "I'm happy to see you."
   },
   {
    "fr": "fatigué / fatiguée",
    "en": "tired",
    "say": "fah-tee-GAY",
    "cat": "Everyday Expressions",
    "ex": "Nous sommes un peu fatigués.",
    "exEn": "We are a little tired."
   },
   {
    "fr": "étudiant / étudiante",
    "en": "student",
    "say": "ay-tew-dee-AHN / ay-tew-dee-AHNT",
    "cat": "Introductions",
    "ex": "Elle est étudiante.",
    "exEn": "She is a student."
   },
   {
    "fr": "canadien / canadienne",
    "en": "Canadian",
    "say": "kah-nah-dee-AN / kah-nah-dee-EN",
    "cat": "Introductions",
    "ex": "Elle est canadienne.",
    "exEn": "She is Canadian."
   }
  ],
  "grammar": [
   {
    "title": "Être in the present",
    "body": "Être means “to be”. It changes completely with the person, so learn each pair as one block: je suis, tu es, il / elle / on est, nous sommes, vous êtes, ils / elles sont. The last letter is normally silent, so es and est sound the same. In everyday speech, on often replaces nous for “we” and takes the same form as il.",
    "examples": [
     {
      "fr": "Je suis français.",
      "en": "I am French."
     },
     {
      "fr": "On est amis.",
      "en": "We are friends."
     }
    ]
   },
   {
    "title": "Tu or vous?",
    "body": "Both mean “you”. Use tu for one person you are close to, or a child. Use vous for one person you do not know well, and for any group. If you are not sure, start with vous. The verb changes with it: tu es, but vous êtes.",
    "examples": [
     {
      "fr": "Tu es mon ami.",
      "en": "You are my friend."
     },
     {
      "fr": "Vous êtes madame Dupont ?",
      "en": "Are you Mrs Dupont?"
     }
    ]
   },
   {
    "title": "C'est or il est?",
    "body": "Look at what comes next. A noun with a little word before it (un, une, le, la, mon…), or a name, takes c'est: C'est un café. C'est mon ami. An adjective, or a job or nationality with no article, takes il est / elle est: Il est grand. Elle est étudiante. To react to a situation, use c'est + adjective: C'est super !",
    "examples": [
     {
      "fr": "C'est mon ami.",
      "en": "He is my friend."
     },
     {
      "fr": "Elle est étudiante.",
      "en": "She is a student."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does “je suis” mean?",
    "options": [
     "I have",
     "I am",
     "I go"
    ],
    "answer": "I am",
    "explain": "Je suis = I am."
   },
   {
    "type": "mc",
    "q": "Which form of être goes with “nous”?",
    "options": [
     "êtes",
     "sont",
     "sommes"
    ],
    "answer": "sommes",
    "explain": "Nous sommes = we are."
   },
   {
    "type": "fill",
    "q": "Complete: Vous ___ fatigués ? (are)",
    "hint": "the form for vous",
    "answer": "êtes",
    "explain": "Vous êtes = you are (formal or plural)."
   },
   {
    "type": "mc",
    "q": "How do you say “She is a student”?",
    "options": [
     "Elle est étudiante.",
     "Elle suis étudiante.",
     "Elle es étudiante."
    ],
    "answer": "Elle est étudiante.",
    "explain": "Elle goes with est."
   },
   {
    "type": "fill",
    "q": "Complete: Ils ___ amis. (are)",
    "hint": "the form for ils",
    "answer": "sont",
    "explain": "Ils sont = they are."
   },
   {
    "type": "mc",
    "q": "Which sentence points something out?",
    "options": [
     "Il est un café.",
     "C'est un café.",
     "Elle est café."
    ],
    "answer": "C'est un café.",
    "explain": "Use c'est + article + noun to identify something."
   }
  ]
 },
 {
  "course": "french-grammar-starter",
  "number": 2,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fg-02-the-verb-avoir-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/fg-02-the-verb-avoir-v2.thumbnail.png",
   "vtt": "assets/video/fg-02-the-verb-avoir-v2.vtt",
   "uploaded": "2026-12-28",
   "note": "Animated grammar lesson with Marinette: the rules explained in English, a real conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🎒"
  },
  "topics": [
   "Beginner Grammar",
   "Everyday French",
   "Listening and Conversation"
  ],
  "id": "the-verb-avoir",
  "title": "The Verb Avoir (to have)",
  "fr": "Le verbe avoir",
  "description": "Say what you have, how old you are and how you feel with j'ai, tu as and il a.",
  "objectives": [
   "Use all six forms of avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont",
   "Say your age with avoir",
   "Use avoir faim, avoir soif, avoir chaud and avoir froid"
  ],
  "intro": "Adrien and Marinette look through family photos. Listen for avoir, and for how French says your age.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "Tu as des frères et sœurs, Adrien ?",
    "en": "Do you have any brothers and sisters, Adrien?"
   },
   {
    "who": "Adrien",
    "fr": "J'ai un frère et deux sœurs. Mon frère a vingt ans.",
    "en": "I have a brother and two sisters. My brother is twenty."
   },
   {
    "who": "Marinette",
    "fr": "Quel âge as-tu ?",
    "en": "How old are you?"
   },
   {
    "who": "Adrien",
    "fr": "J'ai vingt-deux ans. Et toi ?",
    "en": "I'm twenty-two. And you?"
   },
   {
    "who": "Marinette",
    "fr": "J'ai vingt et un ans. Nous avons presque le même âge !",
    "en": "I'm twenty-one. We're almost the same age!"
   },
   {
    "who": "Adrien",
    "fr": "Tu as un animal à la maison ?",
    "en": "Do you have a pet at home?"
   },
   {
    "who": "Marinette",
    "fr": "Oui, nous avons un chat. Il a trois ans.",
    "en": "Yes, we have a cat. He's three."
   },
   {
    "who": "Adrien",
    "fr": "J'ai faim. Tu as faim aussi ?",
    "en": "I'm hungry. Are you hungry too?"
   },
   {
    "who": "Marinette",
    "fr": "Oui, j'ai très faim ! On mange ?",
    "en": "Yes, I'm very hungry! Shall we eat?"
   }
  ],
  "vocab": [
   {
    "fr": "j'ai",
    "en": "I have",
    "say": "zhay",
    "cat": "Common Verbs",
    "ex": "J'ai un frère.",
    "exEn": "I have a brother."
   },
   {
    "fr": "tu as",
    "en": "you have (informal)",
    "say": "tew AH",
    "cat": "Common Verbs",
    "ex": "Tu as un chat ?",
    "exEn": "Do you have a cat?"
   },
   {
    "fr": "il a / elle a",
    "en": "he has / she has",
    "say": "eel AH / ehl AH",
    "cat": "Common Verbs",
    "ex": "Il a trois ans.",
    "exEn": "He is three."
   },
   {
    "fr": "nous avons",
    "en": "we have",
    "say": "noo zah-VOHN",
    "cat": "Common Verbs",
    "ex": "Nous avons un chat.",
    "exEn": "We have a cat."
   },
   {
    "fr": "vous avez",
    "en": "you have (formal or plural)",
    "say": "voo zah-VAY",
    "cat": "Common Verbs",
    "ex": "Vous avez une table ?",
    "exEn": "Do you have a table?"
   },
   {
    "fr": "ils ont / elles ont",
    "en": "they have",
    "say": "eel ZOHN / ehl ZOHN",
    "cat": "Common Verbs",
    "ex": "Ils ont une grande maison.",
    "exEn": "They have a big house."
   },
   {
    "fr": "avoir … ans",
    "en": "to be … years old",
    "say": "ah-VWAHR … ahn",
    "cat": "Everyday Expressions",
    "ex": "J'ai vingt-deux ans.",
    "exEn": "I am twenty-two."
   },
   {
    "fr": "avoir faim",
    "en": "to be hungry",
    "say": "ah-VWAHR fan",
    "cat": "Everyday Expressions",
    "ex": "J'ai très faim.",
    "exEn": "I'm very hungry."
   },
   {
    "fr": "avoir soif",
    "en": "to be thirsty",
    "say": "ah-VWAHR swahf",
    "cat": "Everyday Expressions",
    "ex": "Tu as soif ?",
    "exEn": "Are you thirsty?"
   },
   {
    "fr": "un frère / une sœur",
    "en": "a brother / a sister",
    "say": "uhn FRAIR / ewn SUHR",
    "cat": "Family",
    "ex": "J'ai un frère et une sœur.",
    "exEn": "I have a brother and a sister."
   }
  ],
  "grammar": [
   {
    "title": "Avoir in the present",
    "body": "Avoir means “to have”: j'ai, tu as, il / elle / on a, nous avons, vous avez, ils / elles ont. Je becomes j' before a vowel. In the plural a silent s is heard as z and joins the verb: nous‿avons, vous‿avez, ils‿ont. That sound separates ils ont (they have, z) from ils sont (they are, s).",
    "examples": [
     {
      "fr": "J'ai un frère.",
      "en": "I have a brother."
     },
     {
      "fr": "Ils ont un chat.",
      "en": "They have a cat."
     }
    ]
   },
   {
    "title": "Age uses avoir",
    "body": "In French you “have” your age: J'ai vingt ans is literally “I have twenty years”. Do not use être, and do not drop ans. To ask: Tu as quel âge ? (casual), Quel âge as-tu ? or, politely, Quel âge avez-vous ?",
    "examples": [
     {
      "fr": "J'ai vingt-deux ans.",
      "en": "I'm twenty-two."
     },
     {
      "fr": "Il a trois ans.",
      "en": "He is three."
     }
    ]
   },
   {
    "title": "Feelings with avoir",
    "body": "Where English says “I am hungry”, French says “I have hunger”: avoir faim (hungry), soif (thirsty), chaud (hot), froid (cold), sommeil (sleepy), peur (scared). Add très for “very”. For the weather, use faire instead: J'ai froid (I feel cold), but Il fait froid (it is cold out).",
    "examples": [
     {
      "fr": "J'ai très faim.",
      "en": "I'm very hungry."
     },
     {
      "fr": "Elle a froid.",
      "en": "She is cold."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does “nous avons” mean?",
    "options": [
     "we are",
     "you have",
     "we have"
    ],
    "answer": "we have",
    "explain": "Nous avons = we have."
   },
   {
    "type": "fill",
    "q": "Complete: Tu ___ un chat ? (have)",
    "hint": "the form for tu",
    "answer": "as",
    "explain": "Tu as = you have."
   },
   {
    "type": "mc",
    "q": "How do you say “I am twenty years old”?",
    "options": [
     "J'ai vingt ans.",
     "Je suis vingt ans.",
     "Je vingt ans."
    ],
    "answer": "J'ai vingt ans.",
    "explain": "French uses avoir for age."
   },
   {
    "type": "mc",
    "q": "What does “J'ai très faim” mean?",
    "options": [
     "I'm very hot",
     "I'm very hungry",
     "I'm very happy"
    ],
    "answer": "I'm very hungry",
    "explain": "Avoir faim = to be hungry."
   },
   {
    "type": "fill",
    "q": "Complete: Ils ___ une grande maison. (have)",
    "hint": "the form for ils",
    "answer": "ont",
    "explain": "Ils ont = they have."
   },
   {
    "type": "mc",
    "q": "Which sentence is correct?",
    "options": [
     "Elle est froid.",
     "Elle froid.",
     "Elle a froid."
    ],
    "answer": "Elle a froid.",
    "explain": "Cold uses avoir: avoir froid."
   }
  ]
 },
 {
  "course": "french-grammar-starter",
  "number": 3,
  "id": "articles-and-gender",
  "title": "Articles and Gender",
  "fr": "Les articles",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Beginner Grammar",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Use un, une, le, la, l' and les, and learn why every French noun is masculine or feminine.",
  "objectives": [
   "Say that every noun is masculine or feminine",
   "Use un / une (a) and le / la / l' / les (the)",
   "Make simple plurals with les and des"
  ],
  "art": {
   "emoji": "🥖"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-grammar-starter",
  "number": 4,
  "id": "regular-er-verbs",
  "title": "Regular -er Verbs",
  "fr": "Les verbes en -er",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Beginner Grammar",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Learn the pattern that works for about nine out of ten French verbs: parler, habiter, aimer and more.",
  "objectives": [
   "Use the endings -e, -es, -e, -ons, -ez, -ent",
   "Talk about where you live, work and what you like",
   "Use aimer with a noun or another verb"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-grammar-starter",
  "number": 5,
  "id": "saying-no",
  "title": "Saying No: ne … pas",
  "fr": "La négation",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Beginner Grammar",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Make any sentence negative with ne … pas, and learn when pas de replaces un, une and des.",
  "objectives": [
   "Build negative sentences with ne … pas",
   "Use n' before a vowel and pas de after a negative",
   "Say non merci and je préfère politely"
  ],
  "art": {
   "emoji": "🙅"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-grammar-starter",
  "number": 6,
  "id": "asking-questions",
  "title": "Asking Questions",
  "fr": "Poser des questions",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Beginner Grammar",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Ask questions three ways and use où, quand, comment, combien, pourquoi and qui.",
  "objectives": [
   "Ask yes/no questions with rising intonation and est-ce que",
   "Use the main question words",
   "Answer pourquoi with parce que"
  ],
  "art": {
   "emoji": "❓"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "french-grammar-starter",
  "number": 7,
  "id": "adjectives-and-agreement",
  "title": "Describing Things",
  "fr": "Les adjectifs",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Beginner Grammar",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Describe people and things with adjectives that match in gender and number.",
  "objectives": [
   "Make adjectives feminine and plural",
   "Put most adjectives after the noun",
   "Describe a room using colours and sizes"
  ],
  "art": {
   "emoji": "🏠"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "real-life-french",
  "number": 1,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/rl-01-my-morning-routine-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/rl-01-my-morning-routine-v2.thumbnail.png",
   "vtt": "assets/video/rl-01-my-morning-routine-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🌅"
  },
  "topics": [
   "Real-Life Conversations",
   "Everyday French",
   "Listening and Conversation"
  ],
  "id": "my-morning-routine",
  "title": "My Morning Routine",
  "fr": "Ma routine du matin",
  "description": "Describe your morning with reflexive verbs: se lever, se doucher, s'habiller and more.",
  "objectives": [
   "Use reflexive verbs such as se lever and se coucher",
   "Say what time you do things",
   "Order a routine with d'abord, puis and ensuite"
  ],
  "intro": "Marinette and Adrien compare their mornings. French uses a little extra word, me, te or se, for actions you do to yourself.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "À quelle heure est-ce que tu te lèves, Adrien ?",
    "en": "What time do you get up, Adrien?"
   },
   {
    "who": "Adrien",
    "fr": "Je me lève à sept heures. Je me douche et je m'habille.",
    "en": "I get up at seven. I shower and I get dressed."
   },
   {
    "who": "Marinette",
    "fr": "Et le petit-déjeuner ?",
    "en": "And breakfast?"
   },
   {
    "who": "Adrien",
    "fr": "Je prends un café et un croissant. Puis je me brosse les dents.",
    "en": "I have a coffee and a croissant. Then I brush my teeth."
   },
   {
    "who": "Marinette",
    "fr": "Moi, je me lève plus tard, à huit heures. Je me dépêche toujours !",
    "en": "I get up later, at eight. I always hurry!"
   },
   {
    "who": "Adrien",
    "fr": "Tu te couches tôt le soir ?",
    "en": "Do you go to bed early in the evening?"
   },
   {
    "who": "Marinette",
    "fr": "Non, je me couche tard, vers minuit.",
    "en": "No, I go to bed late, around midnight."
   },
   {
    "who": "Adrien",
    "fr": "Moi, je me couche à dix heures. Je suis très sérieux !",
    "en": "I go to bed at ten. I'm very serious!"
   }
  ],
  "vocab": [
   {
    "fr": "se lever",
    "en": "to get up",
    "say": "suh luh-VAY",
    "cat": "Daily Life",
    "ex": "Je me lève à sept heures.",
    "exEn": "I get up at seven."
   },
   {
    "fr": "se doucher",
    "en": "to take a shower",
    "say": "suh doo-SHAY",
    "cat": "Daily Life",
    "ex": "Je me douche le matin.",
    "exEn": "I shower in the morning."
   },
   {
    "fr": "s'habiller",
    "en": "to get dressed",
    "say": "sah-bee-YAY",
    "cat": "Daily Life",
    "ex": "Elle s'habille vite.",
    "exEn": "She gets dressed quickly."
   },
   {
    "fr": "se brosser les dents",
    "en": "to brush your teeth",
    "say": "suh bro-SAY lay DAHN",
    "cat": "Daily Life",
    "ex": "Je me brosse les dents.",
    "exEn": "I brush my teeth."
   },
   {
    "fr": "se coucher",
    "en": "to go to bed",
    "say": "suh koo-SHAY",
    "cat": "Daily Life",
    "ex": "Il se couche à dix heures.",
    "exEn": "He goes to bed at ten."
   },
   {
    "fr": "se dépêcher",
    "en": "to hurry",
    "say": "suh day-peh-SHAY",
    "cat": "Daily Life",
    "ex": "Je me dépêche toujours.",
    "exEn": "I'm always in a hurry."
   },
   {
    "fr": "le petit-déjeuner",
    "en": "breakfast",
    "say": "luh puh-tee day-zhuh-NAY",
    "cat": "Food & Drink",
    "ex": "Je prends le petit-déjeuner à huit heures.",
    "exEn": "I have breakfast at eight."
   },
   {
    "fr": "tôt / tard",
    "en": "early / late",
    "say": "toh / tar",
    "cat": "Time & Days",
    "ex": "Je me couche tard.",
    "exEn": "I go to bed late."
   },
   {
    "fr": "puis",
    "en": "then",
    "say": "pwee",
    "cat": "Everyday Expressions",
    "ex": "Je me douche, puis je m'habille.",
    "exEn": "I shower, then I get dressed."
   },
   {
    "fr": "vers minuit",
    "en": "around midnight",
    "say": "vehr mee-NWEE",
    "cat": "Time & Days",
    "ex": "Je me couche vers minuit.",
    "exEn": "I go to bed around midnight."
   }
  ],
  "grammar": [
   {
    "title": "Reflexive verbs",
    "body": "A reflexive verb has an extra pronoun that points back to the subject: je me lève, tu te lèves, il / elle se lève, nous nous levons, vous vous levez, ils / elles se lèvent. Many routine verbs work this way: se lever, se laver, s'habiller, se coucher. In the negative, ne goes before that pronoun: Je ne me lève pas tôt.",
    "examples": [
     {
      "fr": "Je me lève à sept heures.",
      "en": "I get up at seven."
     },
     {
      "fr": "Elle se couche tard.",
      "en": "She goes to bed late."
     }
    ]
   },
   {
    "title": "Me becomes m'",
    "body": "Before a vowel or silent h, me, te and se shorten to m', t' and s': je m'habille, tu t'habilles, il s'habille.",
    "examples": [
     {
      "fr": "Je m'habille.",
      "en": "I get dressed."
     },
     {
      "fr": "Il s'habille vite.",
      "en": "He gets dressed quickly."
     }
    ]
   },
   {
    "title": "Putting a routine in order",
    "body": "Use d'abord (first), puis or ensuite (then) and enfin (finally) to link actions: D'abord je me lève, puis je me douche, enfin je prends mon petit-déjeuner. Say the time with à + hour: à sept heures.",
    "examples": [
     {
      "fr": "D'abord je me lève, puis je me douche.",
      "en": "First I get up, then I shower."
     },
     {
      "fr": "Je me couche à dix heures.",
      "en": "I go to bed at ten."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does “je me lève” mean?",
    "options": [
     "I wash",
     "I go to bed",
     "I get up"
    ],
    "answer": "I get up",
    "explain": "Se lever = to get up."
   },
   {
    "type": "fill",
    "q": "Complete: Elle ___ couche tard. (herself)",
    "hint": "the pronoun for elle",
    "answer": "se",
    "explain": "Elle se couche."
   },
   {
    "type": "mc",
    "q": "How do you say “I get dressed”?",
    "options": [
     "Je m'habille.",
     "Je me habille.",
     "Je habille moi."
    ],
    "answer": "Je m'habille.",
    "explain": "Me becomes m' before a vowel or silent h."
   },
   {
    "type": "mc",
    "q": "What does “tôt” mean?",
    "options": [
     "late",
     "early",
     "later"
    ],
    "answer": "early",
    "explain": "Tôt = early, tard = late."
   },
   {
    "type": "fill",
    "q": "Complete: Tu te ___ à quelle heure ? (get up)",
    "hint": "se lever with tu",
    "answer": "lèves",
    "explain": "Tu te lèves."
   },
   {
    "type": "mc",
    "q": "Which word means “then”?",
    "options": [
     "tôt",
     "vers",
     "puis"
    ],
    "answer": "puis",
    "explain": "Puis = then."
   }
  ]
 },
 {
  "course": "real-life-french",
  "number": 2,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/rl-02-at-the-market-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/rl-02-at-the-market-v2.thumbnail.png",
   "vtt": "assets/video/rl-02-at-the-market-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🍓"
  },
  "topics": [
   "Real-Life Conversations",
   "Everyday French",
   "Listening and Conversation"
  ],
  "id": "at-the-market",
  "title": "At the Market",
  "fr": "Au marché",
  "description": "Buy fruit and vegetables by the kilo, ask what's fresh and pay at a French market stall.",
  "objectives": [
   "Order with Je voudrais … and quantities with de",
   "Understand Et avec ça ? and Ça fait …",
   "Ask whether something is fresh"
  ],
  "intro": "Marinette shops at the Sunday market. The seller's questions follow a pattern you can learn.",
  "dialogue": [
   {
    "who": "La marchande",
    "fr": "Bonjour mademoiselle ! Qu'est-ce que je vous sers ?",
    "en": "Hello miss! What can I get you?"
   },
   {
    "who": "Marinette",
    "fr": "Bonjour ! Je voudrais un kilo de pommes, s'il vous plaît.",
    "en": "Hello! I'd like a kilo of apples, please."
   },
   {
    "who": "La marchande",
    "fr": "Voilà. Et avec ça ?",
    "en": "Here you are. Anything else?"
   },
   {
    "who": "Marinette",
    "fr": "Cinq cents grammes de tomates et une barquette de fraises.",
    "en": "Five hundred grams of tomatoes and a punnet of strawberries."
   },
   {
    "who": "Marinette",
    "fr": "Elles sont fraîches, les fraises ?",
    "en": "Are the strawberries fresh?"
   },
   {
    "who": "La marchande",
    "fr": "Oui, elles sont du jour ! Quatre euros la barquette.",
    "en": "Yes, they're from today! Four euros a punnet."
   },
   {
    "who": "Marinette",
    "fr": "Parfait. C'est tout, merci.",
    "en": "Perfect. That's all, thank you."
   },
   {
    "who": "La marchande",
    "fr": "Ça fait neuf euros cinquante.",
    "en": "That comes to nine euros fifty."
   },
   {
    "who": "Marinette",
    "fr": "Voilà dix euros.",
    "en": "Here's ten euros."
   },
   {
    "who": "La marchande",
    "fr": "Et voilà cinquante centimes. Bonne journée !",
    "en": "And here's fifty cents. Have a good day!"
   }
  ],
  "vocab": [
   {
    "fr": "je voudrais",
    "en": "I would like",
    "say": "zhuh voo-DRAY",
    "cat": "Shopping",
    "ex": "Je voudrais un kilo de pommes.",
    "exEn": "I'd like a kilo of apples."
   },
   {
    "fr": "un kilo de",
    "en": "a kilo of",
    "say": "uhn kee-LOH duh",
    "cat": "Shopping",
    "ex": "Un kilo de pommes.",
    "exEn": "A kilo of apples."
   },
   {
    "fr": "cinq cents grammes de",
    "en": "five hundred grams of",
    "say": "sank sahn GRAM duh",
    "cat": "Shopping",
    "ex": "Cinq cents grammes de tomates.",
    "exEn": "Five hundred grams of tomatoes."
   },
   {
    "fr": "une barquette de",
    "en": "a punnet of",
    "say": "ewn bar-KET duh",
    "cat": "Shopping",
    "ex": "Une barquette de fraises.",
    "exEn": "A punnet of strawberries."
   },
   {
    "fr": "et avec ça ?",
    "en": "anything else?",
    "say": "ay ah-VEK sah",
    "cat": "Shopping",
    "ex": "Et avec ça, madame ?",
    "exEn": "Anything else, madam?"
   },
   {
    "fr": "ça fait …",
    "en": "that comes to …",
    "say": "sah FAY",
    "cat": "Shopping",
    "ex": "Ça fait neuf euros cinquante.",
    "exEn": "That's nine euros fifty."
   },
   {
    "fr": "la fraise",
    "en": "strawberry",
    "say": "lah FREZ",
    "cat": "Food & Drink",
    "ex": "Les fraises sont fraîches.",
    "exEn": "The strawberries are fresh."
   },
   {
    "fr": "la tomate",
    "en": "tomato",
    "say": "lah toh-MAHT",
    "cat": "Food & Drink",
    "ex": "Des tomates rouges.",
    "exEn": "Red tomatoes."
   },
   {
    "fr": "frais / fraîche",
    "en": "fresh",
    "say": "fray / fresh",
    "cat": "Food & Drink",
    "ex": "Le poisson est frais.",
    "exEn": "The fish is fresh."
   },
   {
    "fr": "le marché",
    "en": "the market",
    "say": "luh mar-SHAY",
    "cat": "Shopping",
    "ex": "Je vais au marché le dimanche.",
    "exEn": "I go to the market on Sundays."
   }
  ],
  "grammar": [
   {
    "title": "Quantities use de",
    "body": "After an amount (a kilo, a litre, a punnet, a lot) use de, with no article: un kilo de pommes, une bouteille d'eau, beaucoup de fruits. Before a vowel, de becomes d'.",
    "examples": [
     {
      "fr": "un kilo de pommes",
      "en": "a kilo of apples"
     },
     {
      "fr": "une bouteille d'eau",
      "en": "a bottle of water"
     }
    ]
   },
   {
    "title": "Je voudrais is the polite way to ask",
    "body": "Je voudrais means “I would like”. It is softer and politer than je veux (“I want”). Add s'il vous plaît and you sound like a regular.",
    "examples": [
     {
      "fr": "Je voudrais des tomates, s'il vous plaît.",
      "en": "I'd like some tomatoes, please."
     },
     {
      "fr": "Je voudrais un café.",
      "en": "I'd like a coffee."
     }
    ]
   },
   {
    "title": "Du, de la, des: “some”",
    "body": "To talk about an amount you cannot count, use du (masculine), de la (feminine), de l' (before a vowel) and des (plural): du pain, de la salade, de l'eau, des fraises. Prices: quatre euros la barquette, “four euros per punnet”.",
    "examples": [
     {
      "fr": "du pain, de la salade",
      "en": "some bread, some salad"
     },
     {
      "fr": "des fraises",
      "en": "some strawberries"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "How do you politely say “I'd like a kilo of apples”?",
    "options": [
     "Je voudrais un kilo de pommes.",
     "Je veux un kilo des pommes.",
     "Je voudrais un kilo pommes."
    ],
    "answer": "Je voudrais un kilo de pommes.",
    "explain": "Je voudrais + quantity + de + noun."
   },
   {
    "type": "fill",
    "q": "Complete: Un kilo ___ pommes. (of)",
    "hint": "after a quantity",
    "answer": "de",
    "explain": "Quantities use de."
   },
   {
    "type": "mc",
    "q": "What does “Et avec ça ?” mean?",
    "options": [
     "How much is it?",
     "Anything else?",
     "Is it fresh?"
    ],
    "answer": "Anything else?",
    "explain": "It is what the seller asks next."
   },
   {
    "type": "mc",
    "q": "What does “Ça fait neuf euros” mean?",
    "options": [
     "It costs nine euros each",
     "It was nine euros",
     "That comes to nine euros"
    ],
    "answer": "That comes to nine euros",
    "explain": "Ça fait = that comes to."
   },
   {
    "type": "fill",
    "q": "Complete: Les fraises sont ___ . (fresh, feminine plural)",
    "hint": "frais in the feminine plural",
    "answer": "fraîches",
    "explain": "Fraîches."
   },
   {
    "type": "mc",
    "q": "Which means “some bread”?",
    "options": [
     "du pain",
     "de la pain",
     "des pain"
    ],
    "answer": "du pain",
    "explain": "Pain is masculine, so du pain."
   }
  ]
 },
 {
  "course": "real-life-french",
  "number": 3,
  "id": "at-the-pharmacy",
  "title": "At the Pharmacy",
  "fr": "À la pharmacie",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Real-Life Conversations",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Say where it hurts, understand simple instructions and buy medicine at a French pharmacy.",
  "objectives": [
   "Say j'ai mal à + body part",
   "Understand basic instructions like prenez and trois fois par jour",
   "Use depuis to say how long something has hurt"
  ],
  "art": {
   "emoji": "💊"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "real-life-french",
  "number": 4,
  "id": "on-the-phone",
  "title": "On the Phone",
  "fr": "Au téléphone",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Real-Life Conversations",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Answer and make phone calls, invite a friend and ask someone to repeat.",
  "objectives": [
   "Answer and start a call with Allô and c'est …",
   "Invite someone and accept with avec plaisir",
   "Ask Tu peux répéter ? when you don't understand"
  ],
  "art": {
   "emoji": "📞"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "real-life-french",
  "number": 5,
  "id": "work-and-study",
  "title": "Work and Study",
  "fr": "Le travail et les études",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Real-Life Conversations",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Talk about your job, your studies and your colleagues, and use mon, ma and mes.",
  "objectives": [
   "Say what you do for a living",
   "Talk about where and when you work or study",
   "Use mon, ma and mes for “my”"
  ],
  "art": {
   "emoji": "💼"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "real-life-french",
  "number": 6,
  "id": "what-did-you-do",
  "title": "What Did You Do?",
  "fr": "Le week-end dernier",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 10,
  "topics": [
   "Real-Life Conversations",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Talk about the past with the passé composé: j'ai mangé, j'ai fini, j'ai pris.",
  "objectives": [
   "Build the passé composé with avoir + past participle",
   "Make participles of -er, -ir and common irregular verbs",
   "Say what you did not do"
  ],
  "art": {
   "emoji": "📅"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "real-life-french",
  "number": 7,
  "id": "booking-a-table",
  "title": "Booking a Table",
  "fr": "Réserver une table",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Real-Life Conversations",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Reserve a table by phone, give your name, and ask for the bill at the end of the meal.",
  "objectives": [
   "Book a table for a day, a time and a number of people",
   "Give your name and ask about vegetarian dishes",
   "Ask for the bill and say how you will pay"
  ],
  "art": {
   "emoji": "🍽️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "travel-french",
  "number": 1,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/tf-01-taking-a-taxi-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/tf-01-taking-a-taxi-v2.thumbnail.png",
   "vtt": "assets/video/tf-01-taking-a-taxi-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🚕"
  },
  "topics": [
   "Travel French",
   "Everyday French",
   "Listening and Conversation"
  ],
  "id": "taking-a-taxi",
  "title": "Taking a Taxi",
  "fr": "Prendre un taxi",
  "description": "Give an address, ask how far it is and how much it costs, and pay the driver.",
  "objectives": [
   "Ask for a destination with à + place, s'il vous plaît",
   "Ask how far and how much with loin and environ",
   "Use vous pouvez + infinitive and simple commands"
  ],
  "intro": "Marinette arrives at the station with two suitcases and takes a taxi to her hotel.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "Bonjour, monsieur. À l'hôtel Bellevue, rue Victor Hugo, s'il vous plaît.",
    "en": "Hello, sir. To the Hôtel Bellevue, rue Victor Hugo, please."
   },
   {
    "who": "Le chauffeur",
    "fr": "Bien sûr. Vous avez des bagages ?",
    "en": "Of course. Do you have any luggage?"
   },
   {
    "who": "Marinette",
    "fr": "Oui, deux valises. Vous pouvez m'aider ?",
    "en": "Yes, two suitcases. Can you help me?"
   },
   {
    "who": "Le chauffeur",
    "fr": "Avec plaisir. Montez, madame.",
    "en": "With pleasure. Get in, madam."
   },
   {
    "who": "Marinette",
    "fr": "C'est loin d'ici ?",
    "en": "Is it far from here?"
   },
   {
    "who": "Le chauffeur",
    "fr": "Non, c'est à dix minutes. Il y a un peu de circulation.",
    "en": "No, it's ten minutes away. There's a bit of traffic."
   },
   {
    "who": "Marinette",
    "fr": "Ça coûte combien, environ ?",
    "en": "How much does it cost, roughly?"
   },
   {
    "who": "Le chauffeur",
    "fr": "Environ quinze euros.",
    "en": "About fifteen euros."
   },
   {
    "who": "Marinette",
    "fr": "Arrêtez-vous devant l'hôtel, s'il vous plaît. Vous acceptez la carte ?",
    "en": "Stop in front of the hotel, please. Do you take cards?"
   },
   {
    "who": "Le chauffeur",
    "fr": "Oui, pas de problème. Voilà, nous sommes arrivés.",
    "en": "Yes, no problem. Here we are, we've arrived."
   }
  ],
  "vocab": [
   {
    "fr": "un taxi",
    "en": "a taxi",
    "say": "uhn tahk-SEE",
    "cat": "Travel",
    "ex": "Je prends un taxi.",
    "exEn": "I'm taking a taxi."
   },
   {
    "fr": "les bagages (m. pl.)",
    "en": "luggage",
    "say": "lay bah-GAZH",
    "cat": "Travel",
    "ex": "Vous avez des bagages ?",
    "exEn": "Do you have luggage?"
   },
   {
    "fr": "une valise",
    "en": "a suitcase",
    "say": "ewn vah-LEEZ",
    "cat": "Travel",
    "ex": "J'ai deux valises.",
    "exEn": "I have two suitcases."
   },
   {
    "fr": "c'est loin ?",
    "en": "is it far?",
    "say": "seh LWAN",
    "cat": "Directions",
    "ex": "C'est loin d'ici ?",
    "exEn": "Is it far from here?"
   },
   {
    "fr": "à dix minutes",
    "en": "ten minutes away",
    "say": "ah dee mee-NEWT",
    "cat": "Directions",
    "ex": "L'hôtel est à dix minutes.",
    "exEn": "The hotel is ten minutes away."
   },
   {
    "fr": "la circulation",
    "en": "traffic",
    "say": "lah seer-kew-lah-SYOHN",
    "cat": "Travel",
    "ex": "Il y a de la circulation.",
    "exEn": "There's traffic."
   },
   {
    "fr": "environ",
    "en": "about, roughly",
    "say": "ahn-vee-ROHN",
    "cat": "Everyday Expressions",
    "ex": "Environ quinze euros.",
    "exEn": "About fifteen euros."
   },
   {
    "fr": "accepter la carte",
    "en": "to accept cards",
    "say": "ak-sep-TAY lah KART",
    "cat": "Shopping",
    "ex": "Vous acceptez la carte ?",
    "exEn": "Do you take cards?"
   },
   {
    "fr": "s'arrêter",
    "en": "to stop",
    "say": "sah-reh-TAY",
    "cat": "Common Verbs",
    "ex": "Arrêtez-vous ici.",
    "exEn": "Stop here."
   },
   {
    "fr": "nous sommes arrivés",
    "en": "we have arrived",
    "say": "noo som zah-ree-VAY",
    "cat": "Travel",
    "ex": "Voilà, nous sommes arrivés.",
    "exEn": "Here we are, we've arrived."
   }
  ],
  "grammar": [
   {
    "title": "Giving a destination",
    "body": "Use à + the place and s'il vous plaît: À la gare, s'il vous plaît. À l'aéroport, s'il vous plaît. For a hotel or street give the name: À l'hôtel Bellevue, rue Victor Hugo.",
    "examples": [
     {
      "fr": "À la gare, s'il vous plaît.",
      "en": "To the station, please."
     },
     {
      "fr": "À l'aéroport, s'il vous plaît.",
      "en": "To the airport, please."
     }
    ]
   },
   {
    "title": "How far? How long?",
    "body": "Use loin (far) and près (near): C'est loin ? C'est près d'ici. To say how long it takes, use à + minutes: C'est à dix minutes. Add environ for “about”.",
    "examples": [
     {
      "fr": "C'est à dix minutes.",
      "en": "It's ten minutes away."
     },
     {
      "fr": "Environ quinze euros.",
      "en": "About fifteen euros."
     }
    ]
   },
   {
    "title": "Polite requests and commands",
    "body": "Vous pouvez + infinitive is a polite request: Vous pouvez m'aider ? The vous command drops vous: Montez ! Arrêtez-vous ici ! Add s'il vous plaît to keep it polite.",
    "examples": [
     {
      "fr": "Vous pouvez m'aider ?",
      "en": "Can you help me?"
     },
     {
      "fr": "Arrêtez-vous ici, s'il vous plaît.",
      "en": "Stop here, please."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "How do you ask for the station?",
    "options": [
     "À la gare, s'il vous plaît.",
     "La gare à, merci.",
     "Je gare, s'il vous plaît."
    ],
    "answer": "À la gare, s'il vous plaît.",
    "explain": "À + place + s'il vous plaît."
   },
   {
    "type": "mc",
    "q": "What does “C'est à dix minutes” mean?",
    "options": [
     "It's at ten o'clock",
     "It's ten minutes away",
     "It costs ten euros"
    ],
    "answer": "It's ten minutes away",
    "explain": "À + minutes = distance in time."
   },
   {
    "type": "fill",
    "q": "Complete: C'est ___ d'ici ? (far)",
    "hint": "the opposite of près",
    "answer": "loin",
    "explain": "Loin = far."
   },
   {
    "type": "mc",
    "q": "What does “environ” mean?",
    "options": [
     "exactly",
     "never",
     "about"
    ],
    "answer": "about",
    "explain": "Environ = about, roughly."
   },
   {
    "type": "fill",
    "q": "Complete: Vous ___ la carte ? (accept)",
    "hint": "accepter with vous",
    "answer": "acceptez",
    "explain": "Vous acceptez."
   },
   {
    "type": "mc",
    "q": "How do you politely ask a driver to stop?",
    "options": [
     "Arrêtez-vous ici, s'il vous plaît.",
     "Je m'arrête ici.",
     "Ils arrêtent ici."
    ],
    "answer": "Arrêtez-vous ici, s'il vous plaît.",
    "explain": "Use the vous command."
   }
  ]
 },
 {
  "course": "travel-french",
  "number": 2,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/tf-02-shopping-for-clothes-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-french-youtube/videos/tf-02-shopping-for-clothes-v2.thumbnail.png",
   "vtt": "assets/video/tf-02-shopping-for-clothes-v2.vtt",
   "uploaded": "2026-12-29",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "👗"
  },
  "topics": [
   "Travel French",
   "Everyday French",
   "Listening and Conversation"
  ],
  "id": "shopping-for-clothes",
  "title": "Shopping for Clothes",
  "fr": "Acheter des vêtements",
  "description": "Ask for a size and colour, try something on and understand sales and prices.",
  "objectives": [
   "Say je cherche and ask for a size or colour",
   "Use le, la, l' and les as object pronouns (je la prends)",
   "Understand soldes and percentages"
  ],
  "intro": "Marinette is looking for a jacket. The shop assistant helps her find the right size.",
  "dialogue": [
   {
    "who": "Marinette",
    "fr": "Excusez-moi, je cherche une veste.",
    "en": "Excuse me, I'm looking for a jacket."
   },
   {
    "who": "La vendeuse",
    "fr": "Quelle taille faites-vous ?",
    "en": "What size are you?"
   },
   {
    "who": "Marinette",
    "fr": "Je fais du 38. Vous l'avez en bleu ?",
    "en": "I'm a 38. Do you have it in blue?"
   },
   {
    "who": "La vendeuse",
    "fr": "Oui, la voici. Vous voulez l'essayer ? Les cabines sont au fond.",
    "en": "Yes, here it is. Would you like to try it on? The fitting rooms are at the back."
   },
   {
    "who": "Marinette",
    "fr": "Elle est un peu grande. Vous l'avez en 36 ?",
    "en": "It's a bit big. Do you have it in a 36?"
   },
   {
    "who": "La vendeuse",
    "fr": "Je regarde… Oui, voilà un 36.",
    "en": "I'll check… Yes, here's a 36."
   },
   {
    "who": "Marinette",
    "fr": "Elle me va bien ! Elle coûte combien ?",
    "en": "It suits me! How much is it?"
   },
   {
    "who": "La vendeuse",
    "fr": "Quatre-vingt-neuf euros, mais c'est les soldes : moins vingt pour cent.",
    "en": "Eighty-nine euros, but it's the sales: twenty percent off."
   },
   {
    "who": "Marinette",
    "fr": "Super, je la prends.",
    "en": "Great, I'll take it."
   }
  ],
  "vocab": [
   {
    "fr": "je cherche",
    "en": "I'm looking for",
    "say": "zhuh SHERSH",
    "cat": "Shopping",
    "ex": "Je cherche une veste.",
    "exEn": "I'm looking for a jacket."
   },
   {
    "fr": "une veste",
    "en": "a jacket",
    "say": "ewn VEST",
    "cat": "Shopping",
    "ex": "Une veste bleue.",
    "exEn": "A blue jacket."
   },
   {
    "fr": "la taille",
    "en": "the size",
    "say": "lah TIE",
    "cat": "Shopping",
    "ex": "Quelle taille faites-vous ?",
    "exEn": "What size are you?"
   },
   {
    "fr": "essayer",
    "en": "to try on",
    "say": "ay-say-YAY",
    "cat": "Shopping",
    "ex": "Je peux l'essayer ?",
    "exEn": "Can I try it on?"
   },
   {
    "fr": "la cabine d'essayage",
    "en": "the fitting room",
    "say": "lah kah-BEEN day-say-AZH",
    "cat": "Shopping",
    "ex": "Les cabines sont au fond.",
    "exEn": "The fitting rooms are at the back."
   },
   {
    "fr": "trop grand / trop petit",
    "en": "too big / too small",
    "say": "troh GRAHN / troh puh-TEE",
    "cat": "Shopping",
    "ex": "C'est trop grand.",
    "exEn": "It's too big."
   },
   {
    "fr": "ça me va bien",
    "en": "it suits me, it fits me",
    "say": "sah muh vah bee-AN",
    "cat": "Shopping",
    "ex": "Elle me va bien.",
    "exEn": "It suits me."
   },
   {
    "fr": "les soldes (m. pl.)",
    "en": "the sales",
    "say": "lay SOLD",
    "cat": "Shopping",
    "ex": "C'est les soldes.",
    "exEn": "It's the sales."
   },
   {
    "fr": "moins vingt pour cent",
    "en": "twenty percent off",
    "say": "mwan van poor SAHN",
    "cat": "Shopping",
    "ex": "Moins vingt pour cent.",
    "exEn": "Twenty percent off."
   },
   {
    "fr": "je la prends",
    "en": "I'll take it",
    "say": "zhuh lah PRAHN",
    "cat": "Shopping",
    "ex": "Super, je la prends.",
    "exEn": "Great, I'll take it."
   }
  ],
  "grammar": [
   {
    "title": "Object pronouns: le, la, l', les",
    "body": "To avoid repeating a noun, replace it with le (masculine), la (feminine), l' (before a vowel) or les (plural) and put it before the verb: Je la prends (I'll take it). Vous l'avez en bleu ? (Do you have it in blue?). With two verbs, it goes before the second: Je vais la prendre.",
    "examples": [
     {
      "fr": "Je la prends.",
      "en": "I'll take it."
     },
     {
      "fr": "Vous l'avez en bleu ?",
      "en": "Do you have it in blue?"
     }
    ]
   },
   {
    "title": "Sizes and fit",
    "body": "Say your size with je fais du + number for clothes: Je fais du 38. For shoes use je fais du 40 or je chausse du 40. Ça me va bien means it suits or fits me. Trop means too: trop grand, trop petit.",
    "examples": [
     {
      "fr": "Je fais du 38.",
      "en": "I'm a size 38."
     },
     {
      "fr": "Elle est trop petite.",
      "en": "It's too small."
     }
    ]
   },
   {
    "title": "Numbers 70 to 99",
    "body": "French counts 70 as soixante-dix (60 + 10), 80 as quatre-vingts (4 × 20) and 90 as quatre-vingt-dix (4 × 20 + 10). So 89 is quatre-vingt-neuf and 75 is soixante-quinze. Percentages: vingt pour cent.",
    "examples": [
     {
      "fr": "quatre-vingt-neuf euros",
      "en": "eighty-nine euros"
     },
     {
      "fr": "soixante-quinze",
      "en": "seventy-five"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does “Je cherche une veste” mean?",
    "options": [
     "I'm selling a jacket",
     "I'm looking for a jacket",
     "I'm wearing a jacket"
    ],
    "answer": "I'm looking for a jacket",
    "explain": "Chercher = to look for."
   },
   {
    "type": "fill",
    "q": "Complete: Je ___ prends. (it, feminine)",
    "hint": "feminine object pronoun",
    "answer": "la",
    "explain": "Je la prends."
   },
   {
    "type": "mc",
    "q": "How do you say “It's too big”?",
    "options": [
     "C'est très petit.",
     "C'est assez cher.",
     "C'est trop grand."
    ],
    "answer": "C'est trop grand.",
    "explain": "Trop = too."
   },
   {
    "type": "mc",
    "q": "What is 80 in French?",
    "options": [
     "quatre-vingts",
     "soixante-dix",
     "quatre-dix"
    ],
    "answer": "quatre-vingts",
    "explain": "80 = 4 × 20."
   },
   {
    "type": "mc",
    "q": "What does “les soldes” mean?",
    "options": [
     "the sizes",
     "the sales",
     "the shoes"
    ],
    "answer": "the sales",
    "explain": "Les soldes = the sales."
   },
   {
    "type": "fill",
    "q": "Complete: Elle me ___ bien. (suits)",
    "hint": "aller in the sense of fitting",
    "answer": "va",
    "explain": "Ça me va bien."
   }
  ]
 },
 {
  "course": "travel-french",
  "number": 3,
  "id": "at-the-museum",
  "title": "At the Museum",
  "fr": "Au musée",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Travel French",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Buy tickets, ask about opening hours and find an exhibition inside a museum.",
  "objectives": [
   "Ask for tickets and reduced prices",
   "Understand floors, left and right, and opening hours",
   "Use ordinal numbers: premier, deuxième, troisième"
  ],
  "art": {
   "emoji": "🖼️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "travel-french",
  "number": 4,
  "id": "lost-wallet",
  "title": "I've Lost My Wallet",
  "fr": "J'ai perdu mon portefeuille",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Travel French",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Report a lost item, describe it and understand the steps to block a bank card.",
  "objectives": [
   "Say j'ai perdu and describe an object",
   "Say how long ago with il y a",
   "Understand simple instructions from an official"
  ],
  "art": {
   "emoji": "👛"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "travel-french",
  "number": 5,
  "id": "at-the-post-office",
  "title": "At the Post Office",
  "fr": "À la poste",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Travel French",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Send a letter or a parcel, buy stamps and ask how long delivery takes.",
  "objectives": [
   "Ask to send a letter abroad",
   "Use il faut + infinitive and il faut + time",
   "Say countries with en, au and aux"
  ],
  "art": {
   "emoji": "📮"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "travel-french",
  "number": 6,
  "id": "renting-a-bike",
  "title": "Renting a Bike",
  "fr": "Louer un vélo",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "Travel French",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Rent bikes for the day, ask about the price and the return time and hear safety advice.",
  "objectives": [
   "Rent something with je voudrais louer",
   "Use devoir (must) and vouloir (want) in the present",
   "Understand return times with avant and après"
  ],
  "art": {
   "emoji": "🚲"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "travel-french",
  "number": 7,
  "id": "wifi-and-sim",
  "title": "Wi-Fi and SIM Cards",
  "fr": "Le wifi et la carte SIM",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "Travel French",
   "Everyday French",
   "Listening and Conversation"
  ],
  "description": "Ask for the Wi-Fi password, say your phone isn't working and buy a SIM card.",
  "objectives": [
   "Ask for Wi-Fi and understand the answer",
   "Say ça ne marche pas and j'ai besoin de",
   "Buy a SIM card for a number of days or weeks"
  ],
  "art": {
   "emoji": "📶"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 1,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-001-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-001-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-001-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "pronouns-and-etre-avoir",
  "title": "Pronouns and Être/Avoir",
  "fr": "Pronoms et verbes essentiels",
  "topics": [
   "Tiny 1000",
   "Words 1-10"
  ],
  "description": "Apprenez dix mots essentiels pour parler de vous et utiliser être et avoir.",
  "objectives": [
   "Dire « je », « tu » et « vous » en français.",
   "Reconnaître les pronoms pour parler d’une ou de plusieurs personnes.",
   "Comprendre être et avoir dans de courtes phrases."
  ],
  "intro": "À Paris, Adrien et Marinette se retrouvent avant leur cours de français. Ils parlent de leurs affaires et de leurs amis.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Tu es prête ?",
    "en": "Hello, Marinette! Are you ready?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "es",
      "are (être, 'tu' form)"
     ],
     [
      "prête",
      "ready (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, je suis prête. Et toi, tu as ton cahier ?",
    "en": "Yes, I’m ready. And you, do you have your notebook?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "prête",
      "ready (fem.)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "toi",
      "you (stressed pronoun)"
     ],
     [
      "tu",
      "you (informal subject pronoun)"
     ],
     [
      "as",
      "have (avoir, 'tu' form)"
     ],
     [
      "ton",
      "your (masc.)"
     ],
     [
      "cahier",
      "notebook (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, il est dans mon sac, et j’ai un stylo.",
    "en": "Yes, it’s in my bag, and I have a pen.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "il",
      "it (masculine pronoun)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "mon",
      "my (masc.)"
     ],
     [
      "sac",
      "bag (masc.)"
     ],
     [
      "et",
      "and"
     ],
     [
      "j’",
      "I (je, shortened before a vowel)"
     ],
     [
      "ai",
      "have (avoir, 'je' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "stylo",
      "pen (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Nous sommes en avance. Vous êtes aussi dans le groupe ?",
    "en": "We’re early. Are you also in the group?",
    "words": [
     [
      "Nous",
      "we (subject pronoun)"
     ],
     [
      "sommes",
      "are (être, 'nous' form)"
     ],
     [
      "en",
      "in (part of 'en avance')"
     ],
     [
      "avance",
      "advance (part of 'en avance')"
     ],
     [
      "Vous",
      "you (plural or formal subject pronoun)"
     ],
     [
      "êtes",
      "are (être, 'vous' form)"
     ],
     [
      "aussi",
      "also"
     ],
     [
      "dans",
      "in"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "groupe",
      "group (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, nous sommes là. Ils sont avec nous.",
    "en": "Yes, we’re here. They’re with us.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "nous",
      "we (subject pronoun)"
     ],
     [
      "sommes",
      "are (être, 'nous' form)"
     ],
     [
      "là",
      "there"
     ],
     [
      "Ils",
      "they (masculine or mixed subject pronoun)"
     ],
     [
      "sont",
      "are (être, 'ils' form)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "nous",
      "us (stressed pronoun)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Et les filles ? Elles sont où ?",
    "en": "And the girls? Where are they?",
    "words": [
     [
      "Et",
      "and"
     ],
     [
      "les",
      "the (plural, feminine here)"
     ],
     [
      "filles",
      "girls (fem.)"
     ],
     [
      "Elles",
      "they (feminine subject pronoun)"
     ],
     [
      "sont",
      "are (être, 'elles' form)"
     ],
     [
      "où",
      "where"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Lina ? Elle est ici, avec moi.",
    "en": "Lina? She’s here, with me.",
    "words": [
     [
      "Lina",
      "Lina (name)"
     ],
     [
      "Elle",
      "she (subject pronoun)"
     ],
     [
      "est",
      "is (être, 'elle' form)"
     ],
     [
      "ici",
      "here"
     ],
     [
      "avec",
      "with"
     ],
     [
      "moi",
      "me (stressed pronoun)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Super ! J’ai aussi mon livre.",
    "en": "Great! I have my book too.",
    "words": [
     [
      "Super",
      "great"
     ],
     [
      "J’",
      "I (je, shortened before a vowel)"
     ],
     [
      "ai",
      "have (avoir, 'je' form)"
     ],
     [
      "aussi",
      "also"
     ],
     [
      "mon",
      "my (masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "je",
    "en": "I",
    "say": "ZHUH",
    "cat": "Introductions",
    "ex": "Je suis ici.",
    "exEn": "I am here.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "fr": "tu",
    "en": "you (singular)",
    "say": "TEW",
    "cat": "Introductions",
    "ex": "Tu es gentil.",
    "exEn": "You are kind.",
    "exWords": [
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "es",
      "are (être, 'tu' form)"
     ],
     [
      "gentil",
      "kind (masc.)"
     ]
    ]
   },
   {
    "fr": "il",
    "en": "he; it",
    "say": "EEL",
    "cat": "Introductions",
    "ex": "Il est là.",
    "exEn": "He is there.",
    "exWords": [
     [
      "Il",
      "he (subject pronoun)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "là",
      "there"
     ]
    ]
   },
   {
    "fr": "elle",
    "en": "she; it",
    "say": "ELL",
    "cat": "Introductions",
    "ex": "Elle est là.",
    "exEn": "She is there.",
    "exWords": [
     [
      "Elle",
      "she (subject pronoun)"
     ],
     [
      "est",
      "is (être, 'elle' form)"
     ],
     [
      "là",
      "there"
     ]
    ]
   },
   {
    "fr": "nous",
    "en": "we",
    "say": "NOO",
    "cat": "Introductions",
    "ex": "Nous sommes prêts.",
    "exEn": "We are ready.",
    "exWords": [
     [
      "Nous",
      "we (subject pronoun)"
     ],
     [
      "sommes",
      "are (être, 'nous' form)"
     ],
     [
      "prêts",
      "ready (masc. plural)"
     ]
    ]
   },
   {
    "fr": "vous",
    "en": "you (plural or formal)",
    "say": "VOO",
    "cat": "Introductions",
    "ex": "Vous êtes ici.",
    "exEn": "You are here.",
    "exWords": [
     [
      "Vous",
      "you (plural or formal subject pronoun)"
     ],
     [
      "êtes",
      "are (être, 'vous' form)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "fr": "ils",
    "en": "they (masculine or mixed)",
    "say": "EEL",
    "cat": "Introductions",
    "ex": "Ils sont contents.",
    "exEn": "They are happy.",
    "exWords": [
     [
      "Ils",
      "they (masculine or mixed subject pronoun)"
     ],
     [
      "sont",
      "are (être, 'ils' form)"
     ],
     [
      "contents",
      "happy (masc. plural)"
     ]
    ]
   },
   {
    "fr": "elles",
    "en": "they (feminine)",
    "say": "ELL",
    "cat": "Introductions",
    "ex": "Elles sont ici.",
    "exEn": "They are here.",
    "exWords": [
     [
      "Elles",
      "they (feminine subject pronoun)"
     ],
     [
      "sont",
      "are (être, 'elles' form)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "fr": "être",
    "en": "to be",
    "say": "eh-TRUH",
    "cat": "Common Verbs",
    "ex": "Je veux être calme.",
    "exEn": "I want to be calm.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'je' form)"
     ],
     [
      "être",
      "be (être, infinitive)"
     ],
     [
      "calme",
      "calm"
     ]
    ]
   },
   {
    "fr": "avoir",
    "en": "to have",
    "say": "ah-VWAHR",
    "cat": "Common Verbs",
    "ex": "J'aime avoir du temps.",
    "exEn": "I like having time.",
    "exWords": [
     [
      "J’",
      "I (je, shortened before a vowel)"
     ],
     [
      "aime",
      "like (aimer, 'je' form)"
     ],
     [
      "avoir",
      "have (avoir, infinitive)"
     ],
     [
      "du",
      "some (partitive article, masc.)"
     ],
     [
      "temps",
      "time (masc.)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Pronouns and verb forms",
    "body": "A subject pronoun comes before the verb, and the verb changes with it. Être: je suis, tu es, il / elle est, nous sommes, vous êtes, ils sont. Avoir: j'ai, tu as, il / elle a, nous avons, vous avez, ils ont.",
    "examples": [
     {
      "fr": "Je suis prête.",
      "en": "I am ready."
     },
     {
      "fr": "Nous sommes en avance.",
      "en": "We are early."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does « tu » mean?",
    "options": [
     "I",
     "you (singular)",
     "we"
    ],
    "answer": "you (singular)",
    "explain": "« Tu » is used to address one person informally."
   },
   {
    "type": "mc",
    "q": "Which French verb means “to have”?",
    "options": [
     "être",
     "avoir",
     "nous"
    ],
    "answer": "avoir",
    "explain": "« Avoir » means “to have.”"
   },
   {
    "type": "fill",
    "q": "Nous ___ en avance.",
    "hint": "We are early. Use the form of être for « nous ».",
    "answer": "sommes",
    "explain": "« Nous sommes » means “we are.”"
   },
   {
    "type": "mc",
    "q": "What does “il” mean?",
    "options": [
     "he",
     "to be",
     "she"
    ],
    "answer": "he",
    "explain": "il means “he”."
   },
   {
    "type": "mc",
    "q": "What does “tu” mean?",
    "options": [
     "they (masculine or mixed)",
     "he",
     "you (singular)"
    ],
    "answer": "you (singular)",
    "explain": "tu means “you (singular)”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 2,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-002-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-002-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-002-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "little-words",
  "title": "Little Words",
  "fr": "Les petits mots",
  "topics": [
   "Tiny 1000",
   "Words 11-20"
  ],
  "description": "Learn ten useful little French words as Adrien and Marinette make plans for lunch.",
  "objectives": [
   "Recognize ten common French words.",
   "Understand simple plans and choices.",
   "Use ne...pas to make a sentence negative."
  ],
  "intro": "Adrien and Marinette are friends in France, planning lunch near their school. Listen for the little words that connect their ideas.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Tu vas à l'école avec moi ?",
    "en": "Hello, Marinette! Are you going to school with me?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Tu",
      "you (informal)"
     ],
     [
      "vas",
      "go (aller, tu form)"
     ],
     [
      "à",
      "to"
     ],
     [
      "l'",
      "the (fem., shortened)"
     ],
     [
      "école",
      "school (fem.)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui ! Le livre de français est dans mon sac.",
    "en": "Yes! The French book is in my bag.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Le",
      "the (masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ],
     [
      "de",
      "of"
     ],
     [
      "français",
      "French (language, masc.)"
     ],
     [
      "est",
      "is (être, il/elle form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "mon",
      "my (masc.)"
     ],
     [
      "sac",
      "bag (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Tu veux du pain ou une pomme pour le déjeuner ?",
    "en": "Do you want bread or an apple for lunch?",
    "words": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "veux",
      "want (vouloir, tu form)"
     ],
     [
      "du",
      "some (masc. partitive article)"
     ],
     [
      "pain",
      "bread (masc.)"
     ],
     [
      "ou",
      "or"
     ],
     [
      "une",
      "a (fem.)"
     ],
     [
      "pomme",
      "apple (fem.)"
     ],
     [
      "pour",
      "for"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "déjeuner",
      "lunch (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Une pomme, merci, mais je ne veux pas de pain.",
    "en": "An apple, thanks, but I don't want bread.",
    "words": [
     [
      "Une",
      "a (fem.)"
     ],
     [
      "pomme",
      "apple (fem.)"
     ],
     [
      "merci",
      "thank you"
     ],
     [
      "mais",
      "but"
     ],
     [
      "je",
      "I"
     ],
     [
      "ne",
      "not (first half of negation)"
     ],
     [
      "veux",
      "want (vouloir, je form)"
     ],
     [
      "pas",
      "not (second half of negation)"
     ],
     [
      "de",
      "any (partitive article)"
     ],
     [
      "pain",
      "bread (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "D'accord. La boulangerie est à côté de l'école.",
    "en": "Okay. The bakery is next to the school.",
    "words": [
     [
      "D'",
      "of (de, shortened)"
     ],
     [
      "accord",
      "agreement (masc.; together: okay)"
     ],
     [
      "La",
      "the (fem.)"
     ],
     [
      "boulangerie",
      "bakery (fem.)"
     ],
     [
      "est",
      "is (être, elle form)"
     ],
     [
      "à",
      "at"
     ],
     [
      "côté",
      "side (masc.)"
     ],
     [
      "de",
      "of"
     ],
     [
      "l'",
      "the (fem., shortened)"
     ],
     [
      "école",
      "school (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "C'est parfait pour moi !",
    "en": "That's perfect for me!",
    "words": [
     [
      "C'",
      "it/this (ce, shortened)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "parfait",
      "perfect"
     ],
     [
      "pour",
      "for"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Tu viens de Paris ?",
    "en": "Are you from Paris?",
    "words": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "viens",
      "come (venir, tu form)"
     ],
     [
      "de",
      "from"
     ],
     [
      "Paris",
      "Paris (city)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, et j'habite ici.",
    "en": "Yes, and I live here.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "et",
      "and"
     ],
     [
      "j'",
      "I (je, shortened before a vowel)"
     ],
     [
      "habite",
      "live (habiter, je form)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "de",
    "en": "of, from",
    "say": "DUH",
    "cat": "Introductions",
    "ex": "Je viens de Paris.",
    "exEn": "I come from Paris.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "viens",
      "come (venir, je form)"
     ],
     [
      "de",
      "from"
     ],
     [
      "Paris",
      "Paris (city)"
     ]
    ]
   },
   {
    "fr": "à",
    "en": "to, at",
    "say": "AH",
    "cat": "Directions",
    "ex": "Je suis à la maison.",
    "exEn": "I am at home.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "suis",
      "am (être, je form)"
     ],
     [
      "à",
      "at"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "maison",
      "house (fem.)"
     ]
    ]
   },
   {
    "fr": "et",
    "en": "and",
    "say": "AY",
    "cat": "Everyday Expressions",
    "ex": "Paul et Marie parlent.",
    "exEn": "Paul and Marie are talking.",
    "exWords": [
     [
      "Paul",
      "Paul (name)"
     ],
     [
      "et",
      "and"
     ],
     [
      "Marie",
      "Marie (name)"
     ],
     [
      "parlent",
      "speak (parler, ils/elles form)"
     ]
    ]
   },
   {
    "fr": "ou",
    "en": "or",
    "say": "OO",
    "cat": "Food & Drink",
    "ex": "Tu veux du thé ou du café ?",
    "exEn": "Do you want tea or coffee?",
    "exWords": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "veux",
      "want (vouloir, tu form)"
     ],
     [
      "du",
      "some (masc. partitive article)"
     ],
     [
      "thé",
      "tea (masc.)"
     ],
     [
      "ou",
      "or"
     ],
     [
      "du",
      "some (masc. partitive article)"
     ],
     [
      "café",
      "coffee (masc.)"
     ]
    ]
   },
   {
    "fr": "mais",
    "en": "but",
    "say": "MEH",
    "cat": "Everyday Expressions",
    "ex": "Je veux sortir, mais il pleut.",
    "exEn": "I want to go out, but it’s raining.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "veux",
      "want (vouloir, je form)"
     ],
     [
      "sortir",
      "to go out (sortir, infinitive)"
     ],
     [
      "mais",
      "but"
     ],
     [
      "il",
      "it"
     ],
     [
      "pleut",
      "rains (pleuvoir, il form)"
     ]
    ]
   },
   {
    "fr": "dans",
    "en": "in, inside",
    "say": "DAHN",
    "cat": "Daily Life",
    "ex": "Le livre est dans le sac.",
    "exEn": "The book is in the bag.",
    "exWords": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "sac",
      "bag (masc.)"
     ]
    ]
   },
   {
    "fr": "pour",
    "en": "for",
    "say": "POOR",
    "cat": "Food & Drink",
    "ex": "Ce cadeau est pour toi.",
    "exEn": "This gift is for you.",
    "exWords": [
     [
      "Ce",
      "this (masc.)"
     ],
     [
      "cadeau",
      "gift (masc.)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "pour",
      "for"
     ],
     [
      "toi",
      "you"
     ]
    ]
   },
   {
    "fr": "avec",
    "en": "with",
    "say": "ah-VEK",
    "cat": "Everyday Expressions",
    "ex": "Je mange avec ma sœur.",
    "exEn": "I eat with my sister.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "mange",
      "eat (manger, je form)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "ma",
      "my (fem.)"
     ],
     [
      "sœur",
      "sister (fem.)"
     ]
    ]
   },
   {
    "fr": "ne...pas",
    "en": "not",
    "say": "nuh PAH",
    "cat": "Common Verbs",
    "ex": "Je ne parle pas anglais.",
    "exEn": "I don’t speak English.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "ne",
      "not (first half of negation)"
     ],
     [
      "parle",
      "speak (parler, je form)"
     ],
     [
      "pas",
      "not (second half of negation)"
     ],
     [
      "anglais",
      "English (masc., language)"
     ]
    ]
   },
   {
    "fr": "oui",
    "en": "yes",
    "say": "WEE",
    "cat": "Greetings",
    "ex": "Oui, je comprends.",
    "exEn": "Yes, I understand.",
    "exWords": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I"
     ],
     [
      "comprends",
      "understand (comprendre, je form)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Making a sentence negative",
    "body": "Put ne before the verb and pas after it: Je ne parle pas français. Before a vowel, ne becomes n' (Je n'ai pas faim). After a negative, du, de la, un and une usually become de: Je ne veux pas de pain.",
    "examples": [
     {
      "fr": "Je ne veux pas de pain.",
      "en": "I don't want bread."
     },
     {
      "fr": "Je ne parle pas français.",
      "en": "I don't speak French."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does ou mean?",
    "options": [
     "and",
     "or",
     "but"
    ],
    "answer": "or",
    "explain": "Ou gives a choice between two things."
   },
   {
    "type": "mc",
    "q": "Which phrase means “I don't want bread”?",
    "options": [
     "Je veux du pain.",
     "Je ne veux pas de pain.",
     "Je veux une pomme."
    ],
    "answer": "Je ne veux pas de pain.",
    "explain": "Ne...pas makes the sentence negative."
   },
   {
    "type": "fill",
    "q": "Je vais ___ l'école.",
    "hint": "to",
    "answer": "à",
    "explain": "À can mean “to,” as in going to school."
   },
   {
    "type": "mc",
    "q": "What does “de” mean?",
    "options": [
     "to, at",
     "not",
     "of, from"
    ],
    "answer": "of, from",
    "explain": "de means “of, from”."
   },
   {
    "type": "mc",
    "q": "What does “à” mean?",
    "options": [
     "of, from",
     "and",
     "to, at"
    ],
    "answer": "to, at",
    "explain": "à means “to, at”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 3,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-003-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-003-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-003-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "questions-and-politeness",
  "title": "Questions and Politeness",
  "fr": "Questions et politesse",
  "topics": [
   "Tiny 1000",
   "Words 21-30"
  ],
  "description": "Learn useful French question words and polite expressions for everyday conversations.",
  "objectives": [
   "Ask who, what, where, when, how, and why.",
   "Greet someone and say thank you.",
   "Use “please” and “sorry” politely."
  ],
  "intro": "Adrien and Marinette stop at a bakery on their way to school. They chat and decide what to order.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Où est la boulangerie ?",
    "en": "Hello, Marinette! Where is the bakery?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Où",
      "where"
     ],
     [
      "est",
      "is (être, 'elle' form)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "boulangerie",
      "bakery (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Elle est près de l'école.",
    "en": "It's near the school.",
    "words": [
     [
      "Elle",
      "she"
     ],
     [
      "est",
      "is (être, 'elle' form)"
     ],
     [
      "près",
      "near"
     ],
     [
      "de",
      "of"
     ],
     [
      "l'",
      "the (fem., shortened)"
     ],
     [
      "école",
      "school (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci. Quand ouvre-t-elle ?",
    "en": "Thanks. When does it open?",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "Quand",
      "when"
     ],
     [
      "ouvre",
      "opens (ouvrir, 'elle' form)"
     ],
     [
      "-t-",
      "linking sound (inversion)"
     ],
     [
      "elle",
      "she (inverted subject)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "À neuf heures. Pourquoi ?",
    "en": "At nine o'clock. Why?",
    "words": [
     [
      "À",
      "at"
     ],
     [
      "neuf",
      "nine"
     ],
     [
      "heures",
      "hours (fem., plural)"
     ],
     [
      "Pourquoi",
      "why"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je veux du pain. Que veux-tu ?",
    "en": "I want some bread. What do you want?",
    "words": [
     [
      "Je",
      "I"
     ],
     [
      "veux",
      "want (vouloir, 'je' form)"
     ],
     [
      "du",
      "some (de + le; masc.)"
     ],
     [
      "pain",
      "bread (masc.)"
     ],
     [
      "Que",
      "what"
     ],
     [
      "veux",
      "want (vouloir, 'tu' form)"
     ],
     [
      "tu",
      "you (inverted subject)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Un croissant, s'il te plaît.",
    "en": "A croissant, please.",
    "words": [
     [
      "Un",
      "a (masc.)"
     ],
     [
      "croissant",
      "croissant (masc.)"
     ],
     [
      "s'",
      "if (si, shortened)"
     ],
     [
      "il",
      "it"
     ],
     [
      "te",
      "you (indirect object)"
     ],
     [
      "plaît",
      "pleases (plaire, 'il' form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Pardon, Marinette, qui arrive ?",
    "en": "Excuse me, Marinette, who's coming?",
    "words": [
     [
      "Pardon",
      "excuse me"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "qui",
      "who"
     ],
     [
      "arrive",
      "arrives (arriver, 'il/elle' form)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "C'est Alya ! Comment vas-tu ?",
    "en": "It's Alya! How are you?",
    "words": [
     [
      "C'",
      "this/it (ce, shortened)"
     ],
     [
      "est",
      "is (être, 'il/elle' form)"
     ],
     [
      "Alya",
      "Alya (name)"
     ],
     [
      "Comment",
      "how"
     ],
     [
      "vas",
      "go (aller, 'tu' form)"
     ],
     [
      "tu",
      "you"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "qui",
    "en": "who",
    "say": "KEE",
    "cat": "Introductions",
    "ex": "Qui est là ?",
    "exEn": "Who is there?",
    "exWords": [
     [
      "Qui",
      "who"
     ],
     [
      "est",
      "is (être, 'il/elle' form)"
     ],
     [
      "là",
      "there"
     ]
    ]
   },
   {
    "fr": "que",
    "en": "what",
    "say": "KUH",
    "cat": "Everyday Expressions",
    "ex": "Que fais-tu ?",
    "exEn": "What are you doing?",
    "exWords": [
     [
      "Que",
      "what"
     ],
     [
      "fais",
      "do (faire, 'tu' form)"
     ],
     [
      "tu",
      "you (inverted subject)"
     ]
    ]
   },
   {
    "fr": "où",
    "en": "where",
    "say": "OO",
    "cat": "Directions",
    "ex": "Où est la gare ?",
    "exEn": "Where is the station?",
    "exWords": [
     [
      "Où",
      "where"
     ],
     [
      "est",
      "is (être, 'elle' form)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "gare",
      "train station (fem.)"
     ]
    ]
   },
   {
    "fr": "quand",
    "en": "when",
    "say": "KAHN",
    "cat": "Time & Days",
    "ex": "Tu pars quand ?",
    "exEn": "When are you leaving?",
    "exWords": [
     [
      "Tu",
      "you"
     ],
     [
      "pars",
      "leave (partir, 'tu' form)"
     ],
     [
      "quand",
      "when"
     ]
    ]
   },
   {
    "fr": "comment",
    "en": "how",
    "say": "koh-MAHN",
    "cat": "Introductions",
    "ex": "Comment ça va ?",
    "exEn": "How are you?",
    "exWords": [
     [
      "Comment",
      "how"
     ],
     [
      "ça",
      "that/it"
     ],
     [
      "va",
      "goes (aller, 'ça' form)"
     ]
    ]
   },
   {
    "fr": "pourquoi",
    "en": "why",
    "say": "poor-KWAH",
    "cat": "Everyday Expressions",
    "ex": "Pourquoi tu pars ?",
    "exEn": "Why are you leaving?",
    "exWords": [
     [
      "Pourquoi",
      "why"
     ],
     [
      "tu",
      "you"
     ],
     [
      "pars",
      "leave (partir, 'tu' form)"
     ]
    ]
   },
   {
    "fr": "bonjour",
    "en": "hello",
    "say": "bohn-ZHOOR",
    "cat": "Greetings",
    "ex": "Bonjour, madame !",
    "exEn": "Hello, madam!",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "madame",
      "ma'am (fem. title)"
     ]
    ]
   },
   {
    "fr": "merci",
    "en": "thank you",
    "say": "mehr-SEE",
    "cat": "Everyday Expressions",
    "ex": "Merci pour votre aide.",
    "exEn": "Thank you for your help.",
    "exWords": [
     [
      "Merci",
      "thank you"
     ],
     [
      "pour",
      "for"
     ],
     [
      "votre",
      "your (formal/plural)"
     ],
     [
      "aide",
      "help (fem.)"
     ]
    ]
   },
   {
    "fr": "s'il vous plaît",
    "en": "please",
    "say": "seel voo PLEH",
    "cat": "Shopping",
    "ex": "Un café, s'il vous plaît.",
    "exEn": "A coffee, please.",
    "exWords": [
     [
      "Un",
      "a (masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ],
     [
      "s'",
      "if (si, shortened)"
     ],
     [
      "il",
      "it"
     ],
     [
      "vous",
      "you (formal/plural)"
     ],
     [
      "plaît",
      "pleases (plaire, 'il' form)"
     ]
    ]
   },
   {
    "fr": "pardon",
    "en": "sorry; excuse me",
    "say": "par-DOHN",
    "cat": "Everyday Expressions",
    "ex": "Pardon, où est la sortie ?",
    "exEn": "Excuse me, where is the exit?",
    "exWords": [
     [
      "Pardon",
      "excuse me"
     ],
     [
      "où",
      "where"
     ],
     [
      "est",
      "is (être, 'elle' form)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "sortie",
      "exit (fem.)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Question words at the start",
    "body": "Question words usually start the sentence: où (where), quand (when), comment (how), pourquoi (why). In casual speech keep normal order (Comment tu vas ?). More formally, swap verb and subject: Quand ouvre-t-elle ?",
    "examples": [
     {
      "fr": "Où est la boulangerie ?",
      "en": "Where is the bakery?"
     },
     {
      "fr": "Comment tu vas ?",
      "en": "How are you?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which French word means “where”?",
    "options": [
     "où",
     "qui",
     "quand"
    ],
    "answer": "où",
    "explain": "“Où” means “where.”"
   },
   {
    "type": "mc",
    "q": "How do you say “thank you” in French?",
    "options": [
     "bonjour",
     "merci",
     "pardon"
    ],
    "answer": "merci",
    "explain": "“Merci” means “thank you.”"
   },
   {
    "type": "fill",
    "q": "___ est la boulangerie ?",
    "hint": "Where",
    "answer": "Où",
    "explain": "“Où” means “where” and begins this question."
   },
   {
    "type": "mc",
    "q": "What does “quand” mean?",
    "options": [
     "what",
     "when",
     "please"
    ],
    "answer": "when",
    "explain": "quand means “when”."
   },
   {
    "type": "mc",
    "q": "What does “s'il vous plaît” mean?",
    "options": [
     "who",
     "please",
     "where"
    ],
    "answer": "please",
    "explain": "s'il vous plaît means “please”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 4,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-004-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-004-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-004-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "first-verbs",
  "title": "First Verbs",
  "fr": "Les premiers verbes",
  "topics": [
   "Tiny 1000",
   "Words 31-40"
  ],
  "description": "Learn common French verbs through a friendly conversation in Paris.",
  "objectives": [
   "Recognize common French verbs.",
   "Understand the verbs in a short conversation.",
   "Use aller + an infinitive to talk about the near future."
  ],
  "intro": "Adrien and Marinette are meeting after class in Paris. They make plans to visit a café and do their homework.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Salut, Marinette ! Tu veux aller au café avec moi ?",
    "en": "Hi, Marinette! Do you want to go to the café with me?",
    "words": [
     [
      "Salut",
      "hi"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Tu",
      "you (subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'tu' form)"
     ],
     [
      "aller",
      "to go (aller, infinitive)"
     ],
     [
      "au",
      "to the (à + le; masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui ! Je peux venir après les cours.",
    "en": "Yes! I can come after class.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "peux",
      "can (pouvoir, 'je' form)"
     ],
     [
      "venir",
      "to come (venir, infinitive)"
     ],
     [
      "après",
      "after"
     ],
     [
      "les",
      "the (fem. plural)"
     ],
     [
      "cours",
      "classes (masc. plural)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Super. On peut parler et prendre un chocolat chaud.",
    "en": "Great. We can talk and get a hot chocolate.",
    "words": [
     [
      "Super",
      "great"
     ],
     [
      "On",
      "we/one (subject pronoun)"
     ],
     [
      "peut",
      "can (pouvoir, 'on' form)"
     ],
     [
      "parler",
      "to talk (parler, infinitive)"
     ],
     [
      "et",
      "and"
     ],
     [
      "prendre",
      "to have/take (prendre, infinitive)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "chocolat",
      "chocolate (masc.)"
     ],
     [
      "chaud",
      "hot (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "D’accord. Tu sais où il est ?",
    "en": "Okay. Do you know where it is?",
    "words": [
     [
      "D’",
      "of (de, shortened before a vowel)"
     ],
     [
      "accord",
      "agreement (masc.)"
     ],
     [
      "Tu",
      "you (subject pronoun)"
     ],
     [
      "sais",
      "know (savoir, 'tu' form)"
     ],
     [
      "où",
      "where"
     ],
     [
      "il",
      "he/it (subject pronoun)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, je le sais. Je vais te dire comment y aller.",
    "en": "Yes, I know. I’m going to tell you how to get there.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "le",
      "it (direct object pronoun)"
     ],
     [
      "sais",
      "know (savoir, 'je' form)"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "vais",
      "go (aller, 'je' form)"
     ],
     [
      "te",
      "to you (object pronoun)"
     ],
     [
      "dire",
      "to tell (dire, infinitive)"
     ],
     [
      "comment",
      "how"
     ],
     [
      "y",
      "there"
     ],
     [
      "aller",
      "to go (aller, infinitive)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Merci ! Tu vois la boulangerie ? Le café est à côté.",
    "en": "Thanks! Do you see the bakery? The café is next to it.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "Tu",
      "you (subject pronoun)"
     ],
     [
      "vois",
      "see (voir, 'tu' form)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "boulangerie",
      "bakery (fem.)"
     ],
     [
      "Le",
      "the (masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "à",
      "at"
     ],
     [
      "côté",
      "side (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui. Qu’est-ce qu’on fait après ?",
    "en": "Yes. What shall we do afterward?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Qu’",
      "what (que, shortened before a vowel)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "ce",
      "it (part of question phrase)"
     ],
     [
      "qu’",
      "that (que, shortened before a vowel)"
     ],
     [
      "on",
      "we/one (subject pronoun)"
     ],
     [
      "fait",
      "do (faire, 'on' form)"
     ],
     [
      "après",
      "after"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "On va faire nos devoirs, puis je veux rentrer.",
    "en": "We’re going to do our homework, then I want to go home.",
    "words": [
     [
      "On",
      "we/one (subject pronoun)"
     ],
     [
      "va",
      "go (aller, 'on' form)"
     ],
     [
      "faire",
      "to do (faire, infinitive)"
     ],
     [
      "nos",
      "our (plural possessive)"
     ],
     [
      "devoirs",
      "homework (masc. plural)"
     ],
     [
      "puis",
      "then"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'je' form)"
     ],
     [
      "rentrer",
      "to return home (rentrer, infinitive)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "aller",
    "en": "to go",
    "say": "ah-LAY",
    "cat": "Travel",
    "ex": "Je vais à l'école.",
    "exEn": "I go to school.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "vais",
      "go (aller, 'je' form)"
     ],
     [
      "à",
      "to"
     ],
     [
      "l'",
      "the (fem., la shortened before a vowel)"
     ],
     [
      "école",
      "school (fem.)"
     ]
    ]
   },
   {
    "fr": "faire",
    "en": "to do; to make",
    "say": "FEHR",
    "cat": "Daily Life",
    "ex": "Je fais du café.",
    "exEn": "I make coffee.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "fais",
      "make (faire, 'je' form)"
     ],
     [
      "du",
      "some (de + le; masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ]
    ]
   },
   {
    "fr": "dire",
    "en": "to say; to tell",
    "say": "DEER",
    "cat": "Everyday Expressions",
    "ex": "Il dit bonjour.",
    "exEn": "He says hello.",
    "exWords": [
     [
      "Il",
      "he (subject pronoun)"
     ],
     [
      "dit",
      "says (dire, 'il' form)"
     ],
     [
      "bonjour",
      "hello"
     ]
    ]
   },
   {
    "fr": "voir",
    "en": "to see",
    "say": "VWAR",
    "cat": "Common Verbs",
    "ex": "Je vois un chien.",
    "exEn": "I see a dog.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "vois",
      "see (voir, 'je' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "chien",
      "dog (masc.)"
     ]
    ]
   },
   {
    "fr": "pouvoir",
    "en": "to be able to; can",
    "say": "poo-VWAR",
    "cat": "Common Verbs",
    "ex": "Tu peux venir ?",
    "exEn": "Can you come?",
    "exWords": [
     [
      "Tu",
      "you (subject pronoun)"
     ],
     [
      "peux",
      "can (pouvoir, 'tu' form)"
     ],
     [
      "venir",
      "to come (venir, infinitive)"
     ]
    ]
   },
   {
    "fr": "vouloir",
    "en": "to want",
    "say": "voo-LWAR",
    "cat": "Common Verbs",
    "ex": "Je veux de l'eau.",
    "exEn": "I want some water.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'je' form)"
     ],
     [
      "de",
      "some (partitive marker)"
     ],
     [
      "l'",
      "the (fem., la shortened before a vowel)"
     ],
     [
      "eau",
      "water (fem.)"
     ]
    ]
   },
   {
    "fr": "savoir",
    "en": "to know",
    "say": "sah-VWAR",
    "cat": "Common Verbs",
    "ex": "Je sais la réponse.",
    "exEn": "I know the answer.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "sais",
      "know (savoir, 'je' form)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "réponse",
      "answer (fem.)"
     ]
    ]
   },
   {
    "fr": "venir",
    "en": "to come",
    "say": "vuh-NEER",
    "cat": "Travel",
    "ex": "Elle vient ce soir.",
    "exEn": "She is coming tonight.",
    "exWords": [
     [
      "Elle",
      "she (subject pronoun)"
     ],
     [
      "vient",
      "comes (venir, 'elle' form)"
     ],
     [
      "ce",
      "this"
     ],
     [
      "soir",
      "evening (masc.)"
     ]
    ]
   },
   {
    "fr": "prendre",
    "en": "to take",
    "say": "PRAHNDR",
    "cat": "Common Verbs",
    "ex": "Nous prenons le bus.",
    "exEn": "We take the bus.",
    "exWords": [
     [
      "Nous",
      "we (subject pronoun)"
     ],
     [
      "prenons",
      "take (prendre, 'nous' form)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "bus",
      "bus (masc.)"
     ]
    ]
   },
   {
    "fr": "parler",
    "en": "to speak; to talk",
    "say": "par-LAY",
    "cat": "Common Verbs",
    "ex": "Ils parlent français.",
    "exEn": "They speak French.",
    "exWords": [
     [
      "Ils",
      "they (masculine subject pronoun)"
     ],
     [
      "parlent",
      "speak (parler, 'ils' form)"
     ],
     [
      "français",
      "French"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Aller + infinitive",
    "body": "For the near future, use the present of aller + an infinitive: je vais, tu vas, il / on va, nous allons, vous allez, ils vont. Je vais dire = I am going to tell. In the negative, wrap aller: Je ne vais pas sortir.",
    "examples": [
     {
      "fr": "Je vais parler avec Adrien.",
      "en": "I am going to talk with Adrien."
     },
     {
      "fr": "On va prendre un café.",
      "en": "We are going to have a coffee."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does pouvoir mean?",
    "options": [
     "to see",
     "to be able to; can",
     "to come"
    ],
    "answer": "to be able to; can",
    "explain": "Pouvoir means “to be able to” or “can.”"
   },
   {
    "type": "mc",
    "q": "Which sentence means “I want to go”?",
    "options": [
     "Je veux aller.",
     "Je sais venir.",
     "Je peux voir."
    ],
    "answer": "Je veux aller.",
    "explain": "Je veux means “I want,” and aller means “to go.”"
   },
   {
    "type": "fill",
    "q": "Je ___ te dire le chemin.",
    "hint": "I am going to (near future)",
    "answer": "vais",
    "explain": "Use vais, the je form of aller, before an infinitive to express the near future."
   },
   {
    "type": "mc",
    "q": "What does “voir” mean?",
    "options": [
     "to say",
     "to know",
     "to see"
    ],
    "answer": "to see",
    "explain": "voir means “to see”."
   },
   {
    "type": "mc",
    "q": "What does “pouvoir” mean?",
    "options": [
     "to be able to",
     "to do",
     "to take"
    ],
    "answer": "to be able to",
    "explain": "pouvoir means “to be able to”."
   },
   {
    "type": "mc",
    "q": "What does “je” mean?",
    "options": [
     "I",
     "they (masculine or mixed)",
     "you (singular)"
    ],
    "answer": "I",
    "explain": "je means “I”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 5,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-005-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-005-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-005-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "people-and-family",
  "title": "People and Family",
  "fr": "Les personnes et la famille",
  "topics": [
   "Tiny 1000",
   "Words 41-50"
  ],
  "description": "Learn ten French words for people and family members through a short conversation between friends.",
  "objectives": [
   "Recognize ten words for people and family members.",
   "Use un and une with common nouns.",
   "Understand a simple conversation about a family."
  ],
  "intro": "Adrien and Marinette meet in a park in France. They see a family nearby and talk about the people around them.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Tu vois un homme ?",
    "en": "Hello, Marinette! Do you see a man?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Tu",
      "you (informal subject)"
     ],
     [
      "vois",
      "see (voir, tu form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "homme",
      "man (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, et une femme avec lui.",
    "en": "Yes, and a woman with him.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "et",
      "and"
     ],
     [
      "une",
      "a (fem.)"
     ],
     [
      "femme",
      "woman (fem.)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "lui",
      "him"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Leur enfant est très gentil.",
    "en": "Their child is very nice.",
    "words": [
     [
      "Leur",
      "their (possessive determiner)"
     ],
     [
      "enfant",
      "child (masc.)"
     ],
     [
      "est",
      "is (être, 3rd-person singular)"
     ],
     [
      "très",
      "very"
     ],
     [
      "gentil",
      "kind (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "C’est un ami de mon frère.",
    "en": "He’s a friend of my brother.",
    "words": [
     [
      "C’",
      "this/that (ce, shortened before est)"
     ],
     [
      "est",
      "is (être, 3rd-person singular)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "ami",
      "friend (masc.)"
     ],
     [
      "de",
      "of"
     ],
     [
      "mon",
      "my (masc.)"
     ],
     [
      "frère",
      "brother (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Voici une famille. Le père est là.",
    "en": "Here is a family. The father is there.",
    "words": [
     [
      "Voici",
      "here is"
     ],
     [
      "une",
      "a (fem.)"
     ],
     [
      "famille",
      "family (fem.)"
     ],
     [
      "Le",
      "the (masc.)"
     ],
     [
      "père",
      "father (masc.)"
     ],
     [
      "est",
      "is (être, 3rd-person singular)"
     ],
     [
      "là",
      "there"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, une personne attend sa sœur.",
    "en": "Yes, someone is waiting for their sister.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "une",
      "a (fem.)"
     ],
     [
      "personne",
      "person (fem.)"
     ],
     [
      "attend",
      "waits for (attendre, 3rd-person singular)"
     ],
     [
      "sa",
      "her/his (fem. noun)"
     ],
     [
      "sœur",
      "sister (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Où est la mère ?",
    "en": "Where is the mother?",
    "words": [
     [
      "Où",
      "where"
     ],
     [
      "est",
      "is (être, 3rd-person singular)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "mère",
      "mother (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Elle est ici, avec son frère.",
    "en": "She is here, with her brother.",
    "words": [
     [
      "Elle",
      "she"
     ],
     [
      "est",
      "is (être, 3rd-person singular)"
     ],
     [
      "ici",
      "here"
     ],
     [
      "avec",
      "with"
     ],
     [
      "son",
      "her/his (masc. noun)"
     ],
     [
      "frère",
      "brother (masc.)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "un homme",
    "en": "man",
    "say": "uhn OHM",
    "cat": "Introductions",
    "ex": "L'homme parle avec son fils.",
    "exEn": "The man talks with his son.",
    "exWords": [
     [
      "L'",
      "the (masc., shortened)"
     ],
     [
      "homme",
      "man (masc.)"
     ],
     [
      "parle",
      "speaks (parler, 3rd-person singular)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "son",
      "his (masc. noun)"
     ],
     [
      "fils",
      "son (masc.)"
     ]
    ]
   },
   {
    "fr": "une femme",
    "en": "woman",
    "say": "ewn FAM",
    "cat": "Introductions",
    "ex": "La femme travaille ici.",
    "exEn": "The woman works here.",
    "exWords": [
     [
      "La",
      "the (fem.)"
     ],
     [
      "femme",
      "woman (fem.)"
     ],
     [
      "travaille",
      "works (travailler, 3rd-person singular)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "fr": "un enfant",
    "en": "child",
    "say": "uhn ahn-FAHN",
    "cat": "Family",
    "ex": "L'enfant joue dans le jardin.",
    "exEn": "The child plays in the garden.",
    "exWords": [
     [
      "L'",
      "the (masc., shortened)"
     ],
     [
      "enfant",
      "child (masc.)"
     ],
     [
      "joue",
      "plays (jouer, 3rd-person singular)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "jardin",
      "garden (masc.)"
     ]
    ]
   },
   {
    "fr": "un ami",
    "en": "friend",
    "say": "uhn ah-MEE",
    "cat": "Introductions",
    "ex": "Mon ami arrive ce soir.",
    "exEn": "My friend is arriving this evening.",
    "exWords": [
     [
      "Mon",
      "my (masc.)"
     ],
     [
      "ami",
      "friend (masc.)"
     ],
     [
      "arrive",
      "arrives (arriver, 3rd-person singular)"
     ],
     [
      "ce",
      "this (masc.)"
     ],
     [
      "soir",
      "evening (masc.)"
     ]
    ]
   },
   {
    "fr": "une mère",
    "en": "mother",
    "say": "ewn MEHR",
    "cat": "Family",
    "ex": "Ma mère cuisine.",
    "exEn": "My mother is cooking.",
    "exWords": [
     [
      "Ma",
      "my (fem.)"
     ],
     [
      "mère",
      "mother (fem.)"
     ],
     [
      "cuisine",
      "cooks (cuisiner, 3rd-person singular)"
     ]
    ]
   },
   {
    "fr": "un père",
    "en": "father",
    "say": "uhn PEHR",
    "cat": "Family",
    "ex": "Mon père lit.",
    "exEn": "My father is reading.",
    "exWords": [
     [
      "Mon",
      "my (masc.)"
     ],
     [
      "père",
      "father (masc.)"
     ],
     [
      "lit",
      "reads (lire, 3rd-person singular)"
     ]
    ]
   },
   {
    "fr": "une famille",
    "en": "family",
    "say": "ewn fah-MEE",
    "cat": "Family",
    "ex": "Ma famille habite en France.",
    "exEn": "My family lives in France.",
    "exWords": [
     [
      "Ma",
      "my (fem.)"
     ],
     [
      "famille",
      "family (fem.)"
     ],
     [
      "habite",
      "lives (habiter, 3rd-person singular)"
     ],
     [
      "en",
      "in"
     ],
     [
      "France",
      "France"
     ]
    ]
   },
   {
    "fr": "une personne",
    "en": "person",
    "say": "ewn pair-SOHN",
    "cat": "Introductions",
    "ex": "Cette personne parle français.",
    "exEn": "This person speaks French.",
    "exWords": [
     [
      "Cette",
      "this (fem.)"
     ],
     [
      "personne",
      "person (fem.)"
     ],
     [
      "parle",
      "speaks (parler, 3rd-person singular)"
     ],
     [
      "français",
      "French (language)"
     ]
    ]
   },
   {
    "fr": "un frère",
    "en": "brother",
    "say": "uhn FREHR",
    "cat": "Family",
    "ex": "Mon frère aime le football.",
    "exEn": "My brother likes football.",
    "exWords": [
     [
      "Mon",
      "my (masc.)"
     ],
     [
      "frère",
      "brother (masc.)"
     ],
     [
      "aime",
      "likes (aimer, 3rd-person singular)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "football",
      "football (masc.)"
     ]
    ]
   },
   {
    "fr": "une sœur",
    "en": "sister",
    "say": "ewn SUHR",
    "cat": "Family",
    "ex": "Ma sœur chante bien.",
    "exEn": "My sister sings well.",
    "exWords": [
     [
      "Ma",
      "my (fem.)"
     ],
     [
      "sœur",
      "sister (fem.)"
     ],
     [
      "chante",
      "sings (chanter, 3rd-person singular)"
     ],
     [
      "bien",
      "well"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Un and une",
    "body": "Use un before a masculine noun and une before a feminine one: un homme, une femme, un livre, une maison. The plural of both is des. Learn every noun together with its article.",
    "examples": [
     {
      "fr": "un homme",
      "en": "a man"
     },
     {
      "fr": "une femme",
      "en": "a woman"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which French word means “mother”?",
    "options": [
     "un père",
     "une mère",
     "une sœur"
    ],
    "answer": "une mère",
    "explain": "Une mère means “a mother.”"
   },
   {
    "type": "mc",
    "q": "What does un ami mean?",
    "options": [
     "a friend",
     "a child",
     "a father"
    ],
    "answer": "a friend",
    "explain": "Un ami means “a friend.”"
   },
   {
    "type": "fill",
    "q": "C’est une ___.",
    "hint": "family",
    "answer": "famille",
    "explain": "Une famille means “a family.”"
   },
   {
    "type": "mc",
    "q": "What does “une sœur” mean?",
    "options": [
     "mother",
     "sister",
     "child"
    ],
    "answer": "sister",
    "explain": "une sœur means “sister”."
   },
   {
    "type": "mc",
    "q": "What does “une mère” mean?",
    "options": [
     "sister",
     "mother",
     "child"
    ],
    "answer": "mother",
    "explain": "une mère means “mother”."
   },
   {
    "type": "mc",
    "q": "What does “et” mean?",
    "options": [
     "not",
     "and",
     "in, inside"
    ],
    "answer": "and",
    "explain": "et means “and”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 6,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-006-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-006-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-006-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "time-words",
  "title": "Time Words",
  "fr": "Les mots du temps",
  "topics": [
   "Tiny 1000",
   "Words 51-60"
  ],
  "description": "Learn useful French words for talking about today, tomorrow, and other times.",
  "objectives": [
   "Say when something happens.",
   "Recognize words for parts of the day.",
   "Talk about days, weeks, and years."
  ],
  "intro": "In Paris, friends Adrien and Marinette are making plans. Listen for the French words they use to talk about time.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Qu'est-ce que tu fais aujourd'hui ?",
    "en": "Hi, Marinette! What are you doing today?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Qu'",
      "what (que, shortened before vowel)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "ce",
      "this (part of question phrase)"
     ],
     [
      "que",
      "that (introduces question clause)"
     ],
     [
      "tu",
      "you (informal)"
     ],
     [
      "fais",
      "do (faire, 'tu' form)"
     ],
     [
      "aujourd'hui",
      "today"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Je vais au café le matin. Et toi ?",
    "en": "I go to the café in the morning. And you?",
    "words": [
     [
      "Je",
      "I"
     ],
     [
      "vais",
      "go (aller, 'je' form)"
     ],
     [
      "au",
      "to the (à + le; masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "matin",
      "morning (masc.)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "toi",
      "you (stressed form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je travaille maintenant, mais je suis libre ce soir.",
    "en": "I'm working now, but I'm free this evening.",
    "words": [
     [
      "Je",
      "I"
     ],
     [
      "travaille",
      "work (travailler, 'je' form)"
     ],
     [
      "maintenant",
      "now"
     ],
     [
      "mais",
      "but"
     ],
     [
      "je",
      "I"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "libre",
      "free"
     ],
     [
      "ce",
      "this (masc.)"
     ],
     [
      "soir",
      "evening (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Super ! On peut se voir demain après le cours.",
    "en": "Great! We can see each other tomorrow after class.",
    "words": [
     [
      "Super",
      "great"
     ],
     [
      "On",
      "we/one (informal 'we')"
     ],
     [
      "peut",
      "can (pouvoir, 'on' form)"
     ],
     [
      "se",
      "each other (reflexive pronoun)"
     ],
     [
      "voir",
      "see (voir, infinitive)"
     ],
     [
      "demain",
      "tomorrow"
     ],
     [
      "après",
      "after"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "cours",
      "class/course (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui. Hier, j'ai étudié toute la journée.",
    "en": "Yes. Yesterday, I studied all day.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Hier",
      "yesterday"
     ],
     [
      "j'",
      "I (je, shortened before vowel)"
     ],
     [
      "ai",
      "have (avoir, 'je' form)"
     ],
     [
      "étudié",
      "studied (étudier, past participle)"
     ],
     [
      "toute",
      "all (fem. singular)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "journée",
      "day (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Tu étudies beaucoup chaque semaine !",
    "en": "You study a lot every week!",
    "words": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "étudies",
      "study (étudier, 'tu' form)"
     ],
     [
      "beaucoup",
      "a lot"
     ],
     [
      "chaque",
      "each"
     ],
     [
      "semaine",
      "week (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, mais j'aime prendre du temps pour mes amis.",
    "en": "Yes, but I like to make time for my friends.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "mais",
      "but"
     ],
     [
      "j'",
      "I (je, shortened before vowel)"
     ],
     [
      "aime",
      "like (aimer, 'je' form)"
     ],
     [
      "prendre",
      "take (prendre, infinitive)"
     ],
     [
      "du",
      "some (de + le; masc.)"
     ],
     [
      "temps",
      "time (masc.)"
     ],
     [
      "pour",
      "for"
     ],
     [
      "mes",
      "my (plural)"
     ],
     [
      "amis",
      "friends (masc. plural)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Moi aussi ! Un an, ça passe vite !",
    "en": "Me too! A year goes by fast!",
    "words": [
     [
      "Moi",
      "me (stressed form)"
     ],
     [
      "aussi",
      "too"
     ],
     [
      "Un",
      "one/a (masc.)"
     ],
     [
      "an",
      "year (masc.)"
     ],
     [
      "ça",
      "that/it"
     ],
     [
      "passe",
      "passes (passer, 'ça' form)"
     ],
     [
      "vite",
      "quickly"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "aujourd'hui",
    "en": "today",
    "say": "oh-zhoor-DWEE",
    "cat": "Time & Days",
    "ex": "Aujourd'hui, je travaille.",
    "exEn": "Today, I’m working.",
    "exWords": [
     [
      "Aujourd'hui",
      "today"
     ],
     [
      "je",
      "I"
     ],
     [
      "travaille",
      "work (travailler, 'je' form)"
     ]
    ]
   },
   {
    "fr": "demain",
    "en": "tomorrow",
    "say": "duh-MAN",
    "cat": "Time & Days",
    "ex": "Demain, je pars tôt.",
    "exEn": "Tomorrow, I’m leaving early.",
    "exWords": [
     [
      "Demain",
      "tomorrow"
     ],
     [
      "je",
      "I"
     ],
     [
      "pars",
      "leave (partir, 'je' form)"
     ],
     [
      "tôt",
      "early"
     ]
    ]
   },
   {
    "fr": "hier",
    "en": "yesterday",
    "say": "YAIR",
    "cat": "Time & Days",
    "ex": "Hier, j'ai travaillé.",
    "exEn": "Yesterday, I worked.",
    "exWords": [
     [
      "Hier",
      "yesterday"
     ],
     [
      "j'",
      "I (je, shortened before vowel)"
     ],
     [
      "ai",
      "have (avoir, 'je' form)"
     ],
     [
      "travaillé",
      "worked (travailler, past participle)"
     ]
    ]
   },
   {
    "fr": "maintenant",
    "en": "now",
    "say": "mant-NAHN",
    "cat": "Time & Days",
    "ex": "Maintenant, je comprends.",
    "exEn": "Now, I understand.",
    "exWords": [
     [
      "Maintenant",
      "now"
     ],
     [
      "je",
      "I"
     ],
     [
      "comprends",
      "understand (comprendre, 'je' form)"
     ]
    ]
   },
   {
    "fr": "le jour",
    "en": "day",
    "say": "luh ZHOOR",
    "cat": "Time & Days",
    "ex": "Le jour commence tôt.",
    "exEn": "The day starts early.",
    "exWords": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "jour",
      "day (masc.)"
     ],
     [
      "commence",
      "begins (commencer, 'il' form)"
     ],
     [
      "tôt",
      "early"
     ]
    ]
   },
   {
    "fr": "le matin",
    "en": "morning",
    "say": "luh ma-TAN",
    "cat": "Time & Days",
    "ex": "Le matin, je bois du café.",
    "exEn": "In the morning, I drink coffee.",
    "exWords": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "matin",
      "morning (masc.)"
     ],
     [
      "je",
      "I"
     ],
     [
      "bois",
      "drink (boire, 'je' form)"
     ],
     [
      "du",
      "some (de + le; masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ]
    ]
   },
   {
    "fr": "le soir",
    "en": "evening",
    "say": "luh SWAHR",
    "cat": "Time & Days",
    "ex": "Le soir, nous mangeons ensemble.",
    "exEn": "In the evening, we eat together.",
    "exWords": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "soir",
      "evening (masc.)"
     ],
     [
      "nous",
      "we"
     ],
     [
      "mangeons",
      "eat (manger, 'nous' form)"
     ],
     [
      "ensemble",
      "together"
     ]
    ]
   },
   {
    "fr": "un an",
    "en": "year",
    "say": "uh NAHN",
    "cat": "Time & Days",
    "ex": "Un an passe vite.",
    "exEn": "A year goes by quickly.",
    "exWords": [
     [
      "Un",
      "one/a (masc.)"
     ],
     [
      "an",
      "year (masc.)"
     ],
     [
      "passe",
      "passes (passer, 'il' form)"
     ],
     [
      "vite",
      "quickly"
     ]
    ]
   },
   {
    "fr": "le temps",
    "en": "time",
    "say": "luh TAHN",
    "cat": "Time & Days",
    "ex": "Le temps passe vite.",
    "exEn": "Time goes by quickly.",
    "exWords": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "temps",
      "time (masc.)"
     ],
     [
      "passe",
      "passes (passer, 'il' form)"
     ],
     [
      "vite",
      "quickly"
     ]
    ]
   },
   {
    "fr": "la semaine",
    "en": "week",
    "say": "lah suh-MEN",
    "cat": "Time & Days",
    "ex": "La semaine commence lundi.",
    "exEn": "The week starts on Monday.",
    "exWords": [
     [
      "La",
      "the (fem.)"
     ],
     [
      "semaine",
      "week (fem.)"
     ],
     [
      "commence",
      "begins (commencer, 'elle' form)"
     ],
     [
      "lundi",
      "Monday"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "French noun articles",
    "body": "Le goes with masculine nouns and la with feminine ones; both become l' before a vowel or silent h. With times of day, le means a habit: Le matin, je lis (In the mornings, I read).",
    "examples": [
     {
      "fr": "le matin",
      "en": "the morning"
     },
     {
      "fr": "la semaine",
      "en": "the week"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does demain mean?",
    "options": [
     "today",
     "tomorrow",
     "yesterday"
    ],
    "answer": "tomorrow",
    "explain": "Demain means tomorrow."
   },
   {
    "type": "mc",
    "q": "What does le soir mean?",
    "options": [
     "the morning",
     "the evening",
     "the week"
    ],
    "answer": "the evening",
    "explain": "Le soir means the evening."
   },
   {
    "type": "fill",
    "q": "Je suis libre ___.",
    "hint": "today",
    "answer": "aujourd'hui",
    "explain": "Aujourd'hui means today."
   },
   {
    "type": "mc",
    "q": "What does “la semaine” mean?",
    "options": [
     "week",
     "morning",
     "time"
    ],
    "answer": "week",
    "explain": "la semaine means “week”."
   },
   {
    "type": "mc",
    "q": "What does “demain” mean?",
    "options": [
     "evening",
     "now",
     "tomorrow"
    ],
    "answer": "tomorrow",
    "explain": "demain means “tomorrow”."
   },
   {
    "type": "mc",
    "q": "What does “bonjour” mean?",
    "options": [
     "hello",
     "who",
     "please"
    ],
    "answer": "hello",
    "explain": "bonjour means “hello”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 7,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-007-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-007-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-007-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "first-adjectives",
  "title": "First Adjectives",
  "fr": "Premiers adjectifs",
  "topics": [
   "Tiny 1000",
   "Words 61-70"
  ],
  "description": "Learn eleven useful French adjectives for describing people, places, and things.",
  "objectives": [
   "Recognize eleven common French adjectives.",
   "Describe a person, place, or thing.",
   "Use a few adjectives in short sentences."
  ],
  "intro": "Adrien and Marinette are walking through their neighborhood in France. They compare a new café with an older one.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Ce café est bon, tu trouves ?",
    "en": "Hi, Marinette! This café is good, don't you think?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Ce",
      "this (masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "bon",
      "good (masc.)"
     ],
     [
      "tu",
      "you (informal)"
     ],
     [
      "trouves",
      "find/think (trouver, 'tu' form)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui ! Et le grand jardin est très beau.",
    "en": "Yes! And the big garden is very beautiful.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Et",
      "and"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "grand",
      "big (masc.)"
     ],
     [
      "jardin",
      "garden (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "beau",
      "beautiful (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Le petit café près d’ici est nouveau ?",
    "en": "Is the little café nearby new?",
    "words": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "petit",
      "small (masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "près",
      "near"
     ],
     [
      "d'",
      "of (de, shortened before a vowel)"
     ],
     [
      "ici",
      "here"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "nouveau",
      "new (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, et le jeune serveur est très gentil.",
    "en": "Yes, and the young waiter is very kind.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "et",
      "and"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "jeune",
      "young"
     ],
     [
      "serveur",
      "server (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "gentil",
      "kind (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Le vieux café, c’est au même endroit que le nouveau ?",
    "en": "Is the old café in the same place as the new one?",
    "words": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "vieux",
      "old (masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "c’",
      "it (ce, shortened before est)"
     ],
     [
      "est",
      "is (être, 'ce' form)"
     ],
     [
      "au",
      "at the (à + le)"
     ],
     [
      "même",
      "same"
     ],
     [
      "endroit",
      "place (masc.)"
     ],
     [
      "que",
      "as"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "nouveau",
      "new one (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Non, c’est un autre café, juste là-bas.",
    "en": "No, it’s another café, just over there.",
    "words": [
     [
      "Non",
      "no"
     ],
     [
      "c’",
      "it (ce, shortened before est)"
     ],
     [
      "est",
      "is (être, 'ce' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "autre",
      "other"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "juste",
      "right"
     ],
     [
      "là-bas",
      "over there"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Ah ! Leur café est mauvais ?",
    "en": "Oh! Is their coffee bad?",
    "words": [
     [
      "Ah",
      "ah"
     ],
     [
      "Leur",
      "their"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "mauvais",
      "bad (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Non, pas du tout ! Il est bon aussi.",
    "en": "No, not at all! It’s good too.",
    "words": [
     [
      "Non",
      "no"
     ],
     [
      "pas",
      "not (second half of negation)"
     ],
     [
      "du",
      "of the (de + le)"
     ],
     [
      "tout",
      "all"
     ],
     [
      "Il",
      "he/it"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "bon",
      "good (masc.)"
     ],
     [
      "aussi",
      "also"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "bon",
    "en": "good",
    "say": "BOHN",
    "cat": "Food & Drink",
    "ex": "C'est un bon café.",
    "exEn": "It's a good coffee.",
    "exWords": [
     [
      "C'",
      "it (ce, shortened before est)"
     ],
     [
      "est",
      "is (être, 'ce' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "bon",
      "good (masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ]
    ]
   },
   {
    "fr": "grand",
    "en": "big; tall",
    "say": "GRAHN",
    "cat": "Daily Life",
    "ex": "Mon frère est grand.",
    "exEn": "My brother is tall.",
    "exWords": [
     [
      "Mon",
      "my (masc.)"
     ],
     [
      "frère",
      "brother (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "grand",
      "big (masc.)"
     ]
    ]
   },
   {
    "fr": "petit",
    "en": "small; little",
    "say": "puh-TEE",
    "cat": "Daily Life",
    "ex": "Le chat est petit.",
    "exEn": "The cat is small.",
    "exWords": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "chat",
      "cat (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "petit",
      "small (masc.)"
     ]
    ]
   },
   {
    "fr": "nouveau",
    "en": "new",
    "say": "noo-VOH",
    "cat": "Shopping",
    "ex": "C'est un nouveau livre.",
    "exEn": "It's a new book.",
    "exWords": [
     [
      "C'",
      "it (ce, shortened before est)"
     ],
     [
      "est",
      "is (être, 'ce' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "nouveau",
      "new (masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ]
    ]
   },
   {
    "fr": "beau",
    "en": "beautiful; handsome",
    "say": "BOH",
    "cat": "Daily Life",
    "ex": "C'est un beau jardin.",
    "exEn": "It's a beautiful garden.",
    "exWords": [
     [
      "C'",
      "it (ce, shortened before est)"
     ],
     [
      "est",
      "is (être, 'ce' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "beau",
      "beautiful (masc.)"
     ],
     [
      "jardin",
      "garden (masc.)"
     ]
    ]
   },
   {
    "fr": "jeune",
    "en": "young",
    "say": "ZHUHN",
    "cat": "Introductions",
    "ex": "Mon fils est jeune.",
    "exEn": "My son is young.",
    "exWords": [
     [
      "Mon",
      "my (masc.)"
     ],
     [
      "fils",
      "son (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "jeune",
      "young"
     ]
    ]
   },
   {
    "fr": "vieux",
    "en": "old",
    "say": "VYUH",
    "cat": "Daily Life",
    "ex": "Mon père est vieux.",
    "exEn": "My father is old.",
    "exWords": [
     [
      "Mon",
      "my (masc.)"
     ],
     [
      "père",
      "father (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "vieux",
      "old (masc.)"
     ]
    ]
   },
   {
    "fr": "même",
    "en": "same",
    "say": "MEM",
    "cat": "Everyday Expressions",
    "ex": "Nous avons le même livre.",
    "exEn": "We have the same book.",
    "exWords": [
     [
      "Nous",
      "we"
     ],
     [
      "avons",
      "have (avoir, 'nous' form)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "même",
      "same"
     ],
     [
      "livre",
      "book (masc.)"
     ]
    ]
   },
   {
    "fr": "autre",
    "en": "other; another",
    "say": "OHTR",
    "cat": "Shopping",
    "ex": "Je prends un autre café.",
    "exEn": "I'll have another coffee.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "prends",
      "take (prendre, 'je' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "autre",
      "other"
     ],
     [
      "café",
      "café (masc.)"
     ]
    ]
   },
   {
    "fr": "mauvais",
    "en": "bad",
    "say": "moh-VAY",
    "cat": "Food & Drink",
    "ex": "Ce film est mauvais.",
    "exEn": "This film is bad.",
    "exWords": [
     [
      "Ce",
      "this (masc.)"
     ],
     [
      "film",
      "film (masc.)"
     ],
     [
      "est",
      "is (être, 'il' form)"
     ],
     [
      "mauvais",
      "bad (masc.)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Adjective agreement",
    "body": "Adjectives agree with their noun. Many add -e in the feminine (grand → grande); some change more (vieux → vieille). A few common ones such as grand, petit, beau and vieux go before the noun; most, including colours, go after.",
    "examples": [
     {
      "fr": "Le grand jardin est très beau.",
      "en": "The big garden is very beautiful."
     },
     {
      "fr": "La vieille maison est ici.",
      "en": "The old house is here."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does bon mean?",
    "options": [
     "good",
     "old",
     "small"
    ],
    "answer": "good",
    "explain": "Bon means good."
   },
   {
    "type": "mc",
    "q": "What does nouveau mean?",
    "options": [
     "same",
     "new",
     "bad"
    ],
    "answer": "new",
    "explain": "Nouveau means new."
   },
   {
    "type": "fill",
    "q": "Le ___ café est très beau.",
    "hint": "small",
    "answer": "petit",
    "explain": "Petit means small and describes café."
   },
   {
    "type": "mc",
    "q": "What does “jeune” mean?",
    "options": [
     "old",
     "big",
     "young"
    ],
    "answer": "young",
    "explain": "jeune means “young”."
   },
   {
    "type": "mc",
    "q": "What does “petit” mean?",
    "options": [
     "old",
     "small",
     "new"
    ],
    "answer": "small",
    "explain": "petit means “small”."
   },
   {
    "type": "mc",
    "q": "What does “voir” mean?",
    "options": [
     "to say",
     "to see",
     "to want"
    ],
    "answer": "to see",
    "explain": "voir means “to see”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 8,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-008-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-008-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-008-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "places-and-things",
  "title": "Places and Things",
  "fr": "En ville",
  "topics": [
   "Tiny 1000",
   "Words 71-80"
  ],
  "description": "Learn ten useful French words for places and everyday things around town.",
  "objectives": [
   "Name common places in French.",
   "Recognize words for everyday things.",
   "Ask and answer simple questions about going places."
  ],
  "intro": "Adrien and Marinette are planning an afternoon in town. They talk about where they are going and what they need.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette ! Tu vas à l'école ?",
    "en": "Hi, Marinette! Are you going to school?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "vas",
      "go (aller, tu form)"
     ],
     [
      "à",
      "to"
     ],
     [
      "l'",
      "the (fem., shortened)"
     ],
     [
      "école",
      "school (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, puis je vais au magasin en ville.",
    "en": "Yes, then I'm going to the shop in town.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "puis",
      "then"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "vais",
      "go (aller, je form)"
     ],
     [
      "au",
      "to the (à + le, masc.)"
     ],
     [
      "magasin",
      "shop (masc.)"
     ],
     [
      "en",
      "in"
     ],
     [
      "ville",
      "town (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Tu veux acheter un livre ?",
    "en": "Do you want to buy a book?",
    "words": [
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, tu form)"
     ],
     [
      "acheter",
      "to buy (acheter, infinitive)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, je vais acheter un livre.",
    "en": "Yes, I'm going to buy a book.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "vais",
      "go (aller, je form)"
     ],
     [
      "acheter",
      "to buy (acheter, infinitive)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Après, on rentre à la maison en voiture ?",
    "en": "Later, shall we go home by car?",
    "words": [
     [
      "Après",
      "afterward"
     ],
     [
      "on",
      "we (informal subject pronoun)"
     ],
     [
      "rentre",
      "return (rentrer, on form)"
     ],
     [
      "à",
      "to"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "maison",
      "house (fem.)"
     ],
     [
      "en",
      "by"
     ],
     [
      "voiture",
      "car (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui. Je prends aussi de l'eau pour la route.",
    "en": "Yes. I'll also take some water for the road.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "prends",
      "take (prendre, je form)"
     ],
     [
      "aussi",
      "also"
     ],
     [
      "de",
      "some (partitive marker)"
     ],
     [
      "l'",
      "the (fem., shortened)"
     ],
     [
      "eau",
      "water (fem.)"
     ],
     [
      "pour",
      "for"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "route",
      "road (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Mon lieu de travail se trouve dans cette rue.",
    "en": "My workplace is on this street.",
    "words": [
     [
      "Mon",
      "my (masc.)"
     ],
     [
      "lieu",
      "place (masc.)"
     ],
     [
      "de",
      "of"
     ],
     [
      "travail",
      "work (masc.)"
     ],
     [
      "se",
      "itself (reflexive pronoun)"
     ],
     [
      "trouve",
      "is located (se trouver, il form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "cette",
      "this (fem.)"
     ],
     [
      "rue",
      "street (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "À bientôt, Adrien !",
    "en": "See you soon, Adrien!",
    "words": [
     [
      "À",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "la maison",
    "en": "house",
    "say": "lah meh-ZOHN",
    "cat": "Daily Life",
    "ex": "J'habite dans une maison.",
    "exEn": "I live in a house.",
    "exWords": [
     [
      "J'",
      "I (je, shortened before a vowel)"
     ],
     [
      "habite",
      "live (habiter, je form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "une",
      "a (fem.)"
     ],
     [
      "maison",
      "house (fem.)"
     ]
    ]
   },
   {
    "fr": "la ville",
    "en": "city",
    "say": "lah VEEL",
    "cat": "Travel",
    "ex": "Je vais en ville.",
    "exEn": "I'm going into town.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "vais",
      "go (aller, je form)"
     ],
     [
      "en",
      "to"
     ],
     [
      "ville",
      "town (fem.)"
     ]
    ]
   },
   {
    "fr": "la voiture",
    "en": "car",
    "say": "lah vwah-TYUR",
    "cat": "Travel",
    "ex": "Ma voiture est rouge.",
    "exEn": "My car is red.",
    "exWords": [
     [
      "Ma",
      "my (fem.)"
     ],
     [
      "voiture",
      "car (fem.)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "rouge",
      "red"
     ]
    ]
   },
   {
    "fr": "un livre",
    "en": "book",
    "say": "uhn LEE-vruh",
    "cat": "Daily Life",
    "ex": "Je lis un livre.",
    "exEn": "I'm reading a book.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "lis",
      "read (lire, je form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ]
    ]
   },
   {
    "fr": "l'eau",
    "en": "water",
    "say": "LOH",
    "cat": "Food & Drink",
    "ex": "Je bois de l'eau.",
    "exEn": "I drink water.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "bois",
      "drink (boire, je form)"
     ],
     [
      "de",
      "some (partitive marker)"
     ],
     [
      "l'",
      "the (fem., shortened)"
     ],
     [
      "eau",
      "water (fem.)"
     ]
    ]
   },
   {
    "fr": "le pain",
    "en": "bread",
    "say": "luh PAN",
    "cat": "Food & Drink",
    "ex": "Je mange du pain.",
    "exEn": "I eat bread.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "mange",
      "eat (manger, je form)"
     ],
     [
      "du",
      "some (partitive article, masc.)"
     ],
     [
      "pain",
      "bread (masc.)"
     ]
    ]
   },
   {
    "fr": "le travail",
    "en": "work",
    "say": "luh trah-VAI",
    "cat": "Work & School",
    "ex": "Je vais au travail.",
    "exEn": "I'm going to work.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "vais",
      "go (aller, je form)"
     ],
     [
      "au",
      "to the (à + le, masc.)"
     ],
     [
      "travail",
      "work (masc.)"
     ]
    ]
   },
   {
    "fr": "l'école",
    "en": "school",
    "say": "lay-KOHL",
    "cat": "Work & School",
    "ex": "Les enfants vont à l'école.",
    "exEn": "The children go to school.",
    "exWords": [
     [
      "Les",
      "the (plural)"
     ],
     [
      "enfants",
      "children (masc. plural)"
     ],
     [
      "vont",
      "go (aller, ils form)"
     ],
     [
      "à",
      "to"
     ],
     [
      "l'",
      "the (fem., shortened)"
     ],
     [
      "école",
      "school (fem.)"
     ]
    ]
   },
   {
    "fr": "le magasin",
    "en": "shop",
    "say": "luh mah-gah-ZAN",
    "cat": "Shopping",
    "ex": "Le magasin est ouvert.",
    "exEn": "The shop is open.",
    "exWords": [
     [
      "Le",
      "the (masc.)"
     ],
     [
      "magasin",
      "shop (masc.)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "ouvert",
      "open (masc. form)"
     ]
    ]
   },
   {
    "fr": "la rue",
    "en": "street",
    "say": "lah ROO",
    "cat": "Directions",
    "ex": "La rue est calme.",
    "exEn": "The street is quiet.",
    "exWords": [
     [
      "La",
      "the (fem.)"
     ],
     [
      "rue",
      "street (fem.)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "calme",
      "quiet"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Articles with nouns",
    "body": "French nouns usually need an article. Definite (the): le, la, l', les. Indefinite (a, some): un, une, des. Use the indefinite for something new and the definite for something already known: un livre, then le livre.",
    "examples": [
     {
      "fr": "la maison",
      "en": "the house"
     },
     {
      "fr": "un livre",
      "en": "a book"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does « l'eau » mean?",
    "options": [
     "water",
     "bread",
     "book"
    ],
    "answer": "water",
    "explain": "« L'eau » means “water.”"
   },
   {
    "type": "mc",
    "q": "Which French word means “shop”?",
    "options": [
     "la rue",
     "le magasin",
     "la maison"
    ],
    "answer": "le magasin",
    "explain": "« Le magasin » means “the shop.”"
   },
   {
    "type": "fill",
    "q": "Je lis un ___.",
    "hint": "book",
    "answer": "livre",
    "explain": "« Un livre » means “a book.”"
   },
   {
    "type": "mc",
    "q": "What does “un livre” mean?",
    "options": [
     "shop",
     "street",
     "book"
    ],
    "answer": "book",
    "explain": "un livre means “book”."
   },
   {
    "type": "mc",
    "q": "What does “le pain” mean?",
    "options": [
     "bread",
     "car",
     "shop"
    ],
    "answer": "bread",
    "explain": "le pain means “bread”."
   },
   {
    "type": "mc",
    "q": "What does “une personne” mean?",
    "options": [
     "family",
     "brother",
     "person"
    ],
    "answer": "person",
    "explain": "une personne means “person”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 9,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-009-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-009-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-009-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "numbers-1-to-10",
  "title": "Numbers 1 to 10",
  "fr": "Les nombres de 1 à 10",
  "topics": [
   "Tiny 1000",
   "Words 81-90"
  ],
  "description": "Apprenez à compter de un à dix en français avec Adrien et Marinette.",
  "objectives": [
   "Compter de un à dix en français.",
   "Reconnaître les nombres écrits en français.",
   "Utiliser un nombre pour compter des objets."
  ],
  "intro": "Adrien et Marinette montent un escalier à Paris. Ils comptent les marches ensemble.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "On compte les marches ? Un, deux, trois.",
    "en": "Shall we count the steps? One, two, three."
   },
   {
    "who": "Marinette",
    "fr": "Oui ! Quatre, cinq, six.",
    "en": "Yes! Four, five, six.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Quatre",
      "four"
     ],
     [
      "cinq",
      "five"
     ],
     [
      "six",
      "six"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Sept, huit, neuf...",
    "en": "Seven, eight, nine...",
    "words": [
     [
      "Sept",
      "seven"
     ],
     [
      "huit",
      "eight"
     ],
     [
      "neuf",
      "nine"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Et dix ! Voilà, dix marches.",
    "en": "And ten! There we go, ten steps.",
    "words": [
     [
      "Et",
      "and"
     ],
     [
      "dix",
      "ten"
     ],
     [
      "Voilà",
      "there are / here are"
     ],
     [
      "dix",
      "ten"
     ],
     [
      "marches",
      "steps (fem. plural)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "C'était facile, non ?",
    "en": "That was easy, wasn't it?",
    "words": [
     [
      "C'",
      "it (ce, shortened before a vowel)"
     ],
     [
      "était",
      "was (être, 3rd-person singular)"
     ],
     [
      "facile",
      "easy"
     ],
     [
      "non",
      "right? / isn't it?"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, comptons encore !",
    "en": "Yes, let's count again!",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "comptons",
      "let's count (compter, nous imperative)"
     ],
     [
      "encore",
      "again"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Un, deux, trois !",
    "en": "One, two, three!",
    "words": [
     [
      "Un",
      "one"
     ],
     [
      "deux",
      "two"
     ],
     [
      "trois",
      "three"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Merci, Adrien !",
    "en": "Thank you, Adrien!",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "un",
    "en": "one",
    "say": "UH(n)",
    "cat": "Numbers",
    "ex": "J'ai un frère.",
    "exEn": "I have one brother.",
    "exWords": [
     [
      "J'",
      "I (je, shortened before a vowel)"
     ],
     [
      "ai",
      "have (avoir, je form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "frère",
      "brother (masc.)"
     ]
    ]
   },
   {
    "fr": "deux",
    "en": "two",
    "say": "DUH",
    "cat": "Numbers",
    "ex": "Elle a deux chats.",
    "exEn": "She has two cats.",
    "exWords": [
     [
      "Elle",
      "she"
     ],
     [
      "a",
      "has (avoir, elle form)"
     ],
     [
      "deux",
      "two"
     ],
     [
      "chats",
      "cats (masc. plural)"
     ]
    ]
   },
   {
    "fr": "trois",
    "en": "three",
    "say": "TRWAH",
    "cat": "Numbers",
    "ex": "Nous avons trois pommes.",
    "exEn": "We have three apples.",
    "exWords": [
     [
      "Nous",
      "we"
     ],
     [
      "avons",
      "have (avoir, nous form)"
     ],
     [
      "trois",
      "three"
     ],
     [
      "pommes",
      "apples (fem. plural)"
     ]
    ]
   },
   {
    "fr": "quatre",
    "en": "four",
    "say": "KATR",
    "cat": "Numbers",
    "ex": "Il y a quatre livres.",
    "exEn": "There are four books.",
    "exWords": [
     [
      "Il",
      "there (impersonal subject)"
     ],
     [
      "y",
      "there"
     ],
     [
      "a",
      "is/are (avoir, il form)"
     ],
     [
      "quatre",
      "four"
     ],
     [
      "livres",
      "books (masc. plural)"
     ]
    ]
   },
   {
    "fr": "cinq",
    "en": "five",
    "say": "SANK",
    "cat": "Numbers",
    "ex": "J'ai cinq euros.",
    "exEn": "I have five euros.",
    "exWords": [
     [
      "J'",
      "I (je, shortened before a vowel)"
     ],
     [
      "ai",
      "have (avoir, je form)"
     ],
     [
      "cinq",
      "five"
     ],
     [
      "euros",
      "euros (masc. plural)"
     ]
    ]
   },
   {
    "fr": "six",
    "en": "six",
    "say": "SEESS",
    "cat": "Numbers",
    "ex": "Les six enfants jouent.",
    "exEn": "The six children are playing.",
    "exWords": [
     [
      "Les",
      "the (masc. plural)"
     ],
     [
      "six",
      "six"
     ],
     [
      "enfants",
      "children (masc. plural)"
     ],
     [
      "jouent",
      "play (jouer, ils/elles form)"
     ]
    ]
   },
   {
    "fr": "sept",
    "en": "seven",
    "say": "SET",
    "cat": "Numbers",
    "ex": "Il y a sept jours.",
    "exEn": "There are seven days.",
    "exWords": [
     [
      "Il",
      "there (impersonal subject)"
     ],
     [
      "y",
      "there"
     ],
     [
      "a",
      "are (avoir, il form)"
     ],
     [
      "sept",
      "seven"
     ],
     [
      "jours",
      "days (masc. plural)"
     ]
    ]
   },
   {
    "fr": "huit",
    "en": "eight",
    "say": "WEET",
    "cat": "Numbers",
    "ex": "Huit heures, c'est tôt.",
    "exEn": "Eight o'clock is early.",
    "exWords": [
     [
      "Huit",
      "eight"
     ],
     [
      "heures",
      "hours (fem. plural)"
     ],
     [
      "c'",
      "it (ce, shortened before a vowel)"
     ],
     [
      "est",
      "is (être, 3rd-person singular)"
     ],
     [
      "tôt",
      "early"
     ]
    ]
   },
   {
    "fr": "neuf",
    "en": "nine",
    "say": "NUHF",
    "cat": "Numbers",
    "ex": "Il a neuf ans.",
    "exEn": "He is nine years old.",
    "exWords": [
     [
      "Il",
      "he"
     ],
     [
      "a",
      "has (avoir, il form)"
     ],
     [
      "neuf",
      "nine"
     ],
     [
      "ans",
      "years (masc. plural)"
     ]
    ]
   },
   {
    "fr": "dix",
    "en": "ten",
    "say": "DEESS",
    "cat": "Numbers",
    "ex": "Dix élèves arrivent.",
    "exEn": "Ten students are arriving.",
    "exWords": [
     [
      "Dix",
      "ten"
     ],
     [
      "élèves",
      "students (masc./fem. plural)"
     ],
     [
      "arrivent",
      "arrive (arriver, ils/elles form)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Numbers before nouns",
    "body": "A number goes before the noun: trois marches, cinq vélos. One agrees in gender (un livre, une maison). Before a vowel, a silent final consonant links: deux‿amis, trois‿heures.",
    "examples": [
     {
      "fr": "Il y a trois marches.",
      "en": "There are three steps."
     },
     {
      "fr": "Je vois cinq vélos.",
      "en": "I see five bicycles."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does deux mean?",
    "options": [
     "one",
     "two",
     "three"
    ],
    "answer": "two",
    "explain": "Deux is the French word for two."
   },
   {
    "type": "mc",
    "q": "Which French word means eight?",
    "options": [
     "six",
     "sept",
     "huit"
    ],
    "answer": "huit",
    "explain": "Huit means eight."
   },
   {
    "type": "fill",
    "q": "Je compte : sept, ___, neuf.",
    "hint": "eight",
    "answer": "huit",
    "explain": "Huit comes between sept and neuf."
   },
   {
    "type": "mc",
    "q": "What does “huit” mean?",
    "options": [
     "seven",
     "ten",
     "eight"
    ],
    "answer": "eight",
    "explain": "huit means “eight”."
   },
   {
    "type": "mc",
    "q": "What does “six” mean?",
    "options": [
     "five",
     "six",
     "nine"
    ],
    "answer": "six",
    "explain": "six means “six”."
   },
   {
    "type": "mc",
    "q": "What does “maintenant” mean?",
    "options": [
     "year",
     "day",
     "now"
    ],
    "answer": "now",
    "explain": "maintenant means “now”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 10,
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-010-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-t1-010-v2.thumbnail.png",
   "vtt": "assets/video/cs-t1-010-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📚"
  },
  "id": "degree-words-and-connectors",
  "title": "Degree Words and Connectors",
  "fr": "Plus, moins et encore",
  "topics": [
   "Tiny 1000",
   "Words 91-100"
  ],
  "description": "Learn useful French words for describing degree, frequency, and reasons.",
  "objectives": [
   "Understand common degree words",
   "Talk about how often things happen",
   "Give a simple reason with parce que"
  ],
  "intro": "Adrien meets his friend Marinette at a café in France. They chat about her homework and when she likes to work there.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Tu as déjà fini tes devoirs ?",
    "en": "Have you already finished your homework?",
    "words": [
     [
      "Tu",
      "you (subject, informal singular)"
     ],
     [
      "as",
      "have (avoir, tu form)"
     ],
     [
      "déjà",
      "already"
     ],
     [
      "fini",
      "finished (finir, past participle)"
     ],
     [
      "tes",
      "your (plural, before plural noun)"
     ],
     [
      "devoirs",
      "homework (masc., plural)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, parce que c'était très facile.",
    "en": "Yes, because it was very easy.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "parce",
      "because (first part of parce que)"
     ],
     [
      "que",
      "that (second part of parce que)"
     ],
     [
      "c'",
      "it (ce, shortened before a vowel)"
     ],
     [
      "était",
      "was (être, il/ce form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "facile",
      "easy"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Tu travailles toujours ici ?",
    "en": "Do you still work here?",
    "words": [
     [
      "Tu",
      "you (subject, informal singular)"
     ],
     [
      "travailles",
      "work (travailler, tu form)"
     ],
     [
      "toujours",
      "always"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, et je peux aussi t'aider.",
    "en": "Yes, and I can help you too.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "et",
      "and"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "peux",
      "can (pouvoir, je form)"
     ],
     [
      "aussi",
      "also"
     ],
     [
      "t'",
      "you (object pronoun, shortened)"
     ],
     [
      "aider",
      "help (aider, infinitive)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci ! J'aime beaucoup ce café.",
    "en": "Thanks! I like this café a lot.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "J'",
      "I (je, shortened before a vowel)"
     ],
     [
      "aime",
      "like (aimer, je form)"
     ],
     [
      "beaucoup",
      "a lot"
     ],
     [
      "ce",
      "this (masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Il est plus calme et moins bruyant le matin.",
    "en": "It's calmer and less noisy in the morning.",
    "words": [
     [
      "Il",
      "it (subject pronoun, masc.)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "plus",
      "more"
     ],
     [
      "calme",
      "calm"
     ],
     [
      "et",
      "and"
     ],
     [
      "moins",
      "less"
     ],
     [
      "bruyant",
      "noisy (masc.)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "matin",
      "morning (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Tu viens encore demain ?",
    "en": "Are you coming again tomorrow?",
    "words": [
     [
      "Tu",
      "you (subject, informal singular)"
     ],
     [
      "viens",
      "come (venir, tu form)"
     ],
     [
      "encore",
      "again"
     ],
     [
      "demain",
      "tomorrow"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, sauf le dimanche : je ne viens jamais ce jour-là.",
    "en": "Yes, except on Sundays: I never come that day.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "sauf",
      "except"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "dimanche",
      "Sunday (masc.)"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "ne",
      "not (first half of negation)"
     ],
     [
      "viens",
      "come (venir, je form)"
     ],
     [
      "jamais",
      "never (second half of negation)"
     ],
     [
      "ce",
      "this (masc.)"
     ],
     [
      "jour-là",
      "that day (masc.)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "très",
    "en": "very",
    "say": "TREH",
    "cat": "Everyday Expressions",
    "ex": "Il est très gentil.",
    "exEn": "He is very kind.",
    "exWords": [
     [
      "Il",
      "he (subject pronoun)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "gentil",
      "kind (masc.)"
     ]
    ]
   },
   {
    "fr": "plus",
    "en": "more",
    "say": "PLÜ",
    "cat": "Everyday Expressions",
    "ex": "Il est plus grand que moi.",
    "exEn": "He is taller than me.",
    "exWords": [
     [
      "Il",
      "he (subject pronoun)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "plus",
      "more"
     ],
     [
      "grand",
      "tall (masc.)"
     ],
     [
      "que",
      "than"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "fr": "moins",
    "en": "less",
    "say": "MWAHN",
    "cat": "Everyday Expressions",
    "ex": "Je parle moins vite maintenant.",
    "exEn": "I speak less quickly now.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "parle",
      "speak (parler, je form)"
     ],
     [
      "moins",
      "less"
     ],
     [
      "vite",
      "quickly"
     ],
     [
      "maintenant",
      "now"
     ]
    ]
   },
   {
    "fr": "beaucoup",
    "en": "a lot",
    "say": "boh-KOO",
    "cat": "Numbers",
    "ex": "Elle travaille beaucoup.",
    "exEn": "She works a lot.",
    "exWords": [
     [
      "Elle",
      "she (subject pronoun)"
     ],
     [
      "travaille",
      "works (travailler, elle form)"
     ],
     [
      "beaucoup",
      "a lot"
     ]
    ]
   },
   {
    "fr": "aussi",
    "en": "also; too",
    "say": "oh-SEE",
    "cat": "Everyday Expressions",
    "ex": "Elle est aussi grande que moi.",
    "exEn": "She is as tall as me.",
    "exWords": [
     [
      "Elle",
      "she (subject pronoun)"
     ],
     [
      "est",
      "is (être, elle form)"
     ],
     [
      "aussi",
      "as"
     ],
     [
      "grande",
      "tall (fem.)"
     ],
     [
      "que",
      "as"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "fr": "toujours",
    "en": "always; still",
    "say": "too-ZHOOR",
    "cat": "Time & Days",
    "ex": "Il habite toujours ici.",
    "exEn": "He still lives here.",
    "exWords": [
     [
      "Il",
      "he (subject pronoun)"
     ],
     [
      "habite",
      "lives (habiter, il form)"
     ],
     [
      "toujours",
      "always"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "fr": "jamais",
    "en": "never",
    "say": "zhah-MEH",
    "cat": "Time & Days",
    "ex": "Je ne mange jamais ici.",
    "exEn": "I never eat here.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "ne",
      "not (first half of negation)"
     ],
     [
      "mange",
      "eat (manger, je form)"
     ],
     [
      "jamais",
      "never (second half of negation)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "fr": "déjà",
    "en": "already",
    "say": "day-ZHAH",
    "cat": "Time & Days",
    "ex": "Je connais déjà cette chanson.",
    "exEn": "I already know this song.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "connais",
      "know (connaître, je form)"
     ],
     [
      "déjà",
      "already"
     ],
     [
      "cette",
      "this (fem.)"
     ],
     [
      "chanson",
      "song (fem.)"
     ]
    ]
   },
   {
    "fr": "encore",
    "en": "again; still; more",
    "say": "ahn-KOR",
    "cat": "Time & Days",
    "ex": "Je veux encore du pain.",
    "exEn": "I want some more bread.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, je form)"
     ],
     [
      "encore",
      "some more"
     ],
     [
      "du",
      "some (masc.; de + le)"
     ],
     [
      "pain",
      "bread (masc.)"
     ]
    ]
   },
   {
    "fr": "parce que",
    "en": "because",
    "say": "pars-KUH",
    "cat": "Everyday Expressions",
    "ex": "Je reste parce que j'attends Marie.",
    "exEn": "I stay because I am waiting for Marie.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "reste",
      "stay (rester, je form)"
     ],
     [
      "parce",
      "because (first part of parce que)"
     ],
     [
      "que",
      "that (second part of parce que)"
     ],
     [
      "j'",
      "I (je, shortened before a vowel)"
     ],
     [
      "attends",
      "wait for (attendre, je form)"
     ],
     [
      "Marie",
      "Marie (proper name)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Saying “never”",
    "body": "For “never”, put ne before the verb and jamais after it: Je ne viens jamais. Speech often drops ne, but learn the full form. Degree words go before adjectives: très (very), assez (quite), trop (too).",
    "examples": [
     {
      "fr": "Je ne viens jamais le dimanche.",
      "en": "I never come on Sundays."
     },
     {
      "fr": "Il ne travaille jamais le soir.",
      "en": "He never works in the evening."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does « parce que » mean?",
    "options": [
     "because",
     "again",
     "always"
    ],
    "answer": "because",
    "explain": "« Parce que » gives a reason and means “because.”"
   },
   {
    "type": "mc",
    "q": "Which phrase means “I never come on Sundays”?",
    "options": [
     "Je viens toujours le dimanche.",
     "Je ne viens jamais le dimanche.",
     "Je viens encore le dimanche."
    ],
    "answer": "Je ne viens jamais le dimanche.",
    "explain": "« Ne... jamais » means “never.”"
   },
   {
    "type": "fill",
    "q": "Je ne viens ___ le dimanche.",
    "hint": "never",
    "answer": "jamais",
    "explain": "Use « jamais » after the verb to say “never.”"
   },
   {
    "type": "mc",
    "q": "What does “parce que” mean?",
    "options": [
     "less",
     "always",
     "because"
    ],
    "answer": "because",
    "explain": "parce que means “because”."
   },
   {
    "type": "mc",
    "q": "What does “très” mean?",
    "options": [
     "very",
     "always",
     "also"
    ],
    "answer": "very",
    "explain": "très means “very”."
   },
   {
    "type": "mc",
    "q": "What does “vieux” mean?",
    "options": [
     "other",
     "big",
     "old"
    ],
    "answer": "old",
    "explain": "vieux means “old”."
   }
  ]
 },
 {
  "course": "tiny-1000",
  "number": 11,
  "id": "family-and-relatives",
  "title": "Family and relatives",
  "fr": "La famille",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 101-110"
  ],
  "description": "Learn to name close family members and describe blended-family relationships in French.",
  "objectives": [
   "Name parents and grandparents.",
   "Identify sons and daughters.",
   "Describe half-siblings and stepparents."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 12,
  "id": "daily-routine-verbs",
  "title": "Daily routine verbs",
  "fr": "Ma routine quotidienne",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 111-120"
  ],
  "description": "Apprenez des verbes utiles pour parler de votre routine quotidienne.",
  "objectives": [
   "Comprendre des verbes de la routine quotidienne",
   "Dire à quelle heure on se réveille",
   "Utiliser des verbes pronominaux simples"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 13,
  "id": "days-of-the-week-and-date-words",
  "title": "Days of the week and date words",
  "fr": "Les jours et les dates",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 121-130"
  ],
  "description": "Apprenez à parler des jours de la semaine et à situer une journée par rapport à une autre.",
  "objectives": [
   "Nommer les sept jours de la semaine.",
   "Dire quel jour vient avant ou après un autre.",
   "Parler d’un rendez-vous dans le temps."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 14,
  "id": "colors-and-shapes",
  "title": "Colors and shapes",
  "fr": "Les couleurs et les formes",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 131-140"
  ],
  "description": "Apprenez à nommer des couleurs et des formes en français.",
  "objectives": [
   "Nommer six couleurs courantes.",
   "Reconnaître trois formes géométriques.",
   "Décrire une forme avec une couleur."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 15,
  "id": "body-parts",
  "title": "Body parts",
  "fr": "Le corps",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 141-150"
  ],
  "description": "Learn ten French words for parts of the body.",
  "objectives": [
   "Name common parts of the body in French.",
   "Recognize le, la, les, and l' before nouns.",
   "Understand a short conversation about the body."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 16,
  "id": "directions-and-positions",
  "title": "Directions and positions",
  "fr": "Où aller ?",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 151-160"
  ],
  "description": "Apprends à demander et à donner des directions simples en français.",
  "objectives": [
   "Demander où se trouve un lieu.",
   "Comprendre des directions simples.",
   "Utiliser des mots pour indiquer une position."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 17,
  "id": "weather-and-seasons",
  "title": "Weather and seasons",
  "fr": "Le temps et les saisons",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 161-170"
  ],
  "description": "Leçon 17 sur 100 : apprenez les mots français pour parler de la météo et des saisons.",
  "objectives": [
   "Nommer les quatre saisons",
   "Décrire le temps qu’il fait",
   "Reconnaître dix mots de météo"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 18,
  "id": "basic-foods",
  "title": "Basic foods",
  "fr": "Les aliments de base",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 171-180"
  ],
  "description": "Learn ten common French words for basic foods.",
  "objectives": [
   "Name ten basic foods in French.",
   "Recognize food words with their articles.",
   "Ask what to buy for dinner."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 19,
  "id": "drinks-meals-and-eating-words",
  "title": "Drinks, meals and eating words",
  "fr": "À table !",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 181-190"
  ],
  "description": "Learn everyday French words for drinks, meals, and tableware.",
  "objectives": [
   "Recognize ten words for drinks, meals, and tableware.",
   "Ask a friend what they would like to drink.",
   "Use French articles with common food and drink words."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 20,
  "id": "common-adjectives",
  "title": "Common adjectives",
  "fr": "Des adjectifs courants",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 191-200"
  ],
  "description": "Apprenez dix adjectifs français pour décrire des lieux, des objets et des situations.",
  "objectives": [
   "Comprendre dix adjectifs courants",
   "Décrire un lieu ou un objet",
   "Repérer l’accord d’un adjectif"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 21,
  "id": "shopping-and-money",
  "title": "Shopping and money",
  "fr": "Au magasin",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 201-210"
  ],
  "description": "Learn useful French words for buying things and talking about prices.",
  "objectives": [
   "Ask how much an item costs.",
   "Talk about prices and money.",
   "Say how you want to pay."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 22,
  "id": "clothes-and-accessories",
  "title": "Clothes and accessories",
  "fr": "Les vêtements",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 211-220"
  ],
  "description": "Learn ten useful French words for clothes and accessories.",
  "objectives": [
   "Name common clothes in French.",
   "Recognize le, la, and les with clothing words.",
   "Ask and talk about clothes while shopping."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 23,
  "id": "rooms-and-household-items",
  "title": "Rooms and household items",
  "fr": "Les pièces de la maison",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 221-230"
  ],
  "description": "Apprenez à nommer les pièces et quelques objets de la maison en français.",
  "objectives": [
   "Nommer quatre pièces de la maison.",
   "Identifier des objets du quotidien.",
   "Dire où se trouvent des objets simples."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 24,
  "id": "transportation",
  "title": "Transportation",
  "fr": "Les transports",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 231-240"
  ],
  "description": "Learn ten useful French words for getting around town and traveling.",
  "objectives": [
   "Name common forms of transportation.",
   "Ask about a ticket and a train station.",
   "Understand simple travel plans."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 25,
  "id": "animals-and-pets",
  "title": "Animals and pets",
  "fr": "Leçon 25 : Les animaux",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 241-250"
  ],
  "description": "Learn useful French words for animals and pets.",
  "objectives": [
   "Name common animals and pets in French.",
   "Recognize masculine and feminine articles.",
   "Say that you want to take a dog for a walk."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 26,
  "id": "nature-and-outdoor-places",
  "title": "Nature and outdoor places",
  "fr": "La nature",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 251-260"
  ],
  "description": "Explorez les mots français pour parler des jardins, des paysages et des lieux en plein air.",
  "objectives": [
   "Nommer des lieux dans la nature.",
   "Comprendre des mots pour décrire un paysage.",
   "Parler simplement d’une promenade."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 27,
  "id": "verbs-of-movement",
  "title": "Verbs of movement",
  "fr": "Les verbes de mouvement",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 261-270"
  ],
  "description": "Apprenez dix verbes français pour parler des déplacements.",
  "objectives": [
   "Comprendre dix verbes de mouvement",
   "Dire où l’on va",
   "Utiliser des verbes au présent"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 28,
  "id": "verbs-of-giving-receiving-making-doing",
  "title": "Verbs of giving, receiving, making, doing",
  "fr": "Donner et créer",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 271-280"
  ],
  "description": "Learn useful French verbs for giving, receiving, and making things.",
  "objectives": [
   "Recognize ten everyday verbs for giving and making.",
   "Ask someone to bring or send something.",
   "Use pouvoir with an infinitive verb."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 29,
  "id": "hobbies-and-free-time",
  "title": "Hobbies and free time",
  "fr": "Les loisirs",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 281-290"
  ],
  "description": "Learn how to talk about hobbies and free time in French.",
  "objectives": [
   "Name common hobbies in French.",
   "Say what you like to do.",
   "Ask a friend about their free time."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 30,
  "id": "counters-and-quantity-words",
  "title": "Counters and quantity words",
  "fr": "Au pique-nique",
  "type": "Vocabulary lesson",
  "level": "Absolute beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 291-300"
  ],
  "description": "Apprenez à parler des quantités et de quelques contenants en français.",
  "objectives": [
   "Dire qu’il y a peu, assez ou trop de quelque chose.",
   "Compter des objets avec quelques, plusieurs, chaque et tout.",
   "Nommer une bouteille, une boîte et une tranche."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 31,
  "id": "feelings-and-emotions",
  "title": "Feelings and emotions",
  "fr": "Les émotions",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 301-310"
  ],
  "description": "Learn to name common feelings and share how you feel in simple French.",
  "objectives": [
   "Name common feelings in French.",
   "Say how you feel using être and an adjective.",
   "Understand simple sentences about emotions."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 32,
  "id": "opinions-and-thinking-words",
  "title": "Opinions and thinking words",
  "fr": "Penser et donner son avis",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 311-320"
  ],
  "description": "Apprenez des mots simples pour exprimer une idée, une opinion ou une pensée.",
  "objectives": [
   "Dire ce que vous pensez ou croyez.",
   "Demander et donner un avis.",
   "Dire si quelque chose est vrai ou faux."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 33,
  "id": "opposite-adjectives",
  "title": "Opposite adjectives",
  "fr": "Adjectifs opposés — Leçon 33",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 321-330"
  ],
  "description": "Learn ten common French adjectives in opposite pairs.",
  "objectives": [
   "Recognize five pairs of opposite adjectives.",
   "Describe everyday things in French.",
   "Notice how adjectives agree with nouns."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 34,
  "id": "grammar-like-words",
  "title": "Grammar-like words",
  "fr": "Les petits mots utiles",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 331-340"
  ],
  "description": "Learn ten small French words that help connect ideas and describe where and when things happen.",
  "objectives": [
   "Understand common French words like si and donc.",
   "Say when and where you will meet a friend.",
   "Use words for simple conditions and locations."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 35,
  "id": "frequency-and-degree-adverbs",
  "title": "Frequency and degree adverbs",
  "fr": "Les adverbes de fréquence",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 341-350"
  ],
  "description": "Learn common French adverbs for saying how often or how much something happens.",
  "objectives": [
   "Say how often you do something.",
   "Use adverbs to show degree or emphasis.",
   "Understand common adverbs in a short conversation."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 36,
  "id": "time-expressions",
  "title": "Time expressions",
  "fr": "Parler du temps",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 351-360"
  ],
  "description": "Learn ten French words for talking about time, from « tôt » to « aussitôt ».",
  "objectives": [
   "Ask about the time of an event.",
   "Talk about when things happen.",
   "Use « pendant » with a duration."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 37,
  "id": "conversation-connectors-and-fillers",
  "title": "Conversation connectors and fillers",
  "fr": "Parler naturellement",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 361-370"
  ],
  "description": "Apprenez dix petits mots pour relier vos idées et parler plus naturellement en français.",
  "objectives": [
   "Comprendre des connecteurs courants",
   "Utiliser des mots pour gagner du temps",
   "Relier deux idées simplement"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 38,
  "id": "polite-expressions-and-greetings",
  "title": "Polite expressions and greetings",
  "fr": "Saluer avec politesse",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 371-380"
  ],
  "description": "Learn friendly and polite French greetings for meeting people and speaking on the phone.",
  "objectives": [
   "Greet someone and say goodbye in French.",
   "Use polite words when meeting someone.",
   "Recognize a greeting used on the phone."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 39,
  "id": "verbs-of-communication",
  "title": "Verbs of communication",
  "fr": "Les verbes pour communiquer",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 381-390"
  ],
  "description": "Learn ten useful French verbs for asking, answering, and sharing information.",
  "objectives": [
   "Ask and answer simple questions.",
   "Talk about calling and writing to someone.",
   "Use verbs for sharing information."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 40,
  "id": "verbs-of-change-and-state",
  "title": "Verbs of change and state",
  "fr": "Changer et grandir",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 391-400"
  ],
  "description": "Apprenez dix mots français pour parler du changement, des émotions et de l’état de santé.",
  "objectives": [
   "Comprendre dix mots sur le changement et l’état.",
   "Dire comment quelqu’un se sent.",
   "Parler d’un projet proche avec aller + infinitif."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 41,
  "id": "work-and-jobs",
  "title": "Work and jobs",
  "fr": "Le travail",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 401-410"
  ],
  "description": "Learn ten useful French words for talking about jobs and the workplace.",
  "objectives": [
   "Ask someone about their job.",
   "Name common professions and workplaces.",
   "Recognize words for pay and coworkers."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 42,
  "id": "school-and-study",
  "title": "School and study",
  "fr": "À l’école",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 411-420"
  ],
  "description": "Learn ten useful French words for talking about school and studying.",
  "objectives": [
   "Name common school items in French.",
   "Ask and answer simple questions about class.",
   "Recognize French articles for masculine and feminine nouns."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 43,
  "id": "office-and-business-words",
  "title": "Office and business words",
  "fr": "Au bureau",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 421-430"
  ],
  "description": "Adrien et Marinette parlent du travail au bureau.",
  "objectives": [
   "Name common office items in French.",
   "Talk about a meeting or appointment.",
   "Recognize words for files and accounts."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 44,
  "id": "phone-internet-and-technology",
  "title": "Phone, internet and technology",
  "fr": "Le téléphone et Internet — Leçon 44",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 431-440"
  ],
  "description": "Learn useful French words for using a phone, the internet, and other technology.",
  "objectives": [
   "Name common phone and computer items.",
   "Talk about charging and downloading.",
   "Ask and answer simple questions about technology."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 45,
  "id": "city-places",
  "title": "City places",
  "fr": "En ville",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 441-450"
  ],
  "description": "Adrien et Marinette découvrent les lieux de la ville.",
  "objectives": [
   "Nommer des lieux en ville",
   "Demander où aller",
   "Utiliser au, à la et à l’"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 46,
  "id": "travel-and-sightseeing",
  "title": "Travel and sightseeing",
  "fr": "Le musée et le château — Leçon 46",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 451-460"
  ],
  "description": "Adrien et Marinette planifient une journée de voyage et de visites.",
  "objectives": [
   "Name common travel items and places.",
   "Talk about visiting a museum or castle.",
   "Say what you want to do using vouloir."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 47,
  "id": "health-and-sickness",
  "title": "Health and sickness",
  "fr": "Santé et maladie",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 461-470"
  ],
  "description": "Learn ten useful French words for talking about health and sickness.",
  "objectives": [
   "Name common symptoms in French.",
   "Ask about medicine and health.",
   "Recognize words for sickness and recovery."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 48,
  "id": "restaurant-and-ordering",
  "title": "Restaurant and ordering",
  "fr": "Au restaurant — Leçon 48",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 471-480"
  ],
  "description": "Apprenez à parler d’un repas au restaurant et à commander poliment en français.",
  "objectives": [
   "Reconnaître les mots du restaurant.",
   "Commander un repas et une boisson.",
   "Demander l’addition poliment."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 49,
  "id": "services-and-daily-errands",
  "title": "Services and daily errands",
  "fr": "Leçon 49 : Les courses et les services",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 481-490"
  ],
  "description": "Apprenez dix mots utiles pour faire des courses et accomplir des tâches quotidiennes.",
  "objectives": [
   "Nommer des lieux de services en ville.",
   "Dire où vous allez pour vos tâches quotidiennes.",
   "Parler d’un colis et d’un retrait d’argent."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 50,
  "id": "emergencies-and-asking-for-help",
  "title": "Emergencies and asking for help",
  "fr": "Urgences et aide",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 491-500"
  ],
  "description": "Learn useful French words for emergencies and asking for help.",
  "objectives": [
   "Recognize key emergency words in French.",
   "Ask for help in a simple emergency.",
   "Say that someone is injured."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 51,
  "id": "people-and-relationships",
  "title": "People and relationships",
  "fr": "La famille et les amis",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 501-510"
  ],
  "description": "Adrien présente à Marinette plusieurs personnes de sa famille et de son entourage.",
  "objectives": [
   "Nommer des membres de la famille.",
   "Parler d’un couple et de ses proches.",
   "Dire que l’on veut rencontrer quelqu’un."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 52,
  "id": "events-and-plans",
  "title": "Events and plans",
  "fr": "Une fête ce week-end",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 511-520"
  ],
  "description": "Learn useful French words for making plans and celebrating together.",
  "objectives": [
   "Talk about a birthday party.",
   "Make a plan for an outing.",
   "Ask about changing or canceling plans."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 53,
  "id": "sports-and-games",
  "title": "Sports and games",
  "fr": "Au parc : sports et jeux",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 521-530"
  ],
  "description": "Adrien et Marinette parlent de sports et de jeux au parc.",
  "objectives": [
   "Nommer des sports et des jeux",
   "Parler d’une équipe et d’un match",
   "Dire que l’on veut gagner ou nager"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 54,
  "id": "music-movies-and-entertainment",
  "title": "Music, movies and entertainment",
  "fr": "Musique et spectacles",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 531-540"
  ],
  "description": "Apprenez des mots français pour parler de musique, de films et de divertissements.",
  "objectives": [
   "Nommer des divertissements courants.",
   "Parler de ce qu’on aime regarder et écouter.",
   "Utiliser le verbe chanter."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 55,
  "id": "everyday-objects",
  "title": "Everyday objects",
  "fr": "Les objets du quotidien",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 541-550"
  ],
  "description": "Learn ten useful French words for everyday objects through a short conversation between friends.",
  "objectives": [
   "Name common objects in French.",
   "Recognize le, la, un, and une with object words.",
   "Ask where an object is."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 56,
  "id": "cooking-and-kitchen",
  "title": "Cooking and kitchen",
  "fr": "En cuisine",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 551-560"
  ],
  "description": "Apprenez dix mots français utiles pour cuisiner et parler des ustensiles de cuisine.",
  "objectives": [
   "Nommer des ustensiles de cuisine et des ingrédients.",
   "Comprendre des consignes simples pour cuisiner.",
   "Utiliser des verbes pour décrire la préparation d’un repas."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 57,
  "id": "verbs-open-close-put-take-bring-carry-turn-on",
  "title": "Verbs: open, close, put, take, bring, carry, turn on...",
  "fr": "Les gestes du quotidien",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 561-570"
  ],
  "description": "Apprenez dix verbes français pour ouvrir, déplacer et utiliser des objets.",
  "objectives": [
   "Demander à quelqu’un d’ouvrir ou de fermer quelque chose",
   "Dire où l’on pose ou met un objet",
   "Distinguer amener quelqu’un d’emmener quelqu’un"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 58,
  "id": "verbs-meet-start-finish-forget-remember-lose-find",
  "title": "Verbs: meet, start, finish, forget, remember, lose, find...",
  "fr": "Retrouvailles et rendez-vous",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 571-580"
  ],
  "description": "Learn everyday verbs for meeting people, remembering plans, and finishing activities.",
  "objectives": [
   "Say that you remember or forget something.",
   "Talk about starting and finishing an activity.",
   "Use verbs for greeting, introducing, and meeting up with people."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 59,
  "id": "nouns-of-place-and-direction-2",
  "title": "Nouns of place and direction 2",
  "fr": "En ville et sur la route",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 581-590"
  ],
  "description": "Apprenez dix mots français pour parler des lieux et des directions.",
  "objectives": [
   "Nommer des lieux dans une ville et un pays.",
   "Demander quel chemin prendre.",
   "Indiquer des repères pour se déplacer."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 60,
  "id": "quantity-and-amount-words",
  "title": "Quantity and amount words",
  "fr": "Au marché : les quantités",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 591-600"
  ],
  "description": "Learn useful French words for talking about amounts while shopping at a market.",
  "objectives": [
   "Name common quantities of food and drink.",
   "Understand words like « la moitié » and « davantage ».",
   "Ask for an amount politely."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 61,
  "id": "months-years-and-calendar-words",
  "title": "Months, years and calendar words",
  "fr": "Les mois et le calendrier",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 601-610"
  ],
  "description": "Learn to talk about dates, months, seasons, vacations, and school terms in French.",
  "objectives": [
   "Ask and answer the date.",
   "Name months and talk about what comes next or happened last.",
   "Talk about seasons, vacations, and school terms."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 62,
  "id": "abstract-nouns",
  "title": "Abstract nouns",
  "fr": "Les idées et les émotions",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 611-620"
  ],
  "description": "Learn common French abstract nouns through a friendly conversation in France.",
  "objectives": [
   "Recognize common abstract nouns.",
   "Talk simply about feelings and ideas.",
   "Use French articles with nouns."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 63,
  "id": "describing-people",
  "title": "Describing people",
  "fr": "Décrire les gens",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 621-630"
  ],
  "description": "Learn ten French adjectives for describing people.",
  "objectives": [
   "Describe a person's character.",
   "Describe someone's appearance.",
   "Recognize adjective agreement."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 64,
  "id": "describing-things",
  "title": "Describing things",
  "fr": "Décrire les objets",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 631-640"
  ],
  "description": "Learn useful French adjectives for describing the color, weight, and texture of everyday objects.",
  "objectives": [
   "Describe an object's color.",
   "Say whether something is heavy or lightweight.",
   "Describe how an object feels."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 65,
  "id": "nature-and-weather-2",
  "title": "Nature and weather 2",
  "fr": "Au parc",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 641-650"
  ],
  "description": "Learn ten French words for nature and weather with Adrien and Marinette.",
  "objectives": [
   "Name common things in nature and the weather.",
   "Understand a short conversation about a walk outdoors.",
   "Use aller + infinitive to talk about what is going to happen."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 66,
  "id": "society",
  "title": "Society",
  "fr": "La société — Leçon 66",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 651-660"
  ],
  "description": "Adrien et Marinette parlent de la société, des citoyens et de leurs droits.",
  "objectives": [
   "Name key parts of society.",
   "Talk about voting and politics.",
   "Understand how to say someone has the right to do something."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 67,
  "id": "language-and-learning",
  "title": "Language and learning",
  "fr": "Apprendre le français",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 661-670"
  ],
  "description": "Adrien et Marinette parlent des mots et des outils pour apprendre une langue.",
  "objectives": [
   "Nommer des outils pour apprendre le français.",
   "Poser une question simple sur la grammaire.",
   "Parler de révision et de traduction."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 68,
  "id": "verbs-try-decide-choose-change-prepare-practice",
  "title": "Verbs: try, decide, choose, change, prepare, practice...",
  "fr": "Faire des choix",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 671-680"
  ],
  "description": "Learn useful French verbs for trying, choosing, practicing, and making plans.",
  "objectives": [
   "Say what you want to try or choose.",
   "Talk about practicing and changing a plan.",
   "Use a few common verbs with an infinitive."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 69,
  "id": "verbs-can-want-need-must-may-ability-and-desire",
  "title": "Verbs: can, want, need, must, may, ability and desire",
  "fr": "Peut-on faire des crêpes ?",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 681-690"
  ],
  "description": "Apprenez à parler de ce qu’on doit faire, de ce qu’on souhaite et de ce qu’on peut réussir.",
  "objectives": [
   "Dire ce qu’il faut faire.",
   "Exprimer une préférence ou une envie.",
   "Parler de ce qu’on espère pouvoir faire."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 70,
  "id": "comparison-and-degree-words",
  "title": "Comparison and degree words",
  "fr": "Comparer et nuancer",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 691-700"
  ],
  "description": "Apprenez à comparer des personnes et des choses avec dix mots français de comparaison et de degré.",
  "objectives": [
   "Dire qu’une chose est meilleure ou pire qu’une autre.",
   "Comparer des objets avec des mots comme pareil et différent.",
   "Comprendre des comparaisons de niveau ou de qualité."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 71,
  "id": "money-and-prices-2",
  "title": "Money and prices 2",
  "fr": "À la caisse",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 701-710"
  ],
  "description": "Adrien et Marinette parlent de payer, d’économiser et de faire des achats en France.",
  "objectives": [
   "Comprendre des mots liés à l’argent et aux prix.",
   "Parler de paiements en espèces.",
   "Dire ce que l’on va faire avec aller + infinitif."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 72,
  "id": "fashion-and-appearance",
  "title": "Fashion and appearance",
  "fr": "La mode et le style",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 711-720"
  ],
  "description": "Adrien et Marinette parlent de leurs vêtements et de leur apparence.",
  "objectives": [
   "Nommer des vêtements et des accessoires.",
   "Parler des couleurs et du style.",
   "Reconnaître dix mots sur la mode."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 73,
  "id": "transportation-and-traffic-2",
  "title": "Transportation and traffic 2",
  "fr": "En route !",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 721-730"
  ],
  "description": "Adrien and Marinette talk about driving through traffic and getting to a parking lot.",
  "objectives": [
   "Say what you do while driving.",
   "Name common vehicles and places on the road.",
   "Understand a short conversation about traffic."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 74,
  "id": "housing-and-neighborhood",
  "title": "Housing and neighborhood",
  "fr": "Logement et quartier",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 731-740"
  ],
  "description": "Adrien et Marinette parlent de l’appartement et du quartier de Marinette.",
  "objectives": [
   "Nommer des éléments d’un logement.",
   "Parler de son appartement et de son voisin.",
   "Dire si l’on loue ou si l’on déménage."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 75,
  "id": "life-events",
  "title": "Life events",
  "fr": "Les étapes de la vie",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 741-750"
  ],
  "description": "Adrien et Marinette parlent de grands événements de la vie avec dix mots utiles en français.",
  "objectives": [
   "Recognize ten words for life events.",
   "Talk about important events in family life.",
   "Use aller plus an infinitive to discuss the near future."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 76,
  "id": "news-and-information",
  "title": "News and information",
  "fr": "Les nouvelles",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 751-760"
  ],
  "description": "Learn useful French words for talking about news and information.",
  "objectives": [
   "Recognize common news vocabulary.",
   "Talk about an article or report.",
   "Use the passé composé to describe completed actions."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 77,
  "id": "problems-and-trouble",
  "title": "Problems and trouble",
  "fr": "Les problèmes",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 761-770"
  ],
  "description": "Lesson 77 of a 100-lesson French vocabulary course about problems and trouble.",
  "objectives": [
   "Name common problems and accidents.",
   "Talk about breaking and repairing things.",
   "Describe a problem as difficult or serious."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 78,
  "id": "requests-permission-and-invitations",
  "title": "Requests, permission and invitations",
  "fr": "Demandes et invitations",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 771-780"
  ],
  "description": "Learn useful French words for making requests, asking permission, and accepting invitations.",
  "objectives": [
   "Accept or refuse an invitation politely.",
   "Ask to borrow something in French.",
   "Make a simple request or offer."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 79,
  "id": "emotions-2-and-personality",
  "title": "Emotions 2 and personality",
  "fr": "Les émotions et la personnalité",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 781-790"
  ],
  "description": "Adrien et Marinette parlent de leurs émotions et de leur personnalité.",
  "objectives": [
   "Name common emotions in French.",
   "Describe someone's personality.",
   "Use adjectives to talk about how people feel."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 80,
  "id": "verbs-wait-call-return-borrow-lend-send-receive",
  "title": "Verbs: wait, call, return, borrow, lend, send, receive...",
  "fr": "Rappeler et retourner",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 791-800"
  ],
  "description": "Apprenez des verbes utiles pour attendre, contacter quelqu’un et récupérer ou envoyer un objet.",
  "objectives": [
   "Dire à quelqu’un d’attendre.",
   "Parler d’un appel ou d’un contact.",
   "Expliquer qu’on va envoyer ou récupérer un objet."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 81,
  "id": "nature-3",
  "title": "Nature 3",
  "fr": "Dans la nature",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 801-810"
  ],
  "description": "Adrien et Marinette explore the countryside and learn words for the natural world.",
  "objectives": [
   "Name parts of the natural world.",
   "Recognize words for plants and land.",
   "Say what grows in a place."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 82,
  "id": "body-and-health-2",
  "title": "Body and health 2",
  "fr": "Le corps et la santé 2",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 811-820"
  ],
  "description": "Adrien et Marinette parlent de petits problèmes de santé et révisent les mots du corps.",
  "objectives": [
   "Nommer des parties du corps",
   "Parler simplement d’une douleur",
   "Comprendre deux verbes liés à la santé"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 83,
  "id": "food-2",
  "title": "Food 2",
  "fr": "Au pique-nique",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 821-830"
  ],
  "description": "Adrien et Marinette partagent un pique-nique et découvrent des mots français pour parler de nourriture.",
  "objectives": [
   "Recognize 10 common food words.",
   "Offer and share food politely.",
   "Use du, de la, and des for unspecified amounts."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 84,
  "id": "work-2",
  "title": "Work 2",
  "fr": "Au travail : entretien",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 831-840"
  ],
  "description": "Apprenez dix mots français utiles pour parler du travail et d'une recherche d'emploi.",
  "objectives": [
   "Nommer des personnes et des choses au travail.",
   "Parler d'un entretien et d'une candidature.",
   "Comprendre des mots liés aux horaires et aux tâches."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 85,
  "id": "school-2",
  "title": "School 2",
  "fr": "À l’école",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 841-850"
  ],
  "description": "Learn useful French words for talking about school supplies, classes, and breaks.",
  "objectives": [
   "Name common school supplies in French.",
   "Talk about classes and schoolwork.",
   "Ask about tests and break time."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 86,
  "id": "culture-and-france",
  "title": "Culture and France",
  "fr": "La France et sa culture",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 851-860"
  ],
  "description": "Découvrez des mots pour parler de la culture, de l’art et des traditions en France.",
  "objectives": [
   "Nommer des lieux et des éléments culturels.",
   "Parler d’un monument ou d’un festival.",
   "Utiliser quelques mots pour décrire la France."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 87,
  "id": "verbs-8",
  "title": "Verbs 8",
  "fr": "Verbes 8 : préparer une sortie",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 861-870"
  ],
  "description": "Apprenez dix verbes utiles en préparant une sortie au parc avec Adrien et Marinette.",
  "objectives": [
   "Comprendre dix verbes du quotidien.",
   "Donner de petites consignes en français.",
   "Parler d’une préparation simple."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 88,
  "id": "adjectives-3",
  "title": "Adjectives 3",
  "fr": "Adjectifs 3 : projets et plans",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 871-880"
  ],
  "description": "Learn ten useful French adjectives as Adrien and Marinette plan a school video project.",
  "objectives": [
   "Recognize ten common French adjectives.",
   "Ask if someone is free or ready.",
   "Describe a project, an object, or a sound."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 89,
  "id": "adverbs-2",
  "title": "Adverbs 2",
  "fr": "Leçon 89 : Les adverbes 2",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 881-890"
  ],
  "description": "Apprenez à utiliser dix adverbes français courants dans des conversations de tous les jours.",
  "objectives": [
   "Dire comment on fait quelque chose.",
   "Indiquer où se trouve quelque chose.",
   "Exprimer l’ordre des actions."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 90,
  "id": "nouns-miscellaneous-everyday",
  "title": "Nouns: miscellaneous everyday",
  "fr": "Les objets du quotidien",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 891-900"
  ],
  "description": "Apprenez dix noms français utiles pour parler des objets et des choses de tous les jours.",
  "objectives": [
   "Nommer des objets du quotidien.",
   "Demander un nom et un numéro.",
   "Comprendre des noms avec leurs articles."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 91,
  "id": "verbs-9",
  "title": "Verbs 9",
  "fr": "Verbes 9",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 901-910"
  ],
  "description": "Learn ten useful French verbs for talking about life, fun, and what you enjoy.",
  "objectives": [
   "Say what you like to hear and do",
   "Talk about having fun and laughing",
   "Ask whether something is enough or how long it lasts"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 92,
  "id": "adjectives-4",
  "title": "Adjectives 4",
  "fr": "Adjectifs 4 : Au parc",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 911-920"
  ],
  "description": "Apprenez dix adjectifs français pour parler d’une sortie entre amis.",
  "objectives": [
   "Décrire une personne ou un lieu.",
   "Dire si quelque chose est agréable ou dangereux.",
   "Utiliser des adjectifs au masculin et au féminin."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 93,
  "id": "nouns-4",
  "title": "Nouns 4",
  "fr": "Noms 4 : À la maison",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 921-930"
  ],
  "description": "Learn ten French nouns for parts of a home and things you find in it.",
  "objectives": [
   "Name common rooms and features of a home.",
   "Recognize ten everyday French nouns.",
   "Ask where something is in a home."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 94,
  "id": "abstract-nouns-2",
  "title": "Abstract nouns 2",
  "fr": "Les idées et les émotions",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 931-940"
  ],
  "description": "Apprenez dix noms abstraits pour parler des émotions, des valeurs et des habitudes.",
  "objectives": [
   "Recognize ten abstract nouns.",
   "Talk about trust and respect.",
   "Use le, la, and l’ with nouns."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 95,
  "id": "useful-fixed-expressions",
  "title": "Useful fixed expressions",
  "fr": "Expressions utiles — Leçon 95",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 941-950"
  ],
  "description": "Learn ten useful French expressions for making plans and reacting in everyday conversations.",
  "objectives": [
   "Recognize ten common fixed expressions.",
   "React to plans in simple French.",
   "Use expressions to agree, disagree, or set limits."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 96,
  "id": "verbs-10",
  "title": "Verbs 10",
  "fr": "Verbes 10 : En route !",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 951-960"
  ],
  "description": "Apprenez dix verbes utiles pour vous déplacer, faire une pause et organiser une sortie.",
  "objectives": [
   "Dire à quelqu’un de s’arrêter ou de continuer.",
   "Parler de repos, de stationnement et de déplacements.",
   "Demander à emporter quelque chose et prévenir un ami."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 97,
  "id": "nouns-5",
  "title": "Nouns 5",
  "fr": "Dans la maison",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 961-970"
  ],
  "description": "Adrien and Marinette practice useful French nouns around the house.",
  "objectives": [
   "Name common rooms and household items.",
   "Ask where everyday items are.",
   "Recognize masculine and feminine nouns."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 98,
  "id": "adverbs-and-conjunctions-3",
  "title": "Adverbs and conjunctions 3",
  "fr": "Adverbes et conjonctions 3",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 971-980"
  ],
  "description": "Learn ten useful French words for ordering ideas, giving reasons, and making comparisons.",
  "objectives": [
   "Use words to say what happens first and next.",
   "Connect ideas with words like “since” and “however.”",
   "Understand how ni...ni expresses “neither...nor.”"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 99,
  "id": "verbs-11",
  "title": "Verbs 11",
  "fr": "Verbes 11",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 981-990"
  ],
  "description": "Practice ten useful French verbs with Adrien and Marinette as they get ready to cook together.",
  "objectives": [
   "Recognize ten common French verbs.",
   "Use reflexive verbs like s’asseoir.",
   "Understand a short everyday conversation."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-1000",
  "number": 100,
  "id": "essential-extras",
  "title": "Essential extras",
  "fr": "Les petits mots utiles",
  "type": "Vocabulary lesson",
  "level": "Beginner",
  "minutes": 15,
  "topics": [
   "Tiny 1000",
   "Words 991-1000"
  ],
  "description": "Learn ten useful French words for talking about people, things, and details.",
  "objectives": [
   "Recognize words for someone and something.",
   "Ask and answer simple questions about everyday things.",
   "Use words for giving a reason and an approximate amount."
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 1,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-001-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-001-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-001-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "a-first-hello",
  "title": "A First Hello",
  "fr": "Bonjour, Marinette",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien and Marinette meet at a neighborhood event and introduce themselves politely.",
  "objectives": [
   "Introduce yourself in French.",
   "Ask where someone lives.",
   "Talk about meeting neighbors."
  ],
  "intro": "Listen as two strangers exchange names and talk about living in the neighborhood. Notice how they ask polite questions and respond naturally.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, je m'appelle Adrien. Et vous ?",
    "en": "Hello, my name is Adrien. And you?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → 'am called'"
     ],
     [
      "Adrien",
      "Adrien (masculine name)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, je m'appelle Marinette. Enchantée.",
    "en": "Hello, my name is Marinette. Nice to meet you.",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → 'am called'"
     ],
     [
      "Marinette",
      "Marinette (feminine name)"
     ],
     [
      "Enchantée",
      "pleased (feminine speaker)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Vous habitez dans le quartier ?",
    "en": "Do you live in the neighborhood?",
    "words": [
     [
      "Vous",
      "you (formal or plural)"
     ],
     [
      "habitez",
      "live (habiter, 'vous' form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "quartier",
      "neighborhood (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, j'habite ici, près du parc.",
    "en": "Yes, I live here, near the park.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "j'",
      "I (je, shortened before a vowel)"
     ],
     [
      "habite",
      "live (habiter, 'je' form)"
     ],
     [
      "ici",
      "here"
     ],
     [
      "près",
      "near"
     ],
     [
      "du",
      "of the (masc., de + le)"
     ],
     [
      "parc",
      "park (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Vous venez souvent à la fête ?",
    "en": "Do you often come to the party?",
    "words": [
     [
      "Vous",
      "you (formal or plural)"
     ],
     [
      "venez",
      "come (venir, 'vous' form)"
     ],
     [
      "souvent",
      "often"
     ],
     [
      "à",
      "at"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "fête",
      "party (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Je viens aujourd'hui. Et vous ?",
    "en": "I'm coming today. And you?",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'je' form)"
     ],
     [
      "aujourd'hui",
      "today"
     ],
     [
      "Et",
      "and"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je viens aussi aujourd'hui. Vous connaissez des voisins ?",
    "en": "I'm coming today too. Do you know any neighbors?",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'je' form)"
     ],
     [
      "aussi",
      "also"
     ],
     [
      "aujourd'hui",
      "today"
     ],
     [
      "Vous",
      "you (formal or plural)"
     ],
     [
      "connaissez",
      "know (connaître, 'vous' form)"
     ],
     [
      "des",
      "some (plural article)"
     ],
     [
      "voisins",
      "neighbors (masc. or mixed plural)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Mais je veux rencontrer des voisins.",
    "en": "But I want to meet some neighbors.",
    "words": [
     [
      "Mais",
      "but"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'je' form)"
     ],
     [
      "rencontrer",
      "to meet (infinitive)"
     ],
     [
      "des",
      "some (plural article)"
     ],
     [
      "voisins",
      "neighbors (masc. or mixed plural)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Alors, parlons ensemble. Enchanté !",
    "en": "Then let's talk together. Nice to meet you!",
    "words": [
     [
      "Alors",
      "so"
     ],
     [
      "parlons",
      "let's talk (parler, 'nous' command)"
     ],
     [
      "ensemble",
      "together"
     ],
     [
      "Enchanté",
      "pleased (masculine speaker)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour, je m'appelle Adrien.",
    "en": "Hello, my name is Adrien.",
    "say": "bohn-ZHOOR, zhuh mah-PELL ah-dree-EHN",
    "cat": "Introductions",
    "ex": "Bonjour, je m'appelle Adrien.",
    "exEn": "Hello, my name is Adrien.",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → 'am called'"
     ],
     [
      "Adrien",
      "Adrien (masculine name)"
     ]
    ]
   },
   {
    "fr": "Et vous ?",
    "en": "And you?",
    "say": "ay VOO",
    "cat": "Introductions",
    "ex": "Bonjour, je m'appelle Marinette. Et vous ?",
    "exEn": "Hello, my name is Marinette. And you?",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → 'am called'"
     ],
     [
      "Marinette",
      "Marinette (feminine name)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "fr": "Vous habitez dans le quartier ?",
    "en": "Do you live in the neighborhood?",
    "say": "voo zah-bee-TAY dahn luh kar-TYAY",
    "cat": "Everyday Expressions",
    "ex": "Vous habitez dans le quartier ?",
    "exEn": "Do you live in the neighborhood?",
    "exWords": [
     [
      "Vous",
      "you (formal or plural)"
     ],
     [
      "habitez",
      "live (habiter, 'vous' form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "quartier",
      "neighborhood (masc.)"
     ]
    ]
   },
   {
    "fr": "Oui, j'habite ici, près du parc.",
    "en": "Yes, I live here, near the park.",
    "say": "wee, zhah-BEET ee-SEE, preh dew PARK",
    "cat": "Everyday Expressions",
    "ex": "Oui, j'habite ici, près du parc.",
    "exEn": "Yes, I live here, near the park.",
    "exWords": [
     [
      "Oui",
      "yes"
     ],
     [
      "j'",
      "I (je, shortened before a vowel)"
     ],
     [
      "habite",
      "live (habiter, 'je' form)"
     ],
     [
      "ici",
      "here"
     ],
     [
      "près",
      "near"
     ],
     [
      "du",
      "of the (masc., de + le)"
     ],
     [
      "parc",
      "park (masc.)"
     ]
    ]
   },
   {
    "fr": "Enchantée.",
    "en": "Nice to meet you. (said by a woman)",
    "say": "ahn-shahn-TAY",
    "cat": "Introductions",
    "ex": "Bonjour, je m'appelle Marinette. Enchantée.",
    "exEn": "Hello, my name is Marinette. Nice to meet you.",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → 'am called'"
     ],
     [
      "Marinette",
      "Marinette (feminine name)"
     ],
     [
      "Enchantée",
      "pleased (feminine speaker)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Saying your name with « s'appeler »",
    "body": "To give your name, say Je m'appelle… (literally “I call myself”). The verb matches the subject: je m'appelle, tu t'appelles, il / elle s'appelle, vous vous appelez. Notice the double l in the first three and the single l with vous.",
    "examples": [
     {
      "fr": "Je m'appelle Adrien.",
      "en": "My name is Adrien."
     },
     {
      "fr": "Je m'appelle Marinette.",
      "en": "My name is Marinette."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Where does Marinette live?",
    "options": [
     "Here, near the park",
     "At the station",
     "In the mountains"
    ],
    "answer": "Here, near the park",
    "explain": "She says, « J'habite ici, près du parc. »"
   },
   {
    "type": "mc",
    "q": "What does Adrien ask Marinette after they exchange names?",
    "options": [
     "Whether she lives in the neighborhood",
     "Whether she likes the park",
     "Whether she knows his friend"
    ],
    "answer": "Whether she lives in the neighborhood",
    "explain": "He asks, « Vous habitez dans le quartier ? »"
   },
   {
    "type": "fill",
    "q": "Oui, j'habite ___, près du parc.",
    "hint": "Where you are; “here”",
    "answer": "ici",
    "explain": "« Ici » means “here.”"
   },
   {
    "type": "mc",
    "q": "What does “Vous habitez dans le quartier ?” mean?",
    "options": [
     "Yes, I live here, near the park.",
     "Do you live in the neighborhood?",
     "Are you resting?"
    ],
    "answer": "Do you live in the neighborhood?",
    "explain": "Vous habitez dans le quartier ? means “Do you live in the neighborhood?”."
   },
   {
    "type": "mc",
    "q": "What does “Bonjour, je m'appelle Adrien.” mean?",
    "options": [
     "Nice to meet you. (said by a woman)",
     "Hello, my name is Adrien.",
     "Are you resting?"
    ],
    "answer": "Hello, my name is Adrien.",
    "explain": "Bonjour, je m'appelle Adrien. means “Hello, my name is Adrien.”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 2,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-002-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-002-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-002-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "new-neighbor",
  "title": "New Neighbor",
  "fr": "Un nouveau voisin",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien and Marinette meet politely in their apartment building and chat over coffee.",
  "objectives": [
   "Greet a new neighbor.",
   "Say your name and ask a simple question.",
   "Make a friendly coffee invitation."
  ],
  "intro": "Listen to two neighbors meet in the hallway. Notice how they use “vous” to be polite.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, vous êtes ma nouvelle voisine ?",
    "en": "Hello, are you my new neighbor?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "vous",
      "you (formal/plural subject)"
     ],
     [
      "êtes",
      "are (être, vous form)"
     ],
     [
      "ma",
      "my (fem.)"
     ],
     [
      "nouvelle",
      "new (fem.)"
     ],
     [
      "voisine",
      "neighbor (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Bonjour ! Oui, je suis Marinette.",
    "en": "Hello! Yes, I’m Marinette.",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, je form)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Enchanté, je suis Adrien.",
    "en": "Nice to meet you, I’m Adrien.",
    "words": [
     [
      "Enchanté",
      "pleased to meet you (masc.)"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, je form)"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Enchantée ! Vous habitez ici ?",
    "en": "Nice to meet you! Do you live here?",
    "words": [
     [
      "Enchantée",
      "pleased to meet you (fem.)"
     ],
     [
      "Vous",
      "you (formal/plural subject)"
     ],
     [
      "habitez",
      "live (habiter, vous form)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, dans cet immeuble, au même étage.",
    "en": "Yes, in this building, on the same floor.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "dans",
      "in"
     ],
     [
      "cet",
      "this (masc., before vowel)"
     ],
     [
      "immeuble",
      "apartment building (masc.)"
     ],
     [
      "au",
      "at the (à + le)"
     ],
     [
      "même",
      "same"
     ],
     [
      "étage",
      "floor (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Vous voulez que je vous aide ?",
    "en": "Do you want me to help you?",
    "words": [
     [
      "Vous",
      "you (formal/plural subject)"
     ],
     [
      "voulez",
      "want (vouloir, vous form)"
     ],
     [
      "que",
      "that"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "vous",
      "you (object pronoun)"
     ],
     [
      "aide",
      "help (aider, je form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci, c'est très gentil.",
    "en": "Thank you, that’s very kind.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "c'",
      "it (ce, shortened before a vowel)"
     ],
     [
      "est",
      "is (être, il/elle form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "gentil",
      "kind (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Vous voulez prendre un café avec moi ?",
    "en": "Would you like to have a coffee with me?",
    "words": [
     [
      "Vous",
      "you (formal/plural subject)"
     ],
     [
      "voulez",
      "want (vouloir, vous form)"
     ],
     [
      "prendre",
      "to have (prendre, infinitive)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, volontiers ! À bientôt !",
    "en": "Yes, gladly! See you soon!",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "volontiers",
      "gladly"
     ],
     [
      "À",
      "to"
     ],
     [
      "bientôt",
      "soon"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour !",
    "en": "Hello!",
    "say": "bon-ZHOOR",
    "cat": "Greetings",
    "ex": "Bonjour, Adrien !",
    "exEn": "Hello, Adrien!",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "fr": "Je suis Marinette.",
    "en": "I’m Marinette.",
    "say": "zhuh swee mah-ree-NET",
    "cat": "Introductions",
    "ex": "Je suis Adrien.",
    "exEn": "I’m Adrien.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, je form)"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "fr": "Vous habitez ici ?",
    "en": "Do you live here?",
    "say": "voo zah-bee-TAY ee-SEE",
    "cat": "Daily Life",
    "ex": "Vous habitez dans cet immeuble ?",
    "exEn": "Do you live in this building?",
    "exWords": [
     [
      "Vous",
      "you (formal/plural subject)"
     ],
     [
      "habitez",
      "live (habiter, vous form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "cet",
      "this (masc., before vowel)"
     ],
     [
      "immeuble",
      "apartment building (masc.)"
     ]
    ]
   },
   {
    "fr": "Vous voulez que je vous aide ?",
    "en": "Do you want me to help you?",
    "say": "voo voo-LAY kuh zhuh voo-ZED",
    "cat": "Common Verbs",
    "ex": "Vous voulez que je vous aide ?",
    "exEn": "Do you want me to help you?",
    "exWords": [
     [
      "Vous",
      "you (formal/plural subject)"
     ],
     [
      "voulez",
      "want (vouloir, vous form)"
     ],
     [
      "que",
      "that"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "vous",
      "you (object pronoun)"
     ],
     [
      "aide",
      "help (aider, je form)"
     ]
    ]
   },
   {
    "fr": "Vous voulez prendre un café avec moi ?",
    "en": "Would you like to have a coffee with me?",
    "say": "voo voo-LAY prahndr un kah-FAY ah-vek MWAH",
    "cat": "Food & Drink",
    "ex": "Vous voulez prendre un café avec moi ?",
    "exEn": "Would you like to have a coffee with me?",
    "exWords": [
     [
      "Vous",
      "you (formal/plural subject)"
     ],
     [
      "voulez",
      "want (vouloir, vous form)"
     ],
     [
      "prendre",
      "to have (prendre, infinitive)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "moi",
      "me"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Polite questions with vous",
    "body": "Use vous for one person you do not know well. For a yes-or-no question, keep the normal word order and let your voice rise: Vous habitez ici ? To offer help, learn the whole phrase Vous voulez que je vous aide ?",
    "examples": [
     {
      "fr": "Vous habitez ici ?",
      "en": "Do you live here?"
     },
     {
      "fr": "Vous voulez que je vous aide ?",
      "en": "Do you want me to help you?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Where does Adrien live?",
    "options": [
     "In the same building and on the same floor",
     "In another city",
     "In Marinette’s apartment"
    ],
    "answer": "In the same building and on the same floor",
    "explain": "Adrien says he lives in the building, on the same floor."
   },
   {
    "type": "mc",
    "q": "What does Marinette invite Adrien to have?",
    "options": [
     "A coffee",
     "A meal",
     "A book"
    ],
    "answer": "A coffee",
    "explain": "She asks if he would like to have a coffee with her."
   },
   {
    "type": "fill",
    "q": "Oui, dans cet ___, au même étage.",
    "hint": "building",
    "answer": "immeuble",
    "explain": "“Immeuble” means “building.”"
   },
   {
    "type": "mc",
    "q": "What does “Bonjour !” mean?",
    "options": [
     "Let's stay at home.",
     "Hello!",
     "Would you like to have a coffee with me?"
    ],
    "answer": "Hello!",
    "explain": "Bonjour ! means “Hello!”."
   },
   {
    "type": "mc",
    "q": "What does “Vous habitez ici ?” mean?",
    "options": [
     "Would you like to have a coffee with me?",
     "Do you live here?",
     "Would you like to give me the phone number?"
    ],
    "answer": "Do you live here?",
    "explain": "Vous habitez ici ? means “Do you live here?”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 3,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-003-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-003-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-003-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "meet-my-friend",
  "title": "Meet My Friend",
  "fr": "Rencontrer un ami au café",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien est au café avec Marinette, une amie.",
  "objectives": [
   "Introduce a friend politely.",
   "Ask what someone would like.",
   "Talk about visiting a café."
  ],
  "intro": "Listen as Adrien introduces Marinette. They chat and order coffee.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour ! Voici Marinette, une amie.",
    "en": "Hello! This is Marinette, a friend.",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Voici",
      "here is"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "une",
      "a (fem.)"
     ],
     [
      "amie",
      "friend (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, enchantée. Je suis nouvelle ici.",
    "en": "Hello, pleased to meet you. I’m new here.",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "enchantée",
      "delighted (fem.)"
     ],
     [
      "Je",
      "I"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "nouvelle",
      "new (fem.)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Tu veux un café ?",
    "en": "Would you like a coffee?",
    "words": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "veux",
      "want (vouloir, 'tu' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, merci. Et toi ?",
    "en": "Yes, thank you. And you?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "merci",
      "thanks"
     ],
     [
      "Et",
      "and"
     ],
     [
      "toi",
      "you (stressed form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je prends un café aussi.",
    "en": "I’ll have a coffee too.",
    "words": [
     [
      "Je",
      "I"
     ],
     [
      "prends",
      "take (prendre, 'je' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ],
     [
      "aussi",
      "also"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Tu viens souvent ici ?",
    "en": "Do you come here often?",
    "words": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "viens",
      "come (venir, 'tu' form)"
     ],
     [
      "souvent",
      "often"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, je viens souvent ici.",
    "en": "Yes, I come here often.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I"
     ],
     [
      "viens",
      "come (venir, 'je' form)"
     ],
     [
      "souvent",
      "often"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "C'est très agréable ici !",
    "en": "It’s very nice here!",
    "words": [
     [
      "C'",
      "it (ce, shortened before a vowel)"
     ],
     [
      "est",
      "is (être, 'ce' form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "agréable",
      "pleasant"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Bienvenue au café, Marinette !",
    "en": "Welcome to the café, Marinette!",
    "words": [
     [
      "Bienvenue",
      "welcome"
     ],
     [
      "au",
      "to the (à + le; masc.)"
     ],
     [
      "café",
      "café (masc.)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Voici Marinette, une amie.",
    "en": "This is Marinette, a friend.",
    "say": "vwah-SEE ma-ree-NET, oon-na-MEE",
    "cat": "Introductions",
    "ex": "Voici Marinette, une amie.",
    "exEn": "This is Marinette, a friend.",
    "exWords": [
     [
      "Voici",
      "here is"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "une",
      "a (fem.)"
     ],
     [
      "amie",
      "friend (fem.)"
     ]
    ]
   },
   {
    "fr": "Enchantée.",
    "en": "Pleased to meet you.",
    "say": "ahn-shahn-TAY",
    "cat": "Greetings",
    "ex": "Bonjour, enchantée.",
    "exEn": "Hello, pleased to meet you.",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "enchantée",
      "delighted (fem.)"
     ]
    ]
   },
   {
    "fr": "Tu veux un café ?",
    "en": "Would you like a coffee?",
    "say": "too vuh uhn kah-FAY",
    "cat": "Food & Drink",
    "ex": "Tu veux un café ?",
    "exEn": "Would you like a coffee?",
    "exWords": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "veux",
      "want (vouloir, 'tu' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ]
    ]
   },
   {
    "fr": "Je prends un café aussi.",
    "en": "I’ll have a coffee too.",
    "say": "zhuh prahn uhn kah-FAY oh-SEE",
    "cat": "Food & Drink",
    "ex": "Je prends un café aussi.",
    "exEn": "I’ll have a coffee too.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "prends",
      "take (prendre, 'je' form)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "café",
      "coffee (masc.)"
     ],
     [
      "aussi",
      "also"
     ]
    ]
   },
   {
    "fr": "Tu viens souvent ici ?",
    "en": "Do you come here often?",
    "say": "too vyen soo-VAHN ee-SEE",
    "cat": "Common Verbs",
    "ex": "Tu viens souvent ici ?",
    "exEn": "Do you come here often?",
    "exWords": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "viens",
      "come (venir, 'tu' form)"
     ],
     [
      "souvent",
      "often"
     ],
     [
      "ici",
      "here"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Offering with « Tu veux… ? »",
    "body": "Offer something to a friend with Tu veux + noun: Tu veux un café ? Politely, say Vous voulez… ? Accept with Oui, je veux bien and refuse with Non, merci.",
    "examples": [
     {
      "fr": "Tu veux un café ?",
      "en": "Would you like a coffee?"
     },
     {
      "fr": "Tu veux un thé ?",
      "en": "Would you like a tea?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Where is Marinette new?",
    "options": [
     "At the café",
     "At Adrien’s house",
     "At the school"
    ],
    "answer": "At the café",
    "explain": "Marinette says, « Je suis nouvelle ici », and Adrien welcomes her to the café."
   },
   {
    "type": "mc",
    "q": "What does Adrien order too?",
    "options": [
     "A coffee",
     "A tea",
     "Water"
    ],
    "answer": "A coffee",
    "explain": "He says, « Je prends un café aussi. »"
   },
   {
    "type": "fill",
    "q": "Je prends un ___ aussi.",
    "hint": "The drink Adrien orders.",
    "answer": "café",
    "explain": "Adrien says he’ll have a coffee too."
   },
   {
    "type": "mc",
    "q": "What does “Tu viens souvent ici ?” mean?",
    "options": [
     "Do you have a dish with fish?",
     "I work with you.",
     "Do you come here often?"
    ],
    "answer": "Do you come here often?",
    "explain": "Tu viens souvent ici ? means “Do you come here often?”."
   },
   {
    "type": "mc",
    "q": "What does “Je prends un café aussi.” mean?",
    "options": [
     "This is Marinette, a friend.",
     "Do you want to watch the film again with me?",
     "I’ll have a coffee too."
    ],
    "answer": "I’ll have a coffee too.",
    "explain": "Je prends un café aussi. means “I’ll have a coffee too.”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 4,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-004-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-004-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-004-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "where-are-you-from",
  "title": "Where Are You From?",
  "fr": "D’où viens-tu ?",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Two new classmates casually ask where each other is from before class.",
  "objectives": [
   "Greet a new classmate.",
   "Ask where someone is from.",
   "Say where you are from."
  ],
  "intro": "Adrien and Marinette meet in class and talk about where they are from. Listen for a simple way to ask and answer about someone’s origin.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, tu es nouvelle dans la classe ?",
    "en": "Hello, are you new in the class?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "tu",
      "you (informal subject pronoun)"
     ],
     [
      "es",
      "are (être, 'tu' form)"
     ],
     [
      "nouvelle",
      "new (feminine)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "classe",
      "class (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, je suis nouvelle. Et toi ?",
    "en": "Yes, I’m new. And you?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "nouvelle",
      "new (feminine)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "toi",
      "you (stressed pronoun)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je m'appelle Adrien. Tu viens d'où ?",
    "en": "My name is Adrien. Where are you from?",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → 'am called'"
     ],
     [
      "Adrien",
      "Adrien (masculine name)"
     ],
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'tu' form)"
     ],
     [
      "d'",
      "from (de, shortened before a vowel)"
     ],
     [
      "où",
      "where"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Je viens de France. Et toi ?",
    "en": "I’m from France. And you?",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'je' form)"
     ],
     [
      "de",
      "from"
     ],
     [
      "France",
      "France (fem.)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "toi",
      "you (stressed pronoun)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je viens d'un petit village.",
    "en": "I’m from a small village.",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'je' form)"
     ],
     [
      "d'",
      "from (de, shortened before a vowel)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "petit",
      "small (masculine)"
     ],
     [
      "village",
      "village (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "C'est près de la ville ?",
    "en": "Is it near the city?",
    "words": [
     [
      "C'",
      "this/it (ce, shortened before a vowel)"
     ],
     [
      "est",
      "is (être, 'il/elle' form)"
     ],
     [
      "près",
      "near"
     ],
     [
      "de",
      "of (part of 'près de', near)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "ville",
      "city (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, c'est près de la ville.",
    "en": "Yes, it’s near the city.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "c'",
      "this/it (ce, shortened before a vowel)"
     ],
     [
      "est",
      "is (être, 'il/elle' form)"
     ],
     [
      "près",
      "near"
     ],
     [
      "de",
      "of (part of 'près de', near)"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "ville",
      "city (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Enchantée, Adrien. À bientôt !",
    "en": "Nice to meet you, Adrien. See you soon!",
    "words": [
     [
      "Enchantée",
      "pleased to meet you (feminine)"
     ],
     [
      "Adrien",
      "Adrien (masculine name)"
     ],
     [
      "À",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Enchanté, Marinette. À bientôt !",
    "en": "Nice to meet you, Marinette. See you soon!",
    "words": [
     [
      "Enchanté",
      "pleased to meet you (masculine)"
     ],
     [
      "Marinette",
      "Marinette (feminine name)"
     ],
     [
      "À",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour.",
    "en": "Hello.",
    "say": "bohn-ZHOOR",
    "cat": "Greetings",
    "ex": "Bonjour, tu es nouvelle ?",
    "exEn": "Hello, are you new?",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "tu",
      "you (informal subject pronoun)"
     ],
     [
      "es",
      "are (être, 'tu' form)"
     ],
     [
      "nouvelle",
      "new (feminine)"
     ]
    ]
   },
   {
    "fr": "Tu viens d'où ?",
    "en": "Where are you from?",
    "say": "tyoo vyen DOO",
    "cat": "Introductions",
    "ex": "Tu viens d'où ?",
    "exEn": "Where are you from?",
    "exWords": [
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'tu' form)"
     ],
     [
      "d'",
      "from (de, shortened before a vowel)"
     ],
     [
      "où",
      "where"
     ]
    ]
   },
   {
    "fr": "Je viens de France.",
    "en": "I’m from France.",
    "say": "zhuh vyen duh FRAHNS",
    "cat": "Introductions",
    "ex": "Je viens de France.",
    "exEn": "I’m from France.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'je' form)"
     ],
     [
      "de",
      "from"
     ],
     [
      "France",
      "France (fem.)"
     ]
    ]
   },
   {
    "fr": "Et toi ?",
    "en": "And you?",
    "say": "ay TWAH",
    "cat": "Everyday Expressions",
    "ex": "Je viens de France. Et toi ?",
    "exEn": "I’m from France. And you?",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "viens",
      "come (venir, 'je' form)"
     ],
     [
      "de",
      "from"
     ],
     [
      "France",
      "France (fem.)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "toi",
      "you (stressed pronoun)"
     ]
    ]
   },
   {
    "fr": "À bientôt !",
    "en": "See you soon!",
    "say": "ah byen-TOH",
    "cat": "Everyday Expressions",
    "ex": "Enchantée. À bientôt !",
    "exEn": "Nice to meet you. See you soon!",
    "exWords": [
     [
      "Enchantée",
      "pleased to meet you (feminine)"
     ],
     [
      "À",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Using venir de for origin",
    "body": "Use venir de to say where you are from. With a city, keep de (de Paris). With countries: de for feminine (de France), du for masculine (du Canada), d' before a vowel (d'Italie) and des for plural (des États-Unis). Ask: Tu viens d'où ?",
    "examples": [
     {
      "fr": "Je viens de France.",
      "en": "I’m from France."
     },
     {
      "fr": "Tu viens d'où ?",
      "en": "Where are you from?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Where is Marinette from?",
    "options": [
     "France",
     "A small village",
     "The city"
    ],
    "answer": "France",
    "explain": "Marinette says, “Je viens de France.”"
   },
   {
    "type": "mc",
    "q": "Where is Adrien from?",
    "options": [
     "A small village",
     "France",
     "The city"
    ],
    "answer": "A small village",
    "explain": "Adrien says, “Je viens d'un petit village.”"
   },
   {
    "type": "fill",
    "q": "Je viens d'un ___ village.",
    "hint": "A word meaning “small.”",
    "answer": "petit",
    "explain": "Adrien says he comes from a small village."
   },
   {
    "type": "mc",
    "q": "What does “Tu viens d'où ?” mean?",
    "options": [
     "Where are you from?",
     "When are the emergency services arriving?",
     "See you soon!"
    ],
    "answer": "Where are you from?",
    "explain": "Tu viens d'où ? means “Where are you from?”."
   },
   {
    "type": "mc",
    "q": "What does “Bonjour.” mean?",
    "options": [
     "Hello, ma’am.",
     "Hello.",
     "When are the emergency services arriving?"
    ],
    "answer": "Hello.",
    "explain": "Bonjour. means “Hello.”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 5,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-005-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-005-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-005-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "what-languages-do-you-speak",
  "title": "What Languages Do You Speak?",
  "fr": "Vous parlez français ?",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien and Marinette meet at a language exchange and talk about speaking French.",
  "objectives": [
   "Ask whether someone speaks French.",
   "Say that you speak French.",
   "Suggest practicing French together."
  ],
  "intro": "Listen as Adrien and Marinette greet each other and talk about practicing French together. Notice how they ask about speaking French and offer to learn together.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, je m'appelle Adrien. Tu parles français ?",
    "en": "Hello, my name is Adrien. Do you speak French?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → am called"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ],
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "parles",
      "speak (parler, 'tu' form)"
     ],
     [
      "français",
      "French (masc. language)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, Adrien. Oui, je parle français. Et toi ?",
    "en": "Hello, Adrien. Yes, I speak French. And you?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ],
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "parle",
      "speak (parler, 'je' form)"
     ],
     [
      "français",
      "French (masc. language)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "toi",
      "you (informal stressed pronoun)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je parle français.",
    "en": "I speak French.",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "parle",
      "speak (parler, 'je' form)"
     ],
     [
      "français",
      "French (masc. language)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Tu veux pratiquer avec moi ?",
    "en": "Would you like to practice with me?",
    "words": [
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'tu' form)"
     ],
     [
      "pratiquer",
      "practice (pratiquer, infinitive)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "moi",
      "me (stressed pronoun)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, avec plaisir. Nous parlons français maintenant ?",
    "en": "Yes, gladly. Shall we speak French now?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "avec",
      "with"
     ],
     [
      "plaisir",
      "pleasure (masc.)"
     ],
     [
      "Nous",
      "we (subject pronoun)"
     ],
     [
      "parlons",
      "speak (parler, 'nous' form)"
     ],
     [
      "français",
      "French (masc. language)"
     ],
     [
      "maintenant",
      "now"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "D'accord. Tu peux répéter, s'il te plaît ?",
    "en": "All right. Can you repeat, please?",
    "words": [
     [
      "D'",
      "of (de, shortened before a vowel)"
     ],
     [
      "accord",
      "agreement (masc.)"
     ],
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "peux",
      "can (pouvoir, 'tu' form)"
     ],
     [
      "répéter",
      "repeat (répéter, infinitive)"
     ],
     [
      "s'",
      "if (si, shortened before il)"
     ],
     [
      "il",
      "it (subject pronoun)"
     ],
     [
      "te",
      "yourself (reflexive pronoun)"
     ],
     [
      "plaît",
      "pleases (plaire, 'il' form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, bien sûr. Je peux répéter.",
    "en": "Yes, of course. I can repeat.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "bien",
      "well"
     ],
     [
      "sûr",
      "sure"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "peux",
      "can (pouvoir, 'je' form)"
     ],
     [
      "répéter",
      "repeat (répéter, infinitive)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Merci, Adrien. Je veux aussi apprendre avec toi.",
    "en": "Thank you, Adrien. I also want to learn with you.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'je' form)"
     ],
     [
      "aussi",
      "also"
     ],
     [
      "apprendre",
      "learn (apprendre, infinitive)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "toi",
      "you (informal stressed pronoun)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Avec plaisir. À bientôt, Marinette !",
    "en": "Gladly. See you soon, Marinette!",
    "words": [
     [
      "Avec",
      "with"
     ],
     [
      "plaisir",
      "pleasure (masc.)"
     ],
     [
      "À",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour.",
    "en": "Hello.",
    "say": "bohn-ZHOOR",
    "cat": "Greetings",
    "ex": "Bonjour, Adrien.",
    "exEn": "Hello, Adrien.",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "fr": "Tu parles français ?",
    "en": "Do you speak French?",
    "say": "tyoo parl frahn-SAY",
    "cat": "Introductions",
    "ex": "Tu parles français ?",
    "exEn": "Do you speak French?",
    "exWords": [
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "parles",
      "speak (parler, 'tu' form)"
     ],
     [
      "français",
      "French (masc. language)"
     ]
    ]
   },
   {
    "fr": "Je parle français.",
    "en": "I speak French.",
    "say": "zhuh parl frahn-SAY",
    "cat": "Introductions",
    "ex": "Je parle français.",
    "exEn": "I speak French.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "parle",
      "speak (parler, 'je' form)"
     ],
     [
      "français",
      "French (masc. language)"
     ]
    ]
   },
   {
    "fr": "Tu veux pratiquer avec moi ?",
    "en": "Would you like to practice with me?",
    "say": "tyoo vuh prahk-tee-KAY ah-vek MWAH",
    "cat": "Common Verbs",
    "ex": "Tu veux pratiquer avec moi ?",
    "exEn": "Would you like to practice with me?",
    "exWords": [
     [
      "Tu",
      "you (informal subject pronoun)"
     ],
     [
      "veux",
      "want (vouloir, 'tu' form)"
     ],
     [
      "pratiquer",
      "practice (pratiquer, infinitive)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "moi",
      "me (stressed pronoun)"
     ]
    ]
   },
   {
    "fr": "Avec plaisir.",
    "en": "Gladly.",
    "say": "ah-vek pleh-ZEER",
    "cat": "Everyday Expressions",
    "ex": "Oui, avec plaisir.",
    "exEn": "Yes, gladly.",
    "exWords": [
     [
      "Oui",
      "yes"
     ],
     [
      "avec",
      "with"
     ],
     [
      "plaisir",
      "pleasure (masc.)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Speaking a language",
    "body": "Put the language straight after parler, with no article: Je parle français. Add un peu for “a little”. Language names take a small letter. To ask, keep the word order and raise your voice: Tu parles français ?",
    "examples": [
     {
      "fr": "Je parle français.",
      "en": "I speak French."
     },
     {
      "fr": "Tu parles français ?",
      "en": "Do you speak French?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which language does Marinette say she speaks?",
    "options": [
     "French",
     "English",
     "Spanish"
    ],
    "answer": "French",
    "explain": "Marinette says, “Je parle français.”"
   },
   {
    "type": "mc",
    "q": "Which language does Adrien say he speaks?",
    "options": [
     "French",
     "English",
     "Spanish"
    ],
    "answer": "French",
    "explain": "Adrien says, “Je parle français.”"
   },
   {
    "type": "fill",
    "q": "Je parle ___.",
    "hint": "The language Adrien and Marinette say they speak.",
    "answer": "français",
    "explain": "Adrien and Marinette both say they speak French."
   },
   {
    "type": "mc",
    "q": "What does “Avec plaisir.” mean?",
    "options": [
     "Stay here; I’m with you.",
     "I'll return it to you tomorrow morning.",
     "Gladly."
    ],
    "answer": "Gladly.",
    "explain": "Avec plaisir. means “Gladly.”."
   },
   {
    "type": "mc",
    "q": "What does “Bonjour.” mean?",
    "options": [
     "Stay here; I’m with you.",
     "Hello.",
     "I'll return it to you tomorrow morning."
    ],
    "answer": "Hello.",
    "explain": "Bonjour. means “Hello.”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 6,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-006-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-006-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-006-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "first-day-in-class",
  "title": "First Day in Class",
  "fr": "Le jour en classe",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien rencontre Marinette et cherche son cahier en classe.",
  "objectives": [
   "Se saluer avec respect en classe.",
   "Se présenter et demander le nom de quelqu’un.",
   "Demander où est une chose."
  ],
  "intro": "Écoutez un élève et Marinette se saluer le jour du cours. Apprenez à vous présenter et à demander où est une chose.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, madame. Je suis nouveau dans la classe.",
    "en": "Hello, ma’am. I’m new in the class.",
    "words": [
     [
      "Bonjour",
      "hello; good morning"
     ],
     [
      "madame",
      "madam"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "nouveau",
      "new (masc.)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "classe",
      "class (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, Adrien. Bienvenue au cours de français.",
    "en": "Hello, Adrien. Welcome to French class.",
    "words": [
     [
      "Bonjour",
      "hello; good morning"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ],
     [
      "Bienvenue",
      "welcome"
     ],
     [
      "au",
      "to the (à + le, masc.)"
     ],
     [
      "cours",
      "course; class (masc.)"
     ],
     [
      "de",
      "of"
     ],
     [
      "français",
      "French (language)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Vous êtes professeur ?",
    "en": "Are you a teacher?",
    "words": [
     [
      "Vous",
      "you (formal or plural)"
     ],
     [
      "êtes",
      "are (être, 'vous' form)"
     ],
     [
      "professeur",
      "teacher (masc. or fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, je suis professeur. Comment vous appelez-vous ?",
    "en": "Yes, I’m a teacher. What is your name?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "professeur",
      "teacher (masc. or fem.)"
     ],
     [
      "Comment",
      "how"
     ],
     [
      "vous",
      "yourself (reflexive pronoun)"
     ],
     [
      "appelez",
      "call (s'appeler, 'vous' form)"
     ],
     [
      "vous",
      "you (inversion subject pronoun)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je m’appelle Adrien. Et vous ?",
    "en": "My name is Adrien. And you?",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "m’",
      "myself (me, shortened before a vowel)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → am called"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ],
     [
      "Et",
      "and"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Je m’appelle Marinette. Enchantée.",
    "en": "My name is Marinette. Pleased to meet you.",
    "words": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "m’",
      "myself (me, shortened before a vowel)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → am called"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Enchantée",
      "pleased to meet you (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Où est mon cahier, s’il vous plaît ?",
    "en": "Where is my notebook, please?",
    "words": [
     [
      "Où",
      "where"
     ],
     [
      "est",
      "is (être, 'il/elle' form)"
     ],
     [
      "mon",
      "my (masc.)"
     ],
     [
      "cahier",
      "notebook (masc.)"
     ],
     [
      "s’",
      "if (si, shortened before a vowel)"
     ],
     [
      "il",
      "it (subject pronoun)"
     ],
     [
      "vous",
      "you (formal or plural)"
     ],
     [
      "plaît",
      "pleases (plaire, third-person singular)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Il est sur la table, près du livre.",
    "en": "It’s on the table, near the book.",
    "words": [
     [
      "Il",
      "it (subject pronoun)"
     ],
     [
      "est",
      "is (être, 'il/elle' form)"
     ],
     [
      "sur",
      "on"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "table",
      "table (fem.)"
     ],
     [
      "près",
      "near"
     ],
     [
      "du",
      "of the (de + le, masc.)"
     ],
     [
      "livre",
      "book (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci, madame. Je suis prêt pour le cours.",
    "en": "Thank you, ma’am. I’m ready for class.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "madame",
      "madam"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "prêt",
      "ready (masc.)"
     ],
     [
      "pour",
      "for"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "cours",
      "course; class (masc.)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour, madame.",
    "en": "Hello, ma’am.",
    "say": "bohn-ZHOOR mah-DAM",
    "cat": "Greetings",
    "ex": "Bonjour, madame. Je suis Adrien.",
    "exEn": "Hello, ma’am. I’m Adrien.",
    "exWords": [
     [
      "Bonjour",
      "hello; good morning"
     ],
     [
      "madame",
      "madam"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "fr": "Je m’appelle Adrien.",
    "en": "My name is Adrien.",
    "say": "zhuh mah-PELL ah-dree-YEN",
    "cat": "Introductions",
    "ex": "Je m’appelle Marinette.",
    "exEn": "My name is Marinette.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "m’",
      "myself (me, shortened before a vowel)"
     ],
     [
      "appelle",
      "call (s'appeler, 'je' form) → am called"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   },
   {
    "fr": "Comment vous appelez-vous ?",
    "en": "What is your name?",
    "say": "koh-MAHN voo zahp-LAY VOO",
    "cat": "Introductions",
    "ex": "Comment vous appelez-vous ?",
    "exEn": "What is your name?",
    "exWords": [
     [
      "Comment",
      "how"
     ],
     [
      "vous",
      "yourself (reflexive pronoun)"
     ],
     [
      "appelez",
      "call (s'appeler, 'vous' form)"
     ],
     [
      "vous",
      "you (inversion subject pronoun)"
     ]
    ]
   },
   {
    "fr": "Où est mon cahier, s’il vous plaît ?",
    "en": "Where is my notebook, please?",
    "say": "OO eh mohn kah-YAY, seel voo PLEH",
    "cat": "Work & School",
    "ex": "Où est mon cahier, s’il vous plaît ?",
    "exEn": "Where is my notebook, please?",
    "exWords": [
     [
      "Où",
      "where"
     ],
     [
      "est",
      "is (être, 'il/elle' form)"
     ],
     [
      "mon",
      "my (masc.)"
     ],
     [
      "cahier",
      "notebook (masc.)"
     ],
     [
      "s’",
      "if (si, shortened before a vowel)"
     ],
     [
      "il",
      "it (subject pronoun)"
     ],
     [
      "vous",
      "you (formal or plural)"
     ],
     [
      "plaît",
      "pleases (plaire, third-person singular)"
     ]
    ]
   },
   {
    "fr": "Je suis prêt pour le cours.",
    "en": "I’m ready for class.",
    "say": "zhuh swee PREH poor luh KOOR",
    "cat": "Work & School",
    "ex": "Je suis prêt pour le cours.",
    "exEn": "I’m ready for class.",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "suis",
      "am (être, 'je' form)"
     ],
     [
      "prêt",
      "ready (masc.)"
     ],
     [
      "pour",
      "for"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "cours",
      "course; class (masc.)"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Using être to identify yourself",
    "body": "Être means “to be”: je suis, tu es, vous êtes. Describing words match the person (nouveau for a man, nouvelle for a woman). With a job, French drops “a”: Je suis étudiant.",
    "examples": [
     {
      "fr": "Je suis nouveau dans la classe.",
      "en": "I’m new in the class."
     },
     {
      "fr": "Vous êtes professeur ?",
      "en": "Are you a teacher?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Who is the teacher?",
    "options": [
     "Adrien",
     "Marinette",
     "The student"
    ],
    "answer": "Marinette",
    "explain": "Marinette says she is the teacher."
   },
   {
    "type": "mc",
    "q": "Where is Adrien’s notebook?",
    "options": [
     "On the table, near the book",
     "In the class",
     "Near the door"
    ],
    "answer": "On the table, near the book",
    "explain": "Marinette says it is sur la table, près du livre."
   },
   {
    "type": "fill",
    "q": "Je suis ___ dans la classe.",
    "hint": "New (masculine).",
    "answer": "nouveau",
    "explain": "Adrien says he is new in the class."
   },
   {
    "type": "mc",
    "q": "What does “Comment vous appelez-vous ?” mean?",
    "options": [
     "What is your name?",
     "I’m ready for class.",
     "My name is Adrien."
    ],
    "answer": "What is your name?",
    "explain": "Comment vous appelez-vous ? means “What is your name?”."
   },
   {
    "type": "mc",
    "q": "What does “Bonjour, madame.” mean?",
    "options": [
     "Hello",
     "Hello, ma’am.",
     "My name is Adrien."
    ],
    "answer": "Hello, ma’am.",
    "explain": "Bonjour, madame. means “Hello, ma’am.”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 7,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-007-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-007-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-007-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "meeting-the-host",
  "title": "Meeting the Host",
  "fr": "Bonjour chez Marinette",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien arrive chez Marinette et dit bonjour à la porte.",
  "objectives": [
   "Greet a host politely.",
   "Ask if you may come in.",
   "Accept an invitation to enter."
  ],
  "intro": "Adrien arrives at Marinette’s front door. They greet each other and go inside.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, Marinette !",
    "en": "Hello, Marinette!",
    "words": [
     [
      "Bonjour",
      "hello (greeting)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, Adrien ! Bienvenue chez moi.",
    "en": "Hello, Adrien! Welcome to my home.",
    "words": [
     [
      "Bonjour",
      "hello (greeting)"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ],
     [
      "Bienvenue",
      "welcome"
     ],
     [
      "chez",
      "at the home of"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci. Je peux entrer ?",
    "en": "Thank you. May I come in?",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "peux",
      "can (pouvoir, je form)"
     ],
     [
      "entrer",
      "enter (infinitive)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, bien sûr. Entrez, s'il vous plaît.",
    "en": "Yes, of course. Come in, please.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "bien",
      "very"
     ],
     [
      "sûr",
      "sure (masc.)"
     ],
     [
      "Entrez",
      "enter (entrer, vous command)"
     ],
     [
      "s'",
      "if (si, shortened before vowel)"
     ],
     [
      "il",
      "it (impersonal subject)"
     ],
     [
      "vous",
      "you (formal or plural)"
     ],
     [
      "plaît",
      "pleases (plaire, il form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Voici un petit cadeau pour vous.",
    "en": "Here is a small gift for you.",
    "words": [
     [
      "Voici",
      "here is"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "petit",
      "small (masc.)"
     ],
     [
      "cadeau",
      "gift (masc.)"
     ],
     [
      "pour",
      "for"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Merci, c'est très gentil.",
    "en": "Thank you, that's very kind.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "c'",
      "it (ce, shortened before vowel)"
     ],
     [
      "est",
      "is (être, il form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "gentil",
      "kind (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "La maison est très belle.",
    "en": "The house is very beautiful.",
    "words": [
     [
      "La",
      "the (fem.)"
     ],
     [
      "maison",
      "house (fem.)"
     ],
     [
      "est",
      "is (être, elle form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "belle",
      "beautiful (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Vous voulez entrer dans le salon ?",
    "en": "Would you like to come into the living room?",
    "words": [
     [
      "Vous",
      "you (formal or plural)"
     ],
     [
      "voulez",
      "want (vouloir, vous form)"
     ],
     [
      "entrer",
      "enter (infinitive)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "salon",
      "living room (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui, volontiers.",
    "en": "Yes, gladly.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "volontiers",
      "gladly"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour !",
    "en": "Hello!",
    "say": "bohn-ZHOOR",
    "cat": "Greetings",
    "ex": "Bonjour, Marinette !",
    "exEn": "Hello, Marinette!",
    "exWords": [
     [
      "Bonjour",
      "hello (greeting)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   },
   {
    "fr": "Bienvenue chez moi.",
    "en": "Welcome to my home.",
    "say": "byehn-vuh-NEW shay MWA",
    "cat": "Everyday Expressions",
    "ex": "Bienvenue chez moi.",
    "exEn": "Welcome to my home.",
    "exWords": [
     [
      "Bienvenue",
      "welcome"
     ],
     [
      "chez",
      "at the home of"
     ],
     [
      "moi",
      "me"
     ]
    ]
   },
   {
    "fr": "Je peux entrer ?",
    "en": "May I come in?",
    "say": "zhuh puh ahn-TRAY",
    "cat": "Common Verbs",
    "ex": "Je peux entrer ?",
    "exEn": "May I come in?",
    "exWords": [
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "peux",
      "can (pouvoir, je form)"
     ],
     [
      "entrer",
      "enter (infinitive)"
     ]
    ]
   },
   {
    "fr": "Entrez, s'il vous plaît.",
    "en": "Come in, please.",
    "say": "ahn-TRAY seel voo PLEH",
    "cat": "Everyday Expressions",
    "ex": "Entrez, s'il vous plaît.",
    "exEn": "Come in, please.",
    "exWords": [
     [
      "Entrez",
      "enter (entrer, vous command)"
     ],
     [
      "s'",
      "if (si, shortened before vowel)"
     ],
     [
      "il",
      "it (impersonal subject)"
     ],
     [
      "vous",
      "you (formal or plural)"
     ],
     [
      "plaît",
      "pleases (plaire, il form)"
     ]
    ]
   },
   {
    "fr": "Oui, volontiers.",
    "en": "Yes, gladly.",
    "say": "wee voh-lohn-TYAY",
    "cat": "Everyday Expressions",
    "ex": "Oui, volontiers.",
    "exEn": "Yes, gladly.",
    "exWords": [
     [
      "Oui",
      "yes"
     ],
     [
      "volontiers",
      "gladly"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "A conjugated verb plus an infinitive",
    "body": "After a verb such as pouvoir (can) or vouloir (want), the next verb stays in the infinitive, with no word for “to”: Je peux entrer ? Vous voulez entrer ?",
    "examples": [
     {
      "fr": "Je peux entrer ?",
      "en": "May I come in?"
     },
     {
      "fr": "Vous voulez entrer dans le salon ?",
      "en": "Would you like to come into the living room?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "What does Adrien ask before coming in?",
    "options": [
     "May I come in?",
     "Where is the house?",
     "Would you like a gift?"
    ],
    "answer": "May I come in?",
    "explain": "Adrien asks, “Je peux entrer ?”"
   },
   {
    "type": "mc",
    "q": "What does Marinette invite Adrien to do?",
    "options": [
     "Enter the living room",
     "Go to the store",
     "Take a train"
    ],
    "answer": "Enter the living room",
    "explain": "She asks if he wants to enter the salon."
   },
   {
    "type": "fill",
    "q": "Entrez, s'il vous ___.",
    "hint": "Please",
    "answer": "plaît",
    "explain": "“S'il vous plaît” means “please.”"
   },
   {
    "type": "mc",
    "q": "What does “Bonjour !” mean?",
    "options": [
     "Hello!",
     "Come in, please.",
     "May I come in?"
    ],
    "answer": "Hello!",
    "explain": "Bonjour ! means “Hello!”."
   },
   {
    "type": "mc",
    "q": "What does “Oui, volontiers.” mean?",
    "options": [
     "Please let me know.",
     "Yes, gladly.",
     "When does the train leave?"
    ],
    "answer": "Yes, gladly.",
    "explain": "Oui, volontiers. means “Yes, gladly.”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 8,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-008-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-008-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-008-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "a-friendly-introduction",
  "title": "A Friendly Introduction",
  "fr": "Bonjour",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien et Marinette attendent dans la ville.",
  "objectives": [
   "Greet someone politely.",
   "Say your name and ask if someone lives in the city.",
   "Ask if someone is waiting too."
  ],
  "intro": "Listen as two people politely introduce themselves while waiting. Notice how they ask simple questions and respond.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour, je m'appelle Adrien.",
    "en": "Hello, my name is Adrien.",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, je form) → am called"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, je m'appelle Marinette.",
    "en": "Hello, my name is Marinette.",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, je form) → am called"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Enchanté, Marinette. Vous attendez aussi ?",
    "en": "Nice to meet you, Marinette. Are you waiting too?",
    "words": [
     [
      "Enchanté",
      "delighted (masc.)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Vous",
      "you (formal or plural subject)"
     ],
     [
      "attendez",
      "wait (attendre, vous form)"
     ],
     [
      "aussi",
      "too"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, et vous ?",
    "en": "Yes, and you?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "et",
      "and"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Oui. Vous habitez dans la ville ?",
    "en": "Yes. Do you live in the city?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "Vous",
      "you (formal or plural subject)"
     ],
     [
      "habitez",
      "live (habiter, vous form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "ville",
      "city (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, j'habite ici. Et vous ?",
    "en": "Yes, I live here. And you?",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "j'",
      "I (je, shortened before a vowel)"
     ],
     [
      "habite",
      "live (habiter, je form)"
     ],
     [
      "ici",
      "here"
     ],
     [
      "Et",
      "and"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Moi aussi. Je viens souvent ici.",
    "en": "Me too. I come here often.",
    "words": [
     [
      "Moi",
      "me"
     ],
     [
      "aussi",
      "too"
     ],
     [
      "Je",
      "I (subject pronoun)"
     ],
     [
      "viens",
      "come (venir, je form)"
     ],
     [
      "souvent",
      "often"
     ],
     [
      "ici",
      "here"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Vous êtes très sympathique.",
    "en": "You are very nice.",
    "words": [
     [
      "Vous",
      "you (formal or plural subject)"
     ],
     [
      "êtes",
      "are (être, vous form)"
     ],
     [
      "très",
      "very"
     ],
     [
      "sympathique",
      "nice (adjective)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci, vous aussi.",
    "en": "Thank you, you too.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "vous",
      "you (formal or plural)"
     ],
     [
      "aussi",
      "too"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour.",
    "en": "Hello.",
    "say": "bohn-ZHOOR",
    "cat": "Greetings",
    "ex": "Bonjour, je m'appelle Marinette.",
    "exEn": "Hello, my name is Marinette.",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, je form) → am called"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   },
   {
    "fr": "Je m'appelle Adrien.",
    "en": "My name is Adrien.",
    "say": "zhuh mah-PELL ah-dree-YEN",
    "cat": "Introductions",
    "ex": "Bonjour, je m'appelle Adrien.",
    "exEn": "Hello, my name is Adrien.",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "je",
      "I (subject pronoun)"
     ],
     [
      "m'",
      "myself (reflexive pronoun)"
     ],
     [
      "appelle",
      "call (s'appeler, je form) → am called"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "fr": "Enchanté, Marinette.",
    "en": "Nice to meet you, Marinette.",
    "say": "ahn-shahn-TAY mah-ree-NET",
    "cat": "Introductions",
    "ex": "Enchanté, Marinette.",
    "exEn": "Nice to meet you, Marinette.",
    "exWords": [
     [
      "Enchanté",
      "delighted (masc.)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   },
   {
    "fr": "Vous attendez aussi ?",
    "en": "Are you waiting too?",
    "say": "voo zah-tahn-DAY oh-SEE",
    "cat": "Common Verbs",
    "ex": "Enchanté, Marinette. Vous attendez aussi ?",
    "exEn": "Nice to meet you, Marinette. Are you waiting too?",
    "exWords": [
     [
      "Enchanté",
      "delighted (masc.)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Vous",
      "you (formal or plural subject)"
     ],
     [
      "attendez",
      "wait (attendre, vous form)"
     ],
     [
      "aussi",
      "too"
     ]
    ]
   },
   {
    "fr": "J'habite ici.",
    "en": "I live here.",
    "say": "zhah-beet ee-SEE",
    "cat": "Daily Life",
    "ex": "Oui, j'habite ici.",
    "exEn": "Yes, I live here.",
    "exWords": [
     [
      "Oui",
      "yes"
     ],
     [
      "j'",
      "I (je, shortened before a vowel)"
     ],
     [
      "habite",
      "live (habiter, je form)"
     ],
     [
      "ici",
      "here"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Saying your name with « s'appeler »",
    "body": "S'appeler is a reflexive verb, so it carries a small pronoun that shortens before a vowel: je m'appelle, tu t'appelles, il / elle s'appelle. Hand the question back with Et toi ? or, politely, Et vous ?",
    "examples": [
     {
      "fr": "Je m'appelle Adrien.",
      "en": "My name is Adrien."
     },
     {
      "fr": "Je m'appelle Marinette.",
      "en": "My name is Marinette."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Where does Marinette say she lives?",
    "options": [
     "In the city",
     "Near the center",
     "In the country"
    ],
    "answer": "In the city",
    "explain": "She says, « J'habite ici », after Adrien asks if she lives in the city."
   },
   {
    "type": "mc",
    "q": "What does Adrien say he does often?",
    "options": [
     "He comes here",
     "He works here",
     "He waits here"
    ],
    "answer": "He comes here",
    "explain": "He says, « Je viens souvent ici »—I come here often."
   },
   {
    "type": "fill",
    "q": "Je ___ souvent ici.",
    "hint": "I come here often.",
    "answer": "viens",
    "explain": "« Je viens » means “I come.”"
   },
   {
    "type": "mc",
    "q": "What does “Bonjour.” mean?",
    "options": [
     "When would you like to reserve?",
     "Hello.",
     "Is it far from here?"
    ],
    "answer": "Hello.",
    "explain": "Bonjour. means “Hello.”."
   },
   {
    "type": "mc",
    "q": "What does “J'habite ici.” mean?",
    "options": [
     "You can press here.",
     "When would you like to reserve?",
     "I live here."
    ],
    "answer": "I live here.",
    "explain": "J'habite ici. means “I live here.”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 9,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-009-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-009-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-009-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "saying-goodbye",
  "title": "Saying Goodbye",
  "fr": "Dire au revoir",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien et Marinette se disent au revoir.",
  "objectives": [
   "Say goodbye politely.",
   "Say you enjoyed talking.",
   "Ask if someone is going home."
  ],
  "intro": "Adrien and Marinette have just met. They say goodbye politely outside a café.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Au revoir, Marinette. Enchanté.",
    "en": "Goodbye, Marinette. Nice to meet you.",
    "words": [
     [
      "Au",
      "to the (à + le)"
     ],
     [
      "revoir",
      "see again (revoir, infinitive)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "Enchanté",
      "delighted (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Au revoir, Adrien. Enchantée.",
    "en": "Goodbye, Adrien. Nice to meet you.",
    "words": [
     [
      "Au",
      "to the (à + le)"
     ],
     [
      "revoir",
      "see again (revoir, infinitive)"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ],
     [
      "Enchantée",
      "delighted (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "C'était un plaisir de parler avec vous.",
    "en": "It was a pleasure talking with you.",
    "words": [
     [
      "C'",
      "that (ce, shortened before a vowel)"
     ],
     [
      "était",
      "was (être, 3rd-person singular)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "plaisir",
      "pleasure (masc.)"
     ],
     [
      "de",
      "to"
     ],
     [
      "parler",
      "speak (parler, infinitive)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Merci, c'était un plaisir.",
    "en": "Thank you, it was a pleasure.",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "c'",
      "that (ce, shortened before a vowel)"
     ],
     [
      "était",
      "was (être, 3rd-person singular)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "plaisir",
      "pleasure (masc.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Vous rentrez à la maison maintenant ?",
    "en": "Are you going home now?",
    "words": [
     [
      "Vous",
      "you (formal or plural)"
     ],
     [
      "rentrez",
      "go home (rentrer, vous form)"
     ],
     [
      "à",
      "to"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "maison",
      "house (fem.)"
     ],
     [
      "maintenant",
      "now"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, je rentre à la maison.",
    "en": "Yes, I’m going home.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "je",
      "I"
     ],
     [
      "rentre",
      "go home (rentrer, je form)"
     ],
     [
      "à",
      "to"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "maison",
      "house (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "À bientôt, alors.",
    "en": "See you soon, then.",
    "words": [
     [
      "À",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ],
     [
      "alors",
      "then"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "À demain, peut-être.",
    "en": "See you tomorrow, maybe.",
    "words": [
     [
      "À",
      "until"
     ],
     [
      "demain",
      "tomorrow"
     ],
     [
      "peut-être",
      "perhaps"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Bonne journée, Marinette.",
    "en": "Have a nice day, Marinette.",
    "words": [
     [
      "Bonne",
      "good (fem.)"
     ],
     [
      "journée",
      "day (fem.)"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Au revoir",
    "en": "Goodbye",
    "say": "oh ruh-VWAR",
    "cat": "Greetings",
    "ex": "Au revoir, Adrien.",
    "exEn": "Goodbye, Adrien.",
    "exWords": [
     [
      "Au",
      "to the (à + le)"
     ],
     [
      "revoir",
      "see again (revoir, infinitive)"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "fr": "Enchanté",
    "en": "Nice to meet you (said by a man)",
    "say": "ahn-shahn-TAY",
    "cat": "Introductions",
    "ex": "Enchantée, Adrien.",
    "exEn": "Nice to meet you, Adrien. (said by a woman)",
    "exWords": [
     [
      "Enchantée",
      "delighted (fem.)"
     ],
     [
      "Adrien",
      "Adrien (name)"
     ]
    ]
   },
   {
    "fr": "C'était un plaisir",
    "en": "It was a pleasure",
    "say": "say-TAY uhn pleh-ZEER",
    "cat": "Everyday Expressions",
    "ex": "C'était un plaisir de parler avec vous.",
    "exEn": "It was a pleasure talking with you.",
    "exWords": [
     [
      "C'",
      "that (ce, shortened before a vowel)"
     ],
     [
      "était",
      "was (être, 3rd-person singular)"
     ],
     [
      "un",
      "a (masc.)"
     ],
     [
      "plaisir",
      "pleasure (masc.)"
     ],
     [
      "de",
      "to"
     ],
     [
      "parler",
      "speak (parler, infinitive)"
     ],
     [
      "avec",
      "with"
     ],
     [
      "vous",
      "you (formal or plural)"
     ]
    ]
   },
   {
    "fr": "À bientôt, alors",
    "en": "See you soon, then",
    "say": "ah byan-TOH ah-LOR",
    "cat": "Everyday Expressions",
    "ex": "À bientôt, alors.",
    "exEn": "See you soon, then.",
    "exWords": [
     [
      "À",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ],
     [
      "alors",
      "then"
     ]
    ]
   },
   {
    "fr": "À demain, peut-être",
    "en": "See you tomorrow, maybe",
    "say": "ah duh-MAN puh-TETR",
    "cat": "Time & Days",
    "ex": "À demain, peut-être.",
    "exEn": "See you tomorrow, maybe.",
    "exWords": [
     [
      "À",
      "until"
     ],
     [
      "demain",
      "tomorrow"
     ],
     [
      "peut-être",
      "perhaps"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "À + a time expression",
    "body": "Say when you will meet again with à + a time: À bientôt (see you soon), À demain (see you tomorrow), À tout à l'heure (see you later today), À la semaine prochaine (see you next week).",
    "examples": [
     {
      "fr": "À bientôt, alors.",
      "en": "See you soon, then."
     },
     {
      "fr": "À demain, peut-être.",
      "en": "See you tomorrow, maybe."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Where is Marinette going?",
    "options": [
     "Home",
     "To the store",
     "To work"
    ],
    "answer": "Home",
    "explain": "She says, « Je rentre à la maison. »"
   },
   {
    "type": "mc",
    "q": "What does Adrien say to wish Marinette well?",
    "options": [
     "Bonne journée",
     "À demain",
     "Enchanté"
    ],
    "answer": "Bonne journée",
    "explain": "Bonne journée means “Have a nice day.”"
   },
   {
    "type": "fill",
    "q": "À ___, alors.",
    "hint": "See you soon",
    "answer": "bientôt",
    "explain": "Bientôt means “soon.”"
   },
   {
    "type": "mc",
    "q": "What does “Au revoir” mean?",
    "options": [
     "Goodbye",
     "Hello",
     "See you tomorrow, maybe"
    ],
    "answer": "Goodbye",
    "explain": "Au revoir means “Goodbye”."
   },
   {
    "type": "mc",
    "q": "What does “C'était un plaisir” mean?",
    "options": [
     "See you tomorrow, maybe",
     "I don’t know.",
     "It was a pleasure"
    ],
    "answer": "It was a pleasure",
    "explain": "C'était un plaisir means “It was a pleasure”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 10,
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-010-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/cs-tc-010-v2.thumbnail.png",
   "vtt": "assets/video/cs-tc-010-v2.vtt",
   "uploaded": "2026-12-31",
   "note": "Animated lesson with Marinette and Adrien: the grammar explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "💬"
  },
  "id": "exchanging-numbers",
  "title": "Exchanging Numbers",
  "fr": "Donner les numéros",
  "topics": [
   "Tiny Conversations",
   "Meeting people"
  ],
  "description": "Adrien and Marinette share phone numbers in the classroom.",
  "objectives": [
   "Ask someone to give a phone number.",
   "Share a phone number digit by digit.",
   "Ask what comes next."
  ],
  "intro": "Listen as two classmates share their phone numbers. Notice how they say the digits and ask what comes next.",
  "dialogue": [
   {
    "who": "Adrien",
    "fr": "Bonjour Marinette, tu es dans la classe ?",
    "en": "Hello, Marinette. Are you in the classroom?",
    "words": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "tu",
      "you (informal)"
     ],
     [
      "es",
      "are (être, tu form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "classe",
      "class (fem.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, et nous sommes dans la classe.",
    "en": "Yes, and we're in the classroom.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "et",
      "and"
     ],
     [
      "nous",
      "we"
     ],
     [
      "sommes",
      "are (être, nous form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "classe",
      "class (fem.)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Tu veux me donner le numéro de téléphone ?",
    "en": "Would you like to give me the phone number?",
    "words": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "veux",
      "want (vouloir, tu form)"
     ],
     [
      "me",
      "to me (object pronoun)"
     ],
     [
      "donner",
      "give (donner, infinitive)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "numéro",
      "number (masc.)"
     ],
     [
      "de",
      "of"
     ],
     [
      "téléphone",
      "telephone (masc.)"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Oui, bien sûr. Un, deux, trois, quatre, cinq.",
    "en": "Yes, of course. One, two, three, four, five.",
    "words": [
     [
      "Oui",
      "yes"
     ],
     [
      "bien",
      "very"
     ],
     [
      "sûr",
      "sure"
     ],
     [
      "Un",
      "one"
     ],
     [
      "deux",
      "two"
     ],
     [
      "trois",
      "three"
     ],
     [
      "quatre",
      "four"
     ],
     [
      "cinq",
      "five"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci. Et après ?",
    "en": "Thanks. And then?",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "Et",
      "and"
     ],
     [
      "après",
      "after"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "Six, sept, huit, neuf.",
    "en": "Six, seven, eight, nine.",
    "words": [
     [
      "Six",
      "six"
     ],
     [
      "sept",
      "seven"
     ],
     [
      "huit",
      "eight"
     ],
     [
      "neuf",
      "nine"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Je donne le numéro : neuf, huit, sept, six, cinq, quatre, trois, deux, un.",
    "en": "I'll give the number: nine, eight, seven, six, five, four, three, two, one.",
    "words": [
     [
      "Je",
      "I"
     ],
     [
      "donne",
      "give (donner, je form)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "numéro",
      "number (masc.)"
     ],
     [
      "neuf",
      "nine"
     ],
     [
      "huit",
      "eight"
     ],
     [
      "sept",
      "seven"
     ],
     [
      "six",
      "six"
     ],
     [
      "cinq",
      "five"
     ],
     [
      "quatre",
      "four"
     ],
     [
      "trois",
      "three"
     ],
     [
      "deux",
      "two"
     ],
     [
      "un",
      "one"
     ]
    ]
   },
   {
    "who": "Marinette",
    "fr": "D'accord, je l'écris.",
    "en": "Okay, I'll write it down.",
    "words": [
     [
      "D'",
      "of (in d'accord)"
     ],
     [
      "accord",
      "agreement (masc.)"
     ],
     [
      "je",
      "I"
     ],
     [
      "l'",
      "it (object pronoun, shortened)"
     ],
     [
      "écris",
      "write (écrire, je form)"
     ]
    ]
   },
   {
    "who": "Adrien",
    "fr": "Merci, à bientôt !",
    "en": "Thanks, see you soon!",
    "words": [
     [
      "Merci",
      "thank you"
     ],
     [
      "à",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ]
    ]
   }
  ],
  "vocab": [
   {
    "fr": "Bonjour Marinette.",
    "en": "Hello, Marinette.",
    "say": "bohn-ZHOOR mah-ree-NET",
    "cat": "Greetings",
    "ex": "Bonjour Marinette, tu es dans la classe ?",
    "exEn": "Hello, Marinette. Are you in the classroom?",
    "exWords": [
     [
      "Bonjour",
      "hello"
     ],
     [
      "Marinette",
      "Marinette (name)"
     ],
     [
      "tu",
      "you (informal)"
     ],
     [
      "es",
      "are (être, tu form)"
     ],
     [
      "dans",
      "in"
     ],
     [
      "la",
      "the (fem.)"
     ],
     [
      "classe",
      "class (fem.)"
     ]
    ]
   },
   {
    "fr": "Tu veux me donner le numéro de téléphone ?",
    "en": "Would you like to give me the phone number?",
    "say": "tyuh vuh muh doh-NAY luh noo-may-ROH duh tay-lay-FOHN",
    "cat": "Numbers",
    "ex": "Tu veux me donner le numéro de téléphone ?",
    "exEn": "Would you like to give me the phone number?",
    "exWords": [
     [
      "Tu",
      "you (informal)"
     ],
     [
      "veux",
      "want (vouloir, tu form)"
     ],
     [
      "me",
      "to me (object pronoun)"
     ],
     [
      "donner",
      "give (donner, infinitive)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "numéro",
      "number (masc.)"
     ],
     [
      "de",
      "of"
     ],
     [
      "téléphone",
      "telephone (masc.)"
     ]
    ]
   },
   {
    "fr": "Le numéro",
    "en": "The number",
    "say": "luh noo-may-ROH",
    "cat": "Numbers",
    "ex": "Je donne le numéro : neuf, huit, sept, six, cinq, quatre, trois, deux, un.",
    "exEn": "I'll give the number: nine, eight, seven, six, five, four, three, two, one.",
    "exWords": [
     [
      "Je",
      "I"
     ],
     [
      "donne",
      "give (donner, je form)"
     ],
     [
      "le",
      "the (masc.)"
     ],
     [
      "numéro",
      "number (masc.)"
     ],
     [
      "neuf",
      "nine"
     ],
     [
      "huit",
      "eight"
     ],
     [
      "sept",
      "seven"
     ],
     [
      "six",
      "six"
     ],
     [
      "cinq",
      "five"
     ],
     [
      "quatre",
      "four"
     ],
     [
      "trois",
      "three"
     ],
     [
      "deux",
      "two"
     ],
     [
      "un",
      "one"
     ]
    ]
   },
   {
    "fr": "Et après ?",
    "en": "And then?",
    "say": "ay ah-PRAY",
    "cat": "Everyday Expressions",
    "ex": "Merci. Et après ?",
    "exEn": "Thanks. And then?",
    "exWords": [
     [
      "Merci",
      "thank you"
     ],
     [
      "Et",
      "and"
     ],
     [
      "après",
      "after"
     ]
    ]
   },
   {
    "fr": "À bientôt !",
    "en": "See you soon!",
    "say": "ah byehn-TOH",
    "cat": "Greetings",
    "ex": "Merci, à bientôt !",
    "exEn": "Thanks, see you soon!",
    "exWords": [
     [
      "Merci",
      "thank you"
     ],
     [
      "à",
      "until"
     ],
     [
      "bientôt",
      "soon"
     ]
    ]
   }
  ],
  "grammar": [
   {
    "title": "Tu veux + infinitive",
    "body": "Use tu veux + infinitive to ask a friend if they want to do something: Tu veux parler ? The second verb does not change. French phone numbers are read in pairs: 06 12 30 is zéro six, douze, trente.",
    "examples": [
     {
      "fr": "Tu veux donner le numéro ?",
      "en": "Do you want to give the number?"
     },
     {
      "fr": "Tu veux parler ?",
      "en": "Do you want to talk?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Where are Adrien and Marinette talking?",
    "options": [
     "In the classroom",
     "At the store",
     "At home"
    ],
    "answer": "In the classroom",
    "explain": "Marinette says they are in the classroom."
   },
   {
    "type": "mc",
    "q": "What does Adrien ask Marinette to give?",
    "options": [
     "The phone number",
     "The books",
     "The food"
    ],
    "answer": "The phone number",
    "explain": "He asks her to give him the phone number."
   },
   {
    "type": "fill",
    "q": "Tu veux ___ le numéro de téléphone ?",
    "hint": "Give",
    "answer": "donner",
    "explain": "Donner means “to give.”"
   },
   {
    "type": "mc",
    "q": "What does “Tu veux me donner le numéro de téléphone ?” mean?",
    "options": [
     "The number",
     "Where are you from?",
     "Would you like to give me the phone number?"
    ],
    "answer": "Would you like to give me the phone number?",
    "explain": "Tu veux me donner le numéro de téléphone ? means “Would you like to give me the phone number?”."
   },
   {
    "type": "mc",
    "q": "What does “Et après ?” mean?",
    "options": [
     "And then?",
     "Do you live here?",
     "Where are you from?"
    ],
    "answer": "And then?",
    "explain": "Et après ? means “And then?”."
   }
  ]
 },
 {
  "course": "tiny-conversations",
  "number": 11,
  "id": "asking-for-directions",
  "title": "Asking for Directions",
  "fr": "Demander son chemin",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "Un visiteur demande poliment son chemin vers la gare.",
  "objectives": [
   "Demander où se trouve un lieu.",
   "Comprendre des directions simples.",
   "Utiliser des formules de politesse."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 12,
  "id": "finding-the-pharmacy",
  "title": "Finding the Pharmacy",
  "fr": "À la pharmacie",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "A visitor politely asks a shopkeeper where the pharmacy is and how to get there.",
  "objectives": [
   "Ask where a place is.",
   "Ask if a place is nearby.",
   "Understand basic directions."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 13,
  "id": "at-the-bus-stop",
  "title": "At the Bus Stop",
  "fr": "À la gare",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "Adrien demande à Marinette où est la gare.",
  "objectives": [
   "Ask where the station is.",
   "Ask whether a bus comes here.",
   "Use a polite greeting and thank-you."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 14,
  "id": "looking-for-the-park",
  "title": "Looking for the Park",
  "fr": "Où est le parc ?",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "A tourist politely asks a local for directions to a nearby park.",
  "objectives": [
   "Ask where a place is.",
   "Ask if a place is far away.",
   "Understand simple directions."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 15,
  "id": "at-the-post-office",
  "title": "At the Post Office",
  "fr": "À la poste : envoyer un colis",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "Un client demande comment envoyer un colis à la poste.",
  "objectives": [
   "Ask how to send a package.",
   "Ask the price politely.",
   "Ask to pay by card."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 16,
  "id": "joining-the-library",
  "title": "Joining the Library",
  "fr": "Une carte",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "Adrien asks Marinette how to get a card.",
  "objectives": [
   "Ask how to get a card.",
   "Ask if something is free.",
   "Understand a simple instruction."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 17,
  "id": "finding-an-atm",
  "title": "Finding an ATM",
  "fr": "Trouver un distributeur",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "A traveler politely asks for an ATM and follows simple directions to a nearby bank.",
  "objectives": [
   "Ask where to find an ATM.",
   "Ask if a place is far away.",
   "Understand simple directions."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 18,
  "id": "where-is-the-toilet",
  "title": "Where Is the Toilet?",
  "fr": "Où est la salle de bains ?",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "A visitor politely asks a café worker where the bathroom is.",
  "objectives": [
   "Ask where the bathroom is.",
   "Understand simple directions.",
   "Thank someone politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 19,
  "id": "reading-the-town-map",
  "title": "Reading the Town Map",
  "fr": "Lire le plan de la ville",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "Two tourists use a town map to find the museum and ask for directions.",
  "objectives": [
   "Ask where a place is.",
   "Understand simple directions.",
   "Ask politely for information."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 20,
  "id": "a-lost-visitor",
  "title": "A Lost Visitor",
  "fr": "Un homme à la gare",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Around town"
  ],
  "description": "Un homme aide une femme qui cherche la gare.",
  "objectives": [
   "Ask where the station is.",
   "Understand simple directions.",
   "Thank someone politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 21,
  "id": "ordering-a-coffee",
  "title": "Ordering a Coffee",
  "fr": "Au café",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "Dans un café, Adrien commande un café à Marinette.",
  "objectives": [
   "Order a coffee politely.",
   "Ask about milk and sugar.",
   "Understand a simple price."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 22,
  "id": "buying-bread",
  "title": "Buying Bread",
  "fr": "Acheter le pain",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "Un client demande un pain à Marinette.",
  "objectives": [
   "Demander un pain avec « s'il vous plaît ».",
   "Demander le prix.",
   "Remercier et dire au revoir."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 23,
  "id": "choosing-lunch",
  "title": "Choosing Lunch",
  "fr": "Choisir le déjeuner",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "Two friends politely choose lunch at a small restaurant.",
  "objectives": [
   "Ask a friend what they want.",
   "Name a meal and a drink.",
   "Accept or decline dessert politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 24,
  "id": "booking-a-table",
  "title": "Booking a Table",
  "fr": "Réserver une table au téléphone",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "Adrien calls a restaurant to reserve a table for two by the window.",
  "objectives": [
   "Ask to book a table politely.",
   "Say when you want to come.",
   "Ask for a table by the window."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 25,
  "id": "asking-about-the-menu",
  "title": "Asking About the Menu",
  "fr": "Au restaurant : le menu",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "A diner politely asks a server about dishes and dessert.",
  "objectives": [
   "Ask for the menu politely.",
   "Ask whether a dish is spicy.",
   "Order dessert politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 26,
  "id": "paying-the-bill",
  "title": "Paying the Bill",
  "fr": "Payer l’addition",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "Deux personnes demandent l’addition dans un restaurant et parlent du paiement.",
  "objectives": [
   "Demander l’addition, s’il vous plaît.",
   "Parler d’un paiement avec la carte ou avec des espèces.",
   "Demander si le pourboire est compris."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 27,
  "id": "no-cheese-please",
  "title": "No Cheese, Please",
  "fr": "Sans fromage, s’il vous plaît",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "A customer politely asks a diner cook for a meal without cheese.",
  "objectives": [
   "Ask for a meal without cheese.",
   "Say that you do not eat a food.",
   "Choose a dish and a drink politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 28,
  "id": "taking-lunch-away",
  "title": "Taking Lunch Away",
  "fr": "Un déjeuner à emporter",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "A customer orders a simple lunch to go at a sandwich shop.",
  "objectives": [
   "Order lunch to go politely.",
   "Choose food and a drink.",
   "Ask and understand the price."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 29,
  "id": "breakfast-at-the-cafe",
  "title": "Breakfast at the Café",
  "fr": "Au café, le matin",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "Two friends choose breakfast and order politely at a café.",
  "objectives": [
   "Ask what someone wants.",
   "Choose a drink and food.",
   "Order politely at a café."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 30,
  "id": "would-you-like-tea",
  "title": "Would You Like Tea?",
  "fr": "Du thé dans la cuisine",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Food and drink"
  ],
  "description": "Adrien politely offers Marinette tea and asks whether she wants milk or sugar.",
  "objectives": [
   "Understand a polite offer of tea.",
   "Ask for milk politely.",
   "Recognize a question about sugar."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 31,
  "id": "finding-the-right-size",
  "title": "Finding the Right Size",
  "fr": "Une chemise plus grande",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "A shopper politely asks a sales assistant for a larger shirt.",
  "objectives": [
   "Ask for a larger shirt politely.",
   "Understand a simple offer.",
   "Ask the price and say what you want to buy."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 32,
  "id": "trying-on-shoes",
  "title": "Trying on Shoes",
  "fr": "Essayer des chaussures",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "A customer tries on shoes and asks for a larger pair.",
  "objectives": [
   "Ask politely to try on shoes.",
   "Say that shoes are too small.",
   "Ask for a larger pair."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 33,
  "id": "paying-at-the-checkout",
  "title": "Paying at the Checkout",
  "fr": "Au supermarché",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "A shopper pays by card at a supermarket checkout.",
  "objectives": [
   "Say you would like to pay.",
   "Ask to pay by card.",
   "Ask if you can pay here."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 34,
  "id": "returning-a-shirt",
  "title": "Returning a Shirt",
  "fr": "Rendre un T-shirt",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "Adrien asks Marinette, a shop assistant, to return a T-shirt and get a refund.",
  "objectives": [
   "Ask to return a T-shirt.",
   "Explain that a shirt is too small.",
   "Understand a question about payment by card."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 35,
  "id": "choosing-a-gift",
  "title": "Choosing a Gift",
  "fr": "Choisir un cadeau",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "A shopper asks a shop assistant for a birthday gift idea for a friend.",
  "objectives": [
   "Ask for a gift idea.",
   "Say who the gift is for.",
   "Choose a gift and ask its price."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 36,
  "id": "buying-a-notebook",
  "title": "Buying a Notebook",
  "fr": "Acheter un cahier",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "Un client demande un cahier dans un magasin.",
  "objectives": [
   "Demander un cahier avec « s'il vous plaît »",
   "Choisir une couleur",
   "Demander le prix et payer par carte"
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 37,
  "id": "looking-at-jackets",
  "title": "Looking at Jackets",
  "fr": "Au magasin : les vestes",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "Adrien et Marinette parlent d'une veste.",
  "objectives": [
   "Demander le prix d’une veste.",
   "Voir si une veste coûte plus ou moins cher.",
   "Demander à essayer une veste."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 38,
  "id": "paying-by-card",
  "title": "Paying by Card",
  "fr": "Payer avec la carte",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "Adrien asks Marinette if he can pay by card at the checkout.",
  "objectives": [
   "Ask whether card payment is accepted.",
   "Ask how much an item costs.",
   "Understand a simple payment instruction."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 39,
  "id": "a-broken-toy",
  "title": "A Broken Toy",
  "fr": "Un article cassé",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "A customer explains that an item is broken and asks for help at a shop.",
  "objectives": [
   "Explain that an item is broken.",
   "Ask what the problem is.",
   "Politely ask for help in a shop."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 40,
  "id": "asking-about-opening-hours",
  "title": "Asking About Opening Hours",
  "fr": "Les heures du magasin",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Shopping"
  ],
  "description": "A shopper politely asks an employee when the store opens and closes.",
  "objectives": [
   "Ask when a store opens.",
   "Ask when a store closes.",
   "Understand opening and closing times."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 41,
  "id": "buying-a-train-ticket",
  "title": "Buying a Train Ticket",
  "fr": "Acheter un billet de train",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "A traveler buys a train ticket from an agent at the station.",
  "objectives": [
   "Ask for a train ticket politely.",
   "Ask when the train leaves.",
   "Ask the price and how to pay."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 42,
  "id": "checking-in-at-the-airport",
  "title": "Checking In at the Airport",
  "fr": "Prendre l’avion",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "Adrien checks in with Marinette and asks where to find the gate.",
  "objectives": [
   "Ask for help politely.",
   "Talk about a ticket, passport, and suitcase.",
   "Understand simple directions."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 43,
  "id": "at-the-hotel-desk",
  "title": "At the Hotel Desk",
  "fr": "À la maison",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "Adrien arrive à la maison et parle avec Marinette.",
  "objectives": [
   "Dire bonjour à une personne.",
   "Dire le nom et parler d’une réservation.",
   "Demander où est la chambre."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 44,
  "id": "taking-a-taxi",
  "title": "Taking a Taxi",
  "fr": "À la gare",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "Learn how to tell a taxi driver where to go and follow simple directions.",
  "objectives": [
   "Name a destination politely.",
   "Ask if a place is far away.",
   "Understand simple taxi directions."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 45,
  "id": "getting-a-bus-ticket",
  "title": "Getting a Bus Ticket",
  "fr": "Acheter un billet de bus",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "Adrien achète un billet de bus.",
  "objectives": [
   "Demander un billet pour la ville.",
   "Demander le prix d’un billet.",
   "Demander à payer par carte."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 46,
  "id": "a-delayed-train",
  "title": "A Delayed Train",
  "fr": "Le train n'arrive pas",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "Two passengers politely talk while waiting for a train that is not arriving.",
  "objectives": [
   "Ask why something is happening.",
   "Say that you do not know.",
   "Talk politely while waiting."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 47,
  "id": "renting-a-car",
  "title": "Renting a Car",
  "fr": "Louer une voiture",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "A traveler asks a rental agent about a car.",
  "objectives": [
   "Ask to rent a car politely.",
   "Ask where the car is.",
   "Ask how much the car costs."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 48,
  "id": "lost-luggage",
  "title": "Lost Luggage",
  "fr": "Un livre perdu",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "A traveler reports a missing book and answers an airport worker’s questions.",
  "objectives": [
   "Report a lost book.",
   "Describe an item with a color and size.",
   "Ask for help politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 49,
  "id": "changing-a-reservation",
  "title": "Changing a Reservation",
  "fr": "Changer une réservation",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "Adrien demande à Marinette de changer la réservation pour demain.",
  "objectives": [
   "Demander de changer la réservation, s'il vous plaît.",
   "Parler d’une date et d’un jour.",
   "Comprendre si une chambre est disponible."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 50,
  "id": "on-the-ferry",
  "title": "On the Ferry",
  "fr": "Sur le bateau",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Travel and transport"
  ],
  "description": "Une personne demande où va le bateau.",
  "objectives": [
   "Demander où va un bateau.",
   "Demander combien de temps il faut.",
   "Comprendre l'heure."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 51,
  "id": "welcome-to-my-home",
  "title": "Welcome to My Home",
  "fr": "Bienvenue chez moi",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "Adrien welcomes Marinette into his living room and offers her a drink.",
  "objectives": [
   "Welcome someone into your home.",
   "Accept an offer politely.",
   "Ask what someone would like."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 52,
  "id": "meeting-the-family",
  "title": "Meeting the Family",
  "fr": "La famille",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "A visitor arrives at Marinette’s home and meets her family.",
  "objectives": [
   "Greet someone politely.",
   "Introduce family members.",
   "Accept a drink politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 53,
  "id": "setting-the-table",
  "title": "Setting the Table",
  "fr": "Mettre la table",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "Adrien and Marinette politely prepare the table for dinner.",
  "objectives": [
   "Ask someone to help set the table.",
   "Name plates, forks, and food.",
   "Understand a simple location question."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 54,
  "id": "who-does-the-dishes",
  "title": "Who Does the Dishes?",
  "fr": "Qui nettoie les assiettes ?",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "Two roommates politely divide the kitchen chores after dinner.",
  "objectives": [
   "Ask who will clean the plates.",
   "Offer to do a chore politely.",
   "Agree on a shared household plan."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 55,
  "id": "the-leaky-tap",
  "title": "The Leaky Tap",
  "fr": "Un problème de robinet",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "A tenant politely tells the landlord about a leaking tap at home.",
  "objectives": [
   "Report a problem with a tap.",
   "Ask someone politely to come.",
   "Understand a simple repair plan."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 56,
  "id": "could-you-turn-it-down",
  "title": "Could You Turn It Down?",
  "fr": "La musique trop forte",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "A neighbor politely asks for the music to be turned down.",
  "objectives": [
   "Greet a neighbor politely.",
   "Ask someone to lower the music.",
   "Respond politely to a request."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 57,
  "id": "i-can-t-find-my-keys",
  "title": "I Can’t Find My Keys",
  "fr": "Où est la clé ?",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "Adrien can’t find his key, so Marinette helps him look around the house.",
  "objectives": [
   "Say that you can’t find something.",
   "Ask where someone has looked.",
   "Suggest a place to look."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 58,
  "id": "where-is-the-remote",
  "title": "Where Is the Remote?",
  "fr": "Où est la chose ?",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "Adrien et Marinette cherchent la chose dans le salon.",
  "objectives": [
   "Ask where an object is.",
   "Understand simple location clues.",
   "Make a polite suggestion."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 59,
  "id": "a-family-visit",
  "title": "A Family Visit",
  "fr": "La famille",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "Adrien and Marinette chat politely during a family visit at home.",
  "objectives": [
   "Greet a relative at home.",
   "Ask what someone would like to drink.",
   "Offer help with a meal."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 60,
  "id": "getting-ready-for-bed",
  "title": "Getting Ready for Bed",
  "fr": "Au lit !",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Home and family"
  ],
  "description": "Adrien helps Marinette get ready for bed in her bedroom.",
  "objectives": [
   "Talk about brushing your teeth.",
   "Ask about going to bed.",
   "Say good night politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 61,
  "id": "meeting-a-coworker",
  "title": "Meeting a Coworker",
  "fr": "Rencontrer un collègue",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Adrien et Marinette parlent au bureau.",
  "objectives": [
   "Se présenter",
   "Demander si quelqu’un travaille ici",
   "Proposer un café"
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 62,
  "id": "planning-a-meeting",
  "title": "Planning a Meeting",
  "fr": "Préparer une réunion",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Adrien and Marinette arrange a meeting at work.",
  "objectives": [
   "Ask if someone is free.",
   "Suggest a meeting time.",
   "Confirm where to meet."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 63,
  "id": "help-with-a-task",
  "title": "Help with a Task",
  "fr": "Aider au bureau",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "A new employee politely asks a coworker for help with a task.",
  "objectives": [
   "Ask a coworker for help politely.",
   "Explain a simple problem.",
   "Follow instructions about a document."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 64,
  "id": "borrowing-a-pen",
  "title": "Borrowing a Pen",
  "fr": "Emprunter un stylo",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Adrien demande un stylo à Marinette au bureau.",
  "objectives": [
   "Demander un stylo.",
   "Accepter de prêter un stylo.",
   "Dire quand on rend un stylo."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 65,
  "id": "asking-the-teacher",
  "title": "Asking the Teacher",
  "fr": "Une question après le cours",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Adrien pose une question à Marinette après le cours.",
  "objectives": [
   "Ask how to say a word in French.",
   "Ask how to spell a word.",
   "Say that you do not understand."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 66,
  "id": "working-on-a-project",
  "title": "Working on a Project",
  "fr": "Un plan en classe",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Two students politely plan a project together in their classroom.",
  "objectives": [
   "Greet a classmate politely.",
   "Suggest when and where to work.",
   "Ask someone to do a simple task."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 67,
  "id": "running-late",
  "title": "Running Late",
  "fr": "Au travail",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Adrien arrives late at work and politely explains the delay to his manager, Marinette.",
  "objectives": [
   "Apologize for arriving late.",
   "Explain a travel delay.",
   "Ask someone to let you know next time."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 68,
  "id": "lunch-break-plans",
  "title": "Lunch Break Plans",
  "fr": "La pause déjeuner",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Deux personnes choisissent où manger pendant la pause au travail.",
  "objectives": [
   "Ask where someone wants to go.",
   "Suggest a restaurant near the office.",
   "Say what you want to eat."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 69,
  "id": "finding-the-classroom",
  "title": "Finding the Classroom",
  "fr": "Trouver la classe",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Adrien demande à Marinette où est la classe.",
  "objectives": [
   "Ask where a classroom is.",
   "Understand simple directions.",
   "Ask politely if you can enter."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 70,
  "id": "a-simple-job-interview",
  "title": "A Simple Job Interview",
  "fr": "Un entretien d’embauche",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Work and school"
  ],
  "description": "Adrien answers simple questions during a job interview in an office.",
  "objectives": [
   "Greet someone politely.",
   "Talk about a job and work.",
   "Say when you can start."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 71,
  "id": "making-a-doctor-s-appointment",
  "title": "Making a Doctor’s Appointment",
  "fr": "Un rendez-vous chez le médecin",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "Adrien speaks politely with the receptionist to make a doctor’s appointment.",
  "objectives": [
   "Ask for a doctor’s appointment.",
   "Choose a day and time.",
   "Describe a simple symptom."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 72,
  "id": "describing-a-headache",
  "title": "Describing a Headache",
  "fr": "Un mal de tête",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "A patient tells a doctor where their head hurts and gets simple advice.",
  "objectives": [
   "Say that your head hurts.",
   "Explain where the pain is.",
   "Understand a simple health recommendation."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 73,
  "id": "picking-up-medicine",
  "title": "Picking Up Medicine",
  "fr": "À la pharmacie",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "A customer asks a pharmacist about cough medicine and how to take it.",
  "objectives": [
   "Ask for medicine for a cough.",
   "Say whether you have a fever.",
   "Ask how to take medicine."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 74,
  "id": "calling-for-help",
  "title": "Calling for Help",
  "fr": "Appeler les secours",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "Adrien appelle les secours à la maison pour demander une ambulance pour un enfant malade.",
  "objectives": [
   "Ask for an ambulance politely.",
   "Say where you are.",
   "Understand a simple instruction from an operator."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 75,
  "id": "a-visit-to-the-dentist",
  "title": "A Visit to the Dentist",
  "fr": "La santé",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "A patient answers a doctor's questions during a clinic visit.",
  "objectives": [
   "Say that a body part hurts.",
   "Explain when the pain started.",
   "Say which side hurts."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 76,
  "id": "a-fall-in-the-park",
  "title": "A Fall in the Park",
  "fr": "Un accident dans le parc",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "A passerby helps Marinette after she falls on a path in the park.",
  "objectives": [
   "Ask if someone is injured.",
   "Say where you feel pain.",
   "Ask someone to call for help."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 77,
  "id": "explaining-an-allergy",
  "title": "Explaining an Allergy",
  "fr": "Un problème avec le lait",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "Adrien explique le problème avec le lait à Marinette, qui est médecin.",
  "objectives": [
   "Expliquer un problème avec le lait.",
   "Dire ce qu’on ne peut pas boire.",
   "Comprendre des questions simples sur la santé."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 78,
  "id": "filling-in-a-form",
  "title": "Filling in a Form",
  "fr": "À la mairie : remplir un document",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "Une personne demande à une personne de l’aider à remplir un document à la mairie.",
  "objectives": [
   "Ask for help with a document.",
   "Ask where to write information.",
   "Understand simple instructions to write and sign."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 79,
  "id": "helping-a-lost-child",
  "title": "Helping a Lost Child",
  "fr": "Aider un enfant",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "A shopper helps a lost child look for her mother in a store.",
  "objectives": [
   "Ask if someone is looking for a parent.",
   "Describe a family member’s appearance.",
   "Offer help and thank someone politely."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 80,
  "id": "asking-for-a-bandage",
  "title": "Asking for a Bandage",
  "fr": "Un morceau de papier",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Health and help"
  ],
  "description": "Adrien demande un morceau de papier à Marinette.",
  "objectives": [
   "Ask for a piece of paper politely.",
   "Say that your finger is bleeding.",
   "Offer and accept help."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 81,
  "id": "choosing-a-movie",
  "title": "Choosing a Movie",
  "fr": "Choisir un film",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Two friends outside a cinema choose which film to see.",
  "objectives": [
   "Ask a friend what film they prefer.",
   "Say which film you like better.",
   "Suggest getting two tickets."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 82,
  "id": "playing-tennis",
  "title": "Playing Tennis",
  "fr": "Un match de football",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Adrien et Marinette organisent un match de football dans le parc.",
  "objectives": [
   "Invite a friend to play football.",
   "Ask when to meet.",
   "Understand a simple plan for a match."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 83,
  "id": "visiting-a-museum",
  "title": "Visiting a Museum",
  "fr": "Au musée : que voir ?",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Adrien and Marinette choose which museum exhibit to see first.",
  "objectives": [
   "Ask what someone wants to see.",
   "Say which exhibit you prefer.",
   "Suggest doing something together."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 84,
  "id": "planning-a-picnic",
  "title": "Planning a Picnic",
  "fr": "Un repas dans le parc",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Two friends decide what to bring and when to meet for a meal in the park.",
  "objectives": [
   "Suggest bringing food and drink.",
   "Ask when to meet.",
   "Agree on a meeting place."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 85,
  "id": "a-birthday-invitation",
  "title": "A Birthday Invitation",
  "fr": "Une invitation d'anniversaire",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Adrien invites Marinette to a birthday party at his home.",
  "objectives": [
   "Understand a simple invitation.",
   "Ask when a party starts.",
   "Accept an invitation and offer to bring something."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 86,
  "id": "buying-concert-tickets",
  "title": "Buying Concert Tickets",
  "fr": "Acheter des billets de concert",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Deux amis achètent des billets pour le concert.",
  "objectives": [
   "Ask where the ticket office is.",
   "Ask how much a ticket costs.",
   "Say how many tickets you want and ask about payment."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 87,
  "id": "weekend-plans",
  "title": "Weekend Plans",
  "fr": "Le week-end",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Two friends talk politely about their weekend plans.",
  "objectives": [
   "Ask about someone’s weekend plans.",
   "Talk about where you are going.",
   "Describe a weekend activity."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 88,
  "id": "talking-about-hobbies",
  "title": "Talking About Hobbies",
  "fr": "Le sport et la musique",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Adrien and Marinette meet and talk about the activities they enjoy.",
  "objectives": [
   "Ask someone what they enjoy.",
   "Talk about activities you like.",
   "Make a simple plan to play together."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 89,
  "id": "rainy-day-plans",
  "title": "Rainy Day Plans",
  "fr": "Un jour de pluie",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Two roommates make a cozy plan for a rainy afternoon at home.",
  "objectives": [
   "Say that it is raining.",
   "Suggest staying at home.",
   "Talk about simple plans together."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 90,
  "id": "game-night",
  "title": "Game Night",
  "fr": "Un jeu",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Free time and plans"
  ],
  "description": "Two friends choose a game and get ready to play at home.",
  "objectives": [
   "Ask someone if they want to play.",
   "Choose between a game and another option.",
   "Ask how to play."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 91,
  "id": "talking-about-the-weather",
  "title": "Talking About the Weather",
  "fr": "Parler du temps près du bus",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Two neighbors make small talk about the weather while waiting for the bus.",
  "objectives": [
   "Ask and answer about the weather.",
   "Understand a comment about wind and rain.",
   "Make simple conversation while waiting for the bus."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 92,
  "id": "favorite-foods",
  "title": "Favorite Foods",
  "fr": "Les pâtes",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Adrien and Marinette chat politely about favorite foods during a break at work.",
  "objectives": [
   "Ask what someone likes to eat.",
   "Say which foods you like or prefer.",
   "Talk about lunch at work."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 93,
  "id": "life-in-my-hometown",
  "title": "Life in My Hometown",
  "fr": "La ville et le village",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Two travelers politely compare their hometowns while chatting in a hotel lounge.",
  "objectives": [
   "Ask where someone comes from.",
   "Say where you come from.",
   "Describe your hometown simply."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 94,
  "id": "a-film-you-loved",
  "title": "A Film You Loved",
  "fr": "Un film que tu as aimé",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Deux amis discutent d’un film qu’ils ont aimé.",
  "objectives": [
   "Ask if someone saw a film.",
   "Share a simple opinion about a film.",
   "Suggest watching a film together."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 95,
  "id": "music-we-like",
  "title": "Music We Like",
  "fr": "La musique que nous aimons",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Adrien et Marinette parlent de musique après le cours et veulent aller au concert.",
  "objectives": [
   "Ask if someone likes music.",
   "Talk about listening, singing, and dancing.",
   "Suggest going to a concert."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 96,
  "id": "a-good-book",
  "title": "A Good Book",
  "fr": "Un bon livre dans le train",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Two passengers politely chat about a good book while traveling by train.",
  "objectives": [
   "Ask whether a book is about a family.",
   "Say you enjoy reading on the train.",
   "Offer to lend someone a book."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 97,
  "id": "best-holiday-memories",
  "title": "Best Holiday Memories",
  "fr": "Les vacances",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Two colleagues share favorite holiday memories over lunch.",
  "objectives": [
   "Ask someone about their holiday.",
   "Say where you went on holiday.",
   "Share a holiday memory."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 98,
  "id": "phones-and-technology",
  "title": "Phones and Technology",
  "fr": "Les portables au parc",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Two friends compare their phones while chatting in a park.",
  "objectives": [
   "Describe a phone with simple adjectives.",
   "Compare the size of two screens.",
   "Ask politely to see a phone screen."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 99,
  "id": "learning-something-new",
  "title": "Learning Something New",
  "fr": "Apprendre ensemble",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Adrien and Marinette talk about what they want to learn in class.",
  "objectives": [
   "Say what you want to learn.",
   "Ask someone what they want to learn.",
   "Talk about learning together."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-conversations",
  "number": 100,
  "id": "what-makes-a-good-day",
  "title": "What Makes a Good Day?",
  "fr": "Qu'est-ce qui rend une journée heureuse ?",
  "type": "Short dialogue",
  "level": "Beginner",
  "minutes": 8,
  "topics": [
   "Tiny Conversations",
   "Opinions and small talk"
  ],
  "description": "Two neighbors share what makes them happy while walking in the park.",
  "objectives": [
   "Say hello to a neighbor.",
   "Talk about what makes you happy.",
   "Ask someone what makes them happy."
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 1,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 7,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ua-01-my-name-is-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ua-01-my-name-is-v2.thumbnail.png",
   "vtt": "assets/video/ua-01-my-name-is-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "👋"
  },
  "topics": [
   "A1 Unit by Unit",
   "Unit 1: Je suis…",
   "Introductions"
  ],
  "id": "my-name-is",
  "title": "Hello, My Name Is…",
  "fr": "Je m'appelle…",
  "description": "Say your name, ask someone's name and choose between tu and vous.",
  "objectives": [
   "Say Je m'appelle… and Moi, c'est…",
   "Ask Comment tu t'appelles ? and Comment vous appelez-vous ?",
   "Know when to use tu and when to use vous",
   "Say Enchanté or Enchantée"
  ],
  "intro": "It is the first day of French class. Adrien and Marinette meet, then play a formal meeting just for practice.",
  "dialogue": [
   {
    "scene": "First day of class"
   },
   {
    "who": "Marinette",
    "fr": "Bonjour ! Comment tu t'appelles ?",
    "en": "Hello! What's your name?"
   },
   {
    "who": "Adrien",
    "fr": "Je m'appelle Adrien. Et toi ?",
    "en": "My name is Adrien. And you?"
   },
   {
    "who": "Marinette",
    "fr": "Moi, c'est Marinette. Enchantée !",
    "en": "I'm Marinette. Nice to meet you!"
   },
   {
    "who": "Adrien",
    "fr": "Enchanté, Marinette !",
    "en": "Nice to meet you, Marinette!"
   },
   {
    "scene": "Now let's play a formal meeting"
   },
   {
    "who": "Marinette",
    "fr": "Bonjour, monsieur. Comment vous appelez-vous ?",
    "en": "Hello, sir. What is your name?"
   },
   {
    "who": "Adrien",
    "fr": "Je m'appelle Adrien Martin. Et vous, madame ?",
    "en": "My name is Adrien Martin. And you, madam?"
   },
   {
    "who": "Marinette",
    "fr": "Je m'appelle Marinette Dupont. Enchantée.",
    "en": "My name is Marinette Dupont. Pleased to meet you."
   },
   {
    "who": "Adrien",
    "fr": "Enchanté, madame.",
    "en": "Pleased to meet you, madam."
   }
  ],
  "vocab": [
   {
    "fr": "je m'appelle",
    "en": "my name is",
    "say": "zhuh mah-PEHL",
    "cat": "Introductions",
    "ex": "Je m'appelle Adrien.",
    "exEn": "My name is Adrien."
   },
   {
    "fr": "comment tu t'appelles ?",
    "en": "what's your name? (friendly)",
    "say": "koh-mahn too mah-PEHL",
    "cat": "Introductions",
    "ex": "Salut ! Comment tu t'appelles ?",
    "exEn": "Hi! What's your name?"
   },
   {
    "fr": "comment vous appelez-vous ?",
    "en": "what is your name? (formal)",
    "say": "koh-mahn voo zah-play-VOO",
    "cat": "Introductions",
    "ex": "Bonjour, comment vous appelez-vous ?",
    "exEn": "Hello, what is your name?"
   },
   {
    "fr": "moi, c'est…",
    "en": "I'm… (informal)",
    "say": "mwah SEH",
    "cat": "Introductions",
    "ex": "Moi, c'est Marinette.",
    "exEn": "I'm Marinette."
   },
   {
    "fr": "enchanté",
    "en": "nice to meet you (said by a man)",
    "say": "ahn-shahn-TAY",
    "cat": "Introductions",
    "ex": "Enchanté, madame.",
    "exEn": "Pleased to meet you, madam."
   },
   {
    "fr": "enchantée",
    "en": "nice to meet you (said by a woman)",
    "say": "ahn-shahn-TAY",
    "cat": "Introductions",
    "ex": "Enchantée, Adrien !",
    "exEn": "Nice to meet you, Adrien!"
   },
   {
    "fr": "et toi ?",
    "en": "and you? (friendly)",
    "say": "ay TWAH",
    "cat": "Introductions",
    "ex": "Je m'appelle Léa. Et toi ?",
    "exEn": "My name is Léa. And you?"
   },
   {
    "fr": "et vous ?",
    "en": "and you? (formal)",
    "say": "ay VOO",
    "cat": "Introductions",
    "ex": "Je vais bien. Et vous ?",
    "exEn": "I'm well. And you?"
   },
   {
    "fr": "le prénom",
    "en": "first name",
    "say": "luh pray-NOHM",
    "cat": "Introductions",
    "ex": "Mon prénom, c'est Adrien.",
    "exEn": "My first name is Adrien."
   },
   {
    "fr": "le nom de famille",
    "en": "last name",
    "say": "luh NOHM duh fah-MEE",
    "cat": "Introductions",
    "ex": "Mon nom de famille, c'est Martin.",
    "exEn": "My last name is Martin."
   }
  ],
  "grammar": [
   {
    "title": "Tu or vous?",
    "body": "Use tu with friends, family, children and people your age. Use vous with someone you do not know, someone older, or in a formal place like an office or a shop. Vous is also the plural: it means “you all”. When in doubt, start with vous.",
    "examples": [
     {
      "fr": "Comment tu t'appelles ?",
      "en": "What's your name? (to a friend)"
     },
     {
      "fr": "Comment vous appelez-vous ?",
      "en": "What is your name? (to a stranger)"
     }
    ]
   },
   {
    "title": "The verb s'appeler",
    "body": "To say your name, use a reflexive verb: je m'appelle, tu t'appelles, il / elle s'appelle. Notice the double l. You can also say simply Moi, c'est… in a relaxed conversation.",
    "examples": [
     {
      "fr": "Je m'appelle Marinette.",
      "en": "My name is Marinette."
     },
     {
      "fr": "Il s'appelle Adrien.",
      "en": "His name is Adrien."
     }
    ]
   },
   {
    "title": "Enchanté or enchantée?",
    "body": "Enchanté has an extra e when a woman says it, but the two forms sound exactly the same. A man writes enchanté, a woman writes enchantée.",
    "examples": [
     {
      "fr": "Enchanté, Marinette !",
      "en": "Nice to meet you, Marinette! (a man speaking)"
     },
     {
      "fr": "Enchantée, Adrien !",
      "en": "Nice to meet you, Adrien! (a woman speaking)"
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which sentence means “My name is Adrien”?",
    "options": [
     "Je m'appelle Adrien.",
     "Tu t'appelles Adrien.",
     "Il s'appelle Adrien.",
     "Vous appelez Adrien."
    ],
    "answer": "Je m'appelle Adrien.",
    "explain": "Je m'appelle = my name is."
   },
   {
    "type": "mc",
    "q": "You meet your new boss. How do you ask her name?",
    "options": [
     "Comment tu t'appelles ?",
     "Comment vous appelez-vous ?",
     "Et toi ?",
     "Moi, c'est…"
    ],
    "answer": "Comment vous appelez-vous ?",
    "explain": "Use vous with a boss or a stranger."
   },
   {
    "type": "fill",
    "q": "Complete: Comment ___ t'appelles ? (to a friend)",
    "hint": "friendly “you”",
    "answer": "tu",
    "explain": "Tu t'appelles goes with tu."
   },
   {
    "type": "mc",
    "q": "Marinette writes “Enchantée”. Why the extra e?",
    "options": [
     "Because it is formal",
     "Because it is plural",
     "Because she is a woman",
     "Because it is a question"
    ],
    "answer": "Because she is a woman",
    "explain": "A woman adds an e, but the sound does not change."
   },
   {
    "type": "fill",
    "q": "Complete: Je ___ Adrien. (my name is)",
    "hint": "s'appeler with je",
    "answer": "m'appelle",
    "explain": "Je m'appelle."
   },
   {
    "type": "mc",
    "q": "Which is the friendly way to say “And you?”",
    "options": [
     "Et vous ?",
     "Et moi ?",
     "Et elle ?",
     "Et toi ?"
    ],
    "answer": "Et toi ?",
    "explain": "Toi is for a friend, vous is formal."
   }
  ]
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 2,
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ua-02-nationality-and-home-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ua-02-nationality-and-home-v2.thumbnail.png",
   "vtt": "assets/video/ua-02-nationality-and-home-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🌍"
  },
  "topics": [
   "A1 Unit by Unit",
   "Unit 1: Je suis…",
   "Introductions"
  ],
  "id": "nationality-and-home",
  "title": "Where Are You From?",
  "fr": "D'où tu viens ?",
  "description": "Say your nationality and where you live, and ask the same questions.",
  "objectives": [
   "Ask Tu es d'où ? and answer Je suis de…",
   "Say your nationality with the right masculine or feminine ending",
   "Say where you live with j'habite à… and j'habite en…"
  ],
  "intro": "Adrien and Marinette get to know each other better. Where are they from, and where do their families live?",
  "dialogue": [
   {
    "scene": "In the school café"
   },
   {
    "who": "Adrien",
    "fr": "Tu es d'où, Marinette ?",
    "en": "Where are you from, Marinette?"
   },
   {
    "who": "Marinette",
    "fr": "Je suis de Paris. Je suis française. Et toi ?",
    "en": "I'm from Paris. I'm French. And you?"
   },
   {
    "who": "Adrien",
    "fr": "Moi aussi, je suis français. Mais ma mère est italienne.",
    "en": "Me too, I'm French. But my mother is Italian."
   },
   {
    "who": "Marinette",
    "fr": "Elle habite en Italie ?",
    "en": "Does she live in Italy?"
   },
   {
    "who": "Adrien",
    "fr": "Non, elle habite à Lyon. Et toi, tu habites où ?",
    "en": "No, she lives in Lyon. And you, where do you live?"
   },
   {
    "who": "Marinette",
    "fr": "J'habite à Paris, dans un petit appartement.",
    "en": "I live in Paris, in a small apartment."
   },
   {
    "who": "Adrien",
    "fr": "Super ! Moi, j'habite à Lyon avec ma mère.",
    "en": "Great! I live in Lyon with my mother."
   }
  ],
  "vocab": [
   {
    "fr": "tu es d'où ?",
    "en": "where are you from?",
    "say": "too eh DOO",
    "cat": "Introductions",
    "ex": "Tu es d'où ?",
    "exEn": "Where are you from?"
   },
   {
    "fr": "je suis de…",
    "en": "I'm from…",
    "say": "zhuh swee DUH",
    "cat": "Introductions",
    "ex": "Je suis de Paris.",
    "exEn": "I'm from Paris."
   },
   {
    "fr": "français / française",
    "en": "French",
    "say": "frahn-SEH / frahn-SEHZ",
    "cat": "Introductions",
    "ex": "Elle est française.",
    "exEn": "She is French."
   },
   {
    "fr": "italien / italienne",
    "en": "Italian",
    "say": "ee-tah-LYAN / ee-tah-LYEHN",
    "cat": "Introductions",
    "ex": "Ma mère est italienne.",
    "exEn": "My mother is Italian."
   },
   {
    "fr": "espagnol / espagnole",
    "en": "Spanish",
    "say": "ehs-pah-NYOHL",
    "cat": "Introductions",
    "ex": "Il est espagnol.",
    "exEn": "He is Spanish."
   },
   {
    "fr": "américain / américaine",
    "en": "American",
    "say": "ah-may-ree-KAN / ah-may-ree-KEHN",
    "cat": "Introductions",
    "ex": "Je suis américain.",
    "exEn": "I'm American."
   },
   {
    "fr": "japonais / japonaise",
    "en": "Japanese",
    "say": "zhah-poh-NEH / zhah-poh-NEHZ",
    "cat": "Introductions",
    "ex": "Elle est japonaise.",
    "exEn": "She is Japanese."
   },
   {
    "fr": "habiter",
    "en": "to live (in a place)",
    "say": "ah-bee-TAY",
    "cat": "Introductions",
    "ex": "J'habite à Lyon.",
    "exEn": "I live in Lyon."
   },
   {
    "fr": "la France",
    "en": "France",
    "say": "lah FRAHNSS",
    "cat": "Introductions",
    "ex": "J'habite en France.",
    "exEn": "I live in France."
   },
   {
    "fr": "l'Italie",
    "en": "Italy",
    "say": "lee-tah-LEE",
    "cat": "Introductions",
    "ex": "Elle habite en Italie.",
    "exEn": "She lives in Italy."
   }
  ],
  "grammar": [
   {
    "title": "Nationality: masculine and feminine",
    "body": "For a woman, most nationalities add -e, and a silent final consonant is then pronounced: français → française, japonais → japonaise. Some change nothing in sound (espagnol → espagnole), and -ien becomes -ienne (italien → italienne). Nationalities take a small letter.",
    "examples": [
     {
      "fr": "Il est français.",
      "en": "He is French."
     },
     {
      "fr": "Elle est italienne.",
      "en": "She is Italian."
     }
    ]
   },
   {
    "title": "Je suis de… (origin)",
    "body": "Use de before a city or a country to say where you come from. Before a vowel it becomes d'. Ask with Tu es d'où ? or, more formally, Vous êtes d'où ?",
    "examples": [
     {
      "fr": "Je suis de Paris.",
      "en": "I'm from Paris."
     },
     {
      "fr": "Je suis d'Italie.",
      "en": "I'm from Italy."
     }
    ]
   },
   {
    "title": "J'habite à… or en…?",
    "body": "Use à with a city and en with a feminine country: j'habite à Lyon, j'habite en France, j'habite en Italie. The verb habiter starts with a silent h, so je becomes j'.",
    "examples": [
     {
      "fr": "J'habite à Paris.",
      "en": "I live in Paris."
     },
     {
      "fr": "Elle habite en Italie.",
      "en": "She lives in Italy."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "How do you say “I'm from Paris”?",
    "options": [
     "Je suis de Paris.",
     "J'habite de Paris.",
     "Je suis à Paris.",
     "Tu es de Paris."
    ],
    "answer": "Je suis de Paris.",
    "explain": "Je suis de + place = I'm from."
   },
   {
    "type": "mc",
    "q": "Marinette is a woman from France. She says…",
    "options": [
     "Je suis français.",
     "Je suis française.",
     "Je suis francais.",
     "Je suis françaises."
    ],
    "answer": "Je suis française.",
    "explain": "Add -e for a woman: française."
   },
   {
    "type": "fill",
    "q": "Complete: Ma mère est ___. (Italian, feminine)",
    "hint": "-ien becomes -ienne",
    "answer": "italienne",
    "explain": "Italien + ne = italienne."
   },
   {
    "type": "mc",
    "q": "Which sentence is correct?",
    "options": [
     "Elle habite en Lyon.",
     "Elle habite de Lyon.",
     "Elle habite à Lyon.",
     "Elle habites à Lyon."
    ],
    "answer": "Elle habite à Lyon.",
    "explain": "Use à before a city."
   },
   {
    "type": "fill",
    "q": "Complete: J'habite ___ France. (in France)",
    "hint": "feminine country",
    "answer": "en",
    "explain": "En goes with feminine countries."
   },
   {
    "type": "mc",
    "q": "What does “Tu es d'où ?” ask?",
    "options": [
     "How old are you?",
     "What is your name?",
     "Where do you live?",
     "Where are you from?"
    ],
    "answer": "Where are you from?",
    "explain": "D'où = from where."
   }
  ]
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 3,
  "id": "what-do-you-do",
  "title": "What Do You Do?",
  "fr": "Tu fais quoi dans la vie ?",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 1: Je suis…",
   "Introductions"
  ],
  "description": "Say your job, ask about someone else's and use masculine and feminine job titles.",
  "objectives": [
   "Say Je suis + job without an article",
   "Ask Qu'est-ce que tu fais dans la vie ?",
   "Use job titles in the masculine and feminine"
  ],
  "art": {
   "emoji": "💼"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 4,
  "id": "numbers-age-and-contact",
  "title": "Numbers, Age and Contact Details",
  "fr": "Les nombres et mes coordonnées",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 9,
  "topics": [
   "A1 Unit by Unit",
   "Unit 1: Je suis…",
   "Introductions"
  ],
  "description": "Count to twenty, say your age and give a phone number and an e-mail address.",
  "objectives": [
   "Count from zéro to vingt",
   "Say your age with j'ai … ans",
   "Give a phone number in pairs",
   "Spell a word with Ça s'écrit comment ?"
  ],
  "art": {
   "emoji": "📱"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 5,
  "id": "my-neighbourhood",
  "title": "My Neighbourhood",
  "fr": "Mon quartier",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 2: Près de moi"
  ],
  "description": "Describe where you live and say what there is near your home.",
  "objectives": [
   "Say what there is with il y a",
   "Name common places in town",
   "Say il n'y a pas de…",
   "Say how far something is with près de and à pied"
  ],
  "art": {
   "emoji": "🏘️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 6,
  "id": "my-family",
  "title": "My Family",
  "fr": "Ma famille",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 2: Près de moi"
  ],
  "description": "Talk about your family and use mon, ma and mes.",
  "objectives": [
   "Name the members of your family",
   "Use mon, ma and mes",
   "Say what you have and don't have with avoir and pas de",
   "Say how old someone is"
  ],
  "art": {
   "emoji": "👨‍👩‍👧"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 7,
  "id": "describing-someone",
  "title": "Describing People",
  "fr": "Décrire une personne",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 2: Près de moi"
  ],
  "description": "Describe how people look and what they are like.",
  "objectives": [
   "Describe hair, height and character",
   "Make adjectives feminine and plural",
   "Place adjectives after the noun",
   "Ask Comment est-il ? / Comment est-elle ?"
  ],
  "art": {
   "emoji": "🧑"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 8,
  "id": "getting-around-town",
  "title": "Getting Around Town",
  "fr": "Les transports",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 2: Près de moi"
  ],
  "description": "Say how you travel and use numbers up to a hundred.",
  "objectives": [
   "Name common means of transport",
   "Say how you travel with en, à and prendre",
   "Use numbers from vingt to cent",
   "Ask and say what a ticket costs"
  ],
  "art": {
   "emoji": "🚇"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 9,
  "id": "shopping-for-food",
  "title": "Shopping for Food",
  "fr": "Faire les courses",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 3: Qu'est-ce qu'on mange ?"
  ],
  "description": "Buy food at the market and use du, de la and des.",
  "objectives": [
   "Ask for food politely with Je voudrais",
   "Use du, de la, de l' and des",
   "Understand prices said aloud",
   "Use polite phrases when shopping"
  ],
  "art": {
   "emoji": "🍅"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 10,
  "id": "ordering-a-meal",
  "title": "Ordering a Meal",
  "fr": "Au restaurant",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 3: Qu'est-ce qu'on mange ?"
  ],
  "description": "Order a starter, a main course and a dessert and ask for the bill.",
  "objectives": [
   "Ask Qu'est-ce que tu prends ?",
   "Order with je vais prendre and je voudrais",
   "Name common dishes and drinks",
   "Ask for the bill with L'addition, s'il vous plaît"
  ],
  "art": {
   "emoji": "🍽️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 11,
  "id": "how-much-and-how-many",
  "title": "How Much and How Many",
  "fr": "Les quantités",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 3: Qu'est-ce qu'on mange ?"
  ],
  "description": "Talk about quantities and say what you need for a recipe.",
  "objectives": [
   "Use un kilo de, une bouteille de and un paquet de",
   "Say un peu de, beaucoup de and assez de",
   "Say what you need with j'ai besoin de",
   "Remember there is no article after de"
  ],
  "art": {
   "emoji": "⚖️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 12,
  "id": "meals-and-tastes",
  "title": "Meals and Tastes",
  "fr": "Les repas et les goûts",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 3: Qu'est-ce qu'on mange ?"
  ],
  "description": "Talk about your meals and say what you like and dislike.",
  "objectives": [
   "Name the three meals of the day",
   "Say what you eat and drink",
   "Say j'aime, j'adore, je déteste and je préfère",
   "Use le, la, les when you talk about likes"
  ],
  "art": {
   "emoji": "🥐"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 13,
  "id": "finding-your-way",
  "title": "Finding Your Way",
  "fr": "Demander son chemin",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 4: C'est où ?"
  ],
  "description": "Ask for directions and understand the answer.",
  "objectives": [
   "Ask Où est… ? and C'est où ?",
   "Understand tout droit, à gauche and à droite",
   "Use tournez, continuez and traversez",
   "Say how far something is"
  ],
  "art": {
   "emoji": "🧭"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 14,
  "id": "prepositions-of-place",
  "title": "Where Is It?",
  "fr": "Où est… ?",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 4: C'est où ?"
  ],
  "description": "Say where things and people are with sur, sous, dans, devant and derrière.",
  "objectives": [
   "Use sur, sous, dans, devant, derrière and entre",
   "Say à côté de and en face de",
   "Use du and de la after these words",
   "Ask Où est… ? and Où sont… ?"
  ],
  "art": {
   "emoji": "📍"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 15,
  "id": "going-to-places",
  "title": "Going to Places",
  "fr": "Aller quelque part",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 4: C'est où ?"
  ],
  "description": "Say where you are going with aller à, au, à la and aux.",
  "objectives": [
   "Conjugate aller",
   "Use à, au, à la and aux",
   "Use chez with a person",
   "Say ce matin, cet après-midi and ce soir"
  ],
  "art": {
   "emoji": "🚶"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 16,
  "id": "planning-a-route",
  "title": "Planning a Route",
  "fr": "Préparer un trajet",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 4: C'est où ?"
  ],
  "description": "Explain a route with the bus, streets and numbers like première and deuxième.",
  "objectives": [
   "Ask which bus or metro to take",
   "Use first, second and third for streets",
   "Use the tu command: prends, descends, tourne",
   "Say how long a trip takes"
  ],
  "art": {
   "emoji": "🗺️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 17,
  "id": "what-to-wear",
  "title": "What to Wear",
  "fr": "Les vêtements",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 5: C'est tendance !"
  ],
  "description": "Name clothes and say what you are looking for in a shop.",
  "objectives": [
   "Name common clothes",
   "Say Je cherche… and Je voudrais essayer…",
   "Conjugate regular -er verbs like chercher and essayer",
   "Ask for help in a clothes shop"
  ],
  "art": {
   "emoji": "👗"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 18,
  "id": "colours-and-style",
  "title": "Colours and Style",
  "fr": "Les couleurs",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 5: C'est tendance !"
  ],
  "description": "Name colours and make them agree with clothes.",
  "objectives": [
   "Name the main colours",
   "Make colours masculine, feminine and plural",
   "Use invariable colours like marron and orange",
   "Say what you prefer with je préfère"
  ],
  "art": {
   "emoji": "🎨"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 19,
  "id": "prices-and-sizes",
  "title": "Sizes and Prices",
  "fr": "Les tailles et les prix",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 5: C'est tendance !"
  ],
  "description": "Ask for a size, understand prices and use numbers above one hundred.",
  "objectives": [
   "Ask Vous avez ça en taille… ?",
   "Say and understand prices",
   "Count in hundreds: cent, deux cents, mille",
   "Pay with par carte or en espèces"
  ],
  "art": {
   "emoji": "🏷️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 20,
  "id": "this-one-or-that-one",
  "title": "This One or That One?",
  "fr": "Ce, cette, ces",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 5: C'est tendance !"
  ],
  "description": "Choose between items and give simple opinions with ce, cet, cette and ces.",
  "objectives": [
   "Use ce, cet, cette and ces",
   "Say what you like with j'aime bien and ça me plaît",
   "Use trop, très, assez and un peu",
   "Compare with plus… que"
  ],
  "art": {
   "emoji": "🛍️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 21,
  "id": "my-day-hour-by-hour",
  "title": "My Day, Hour by Hour",
  "fr": "Ma journée",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 6: Qu'est-ce qu'on fait aujourd'hui ?"
  ],
  "description": "Describe your daily routine and say the time for each activity.",
  "objectives": [
   "Ask À quelle heure… ?",
   "Say times with vers, à and midi",
   "Use the verbs se lever, partir, commencer and finir",
   "Understand the 24-hour clock"
  ],
  "art": {
   "emoji": "🌅"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 22,
  "id": "free-time-activities",
  "title": "Free Time and Hobbies",
  "fr": "Mes loisirs",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 6: Qu'est-ce qu'on fait aujourd'hui ?"
  ],
  "description": "Talk about what you do in your free time with faire and jouer.",
  "objectives": [
   "Name hobbies and sports",
   "Use faire du, de la and des",
   "Use jouer à for sports and jouer de for instruments",
   "Ask Qu'est-ce que tu fais pendant ton temps libre ?"
  ],
  "art": {
   "emoji": "🎸"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 23,
  "id": "inviting-a-friend",
  "title": "Inviting a Friend",
  "fr": "Inviter quelqu'un",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 6: Qu'est-ce qu'on fait aujourd'hui ?"
  ],
  "description": "Make an invitation, accept it and politely decline.",
  "objectives": [
   "Ask Qu'est-ce qu'on fait ?",
   "Invite someone with Tu veux… ?",
   "Accept with D'accord and refuse with Je ne peux pas",
   "Use vouloir and pouvoir"
  ],
  "art": {
   "emoji": "🎬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 24,
  "id": "plans-for-the-weekend",
  "title": "Weekend Plans",
  "fr": "Le week-end prochain",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 6: Qu'est-ce qu'on fait aujourd'hui ?"
  ],
  "description": "Talk about what you are going to do this weekend and next week.",
  "objectives": [
   "Use aller + infinitive for the near future",
   "Say demain, ce week-end and la semaine prochaine",
   "Say what you will do and where",
   "Use rester, voir and revenir"
  ],
  "art": {
   "emoji": "🧳"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 25,
  "id": "my-home",
  "title": "My Home",
  "fr": "Mon logement",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 7: Chez moi !"
  ],
  "description": "Describe your home, its rooms and which floor it is on.",
  "objectives": [
   "Name the rooms of a home",
   "Say how many rooms a home has",
   "Use first, second and third for floors",
   "Say sans and avec"
  ],
  "art": {
   "emoji": "🏠"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 26,
  "id": "furniture-and-objects",
  "title": "Furniture and Objects",
  "fr": "Les meubles",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 7: Chez moi !"
  ],
  "description": "Describe a room and what is in it.",
  "objectives": [
   "Name common furniture",
   "Say what there is in a room with il y a",
   "Describe rooms with adjectives like clair and petit",
   "Ask Ta chambre est comment ?"
  ],
  "art": {
   "emoji": "🛋️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 27,
  "id": "household-chores",
  "title": "Household Chores",
  "fr": "Les tâches ménagères",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 7: Chez moi !"
  ],
  "description": "Say what you must do at home with faire, devoir and pouvoir.",
  "objectives": [
   "Name common chores",
   "Use devoir and pouvoir with an infinitive",
   "Say Je dois… and Je peux…",
   "Talk about what you do on the weekend"
  ],
  "art": {
   "emoji": "🧹"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 28,
  "id": "finding-a-flat",
  "title": "Finding a Flat",
  "fr": "Chercher un appartement",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 7: Chez moi !"
  ],
  "description": "Read a small ad and ask about rent, size and a visit.",
  "objectives": [
   "Understand a rental ad",
   "Say and ask the rent and charges",
   "Use numbers up to one thousand",
   "Ask to visit with Je peux visiter… ?"
  ],
  "art": {
   "emoji": "🔑"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 29,
  "id": "aches-and-pains",
  "title": "Aches and Pains",
  "fr": "J'ai mal à…",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 8: En forme !"
  ],
  "description": "Name parts of the body and say where it hurts.",
  "objectives": [
   "Name parts of the body",
   "Say J'ai mal à… with au, à la, à l' and aux",
   "Ask Qu'est-ce qui ne va pas ?",
   "Say how you feel"
  ],
  "art": {
   "emoji": "🤕"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 30,
  "id": "seeing-a-doctor",
  "title": "Seeing a Doctor",
  "fr": "Chez le médecin",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 8: En forme !"
  ],
  "description": "Explain your symptoms to a doctor and understand the advice.",
  "objectives": [
   "Describe symptoms with avoir and depuis",
   "Understand simple medical advice",
   "Use the vous command: prenez, reposez-vous",
   "Say how often with deux fois par jour"
  ],
  "art": {
   "emoji": "🩺"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 31,
  "id": "staying-active",
  "title": "Staying Active",
  "fr": "Rester en forme",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 8: En forme !"
  ],
  "description": "Give and receive advice about sleep, sport and health.",
  "objectives": [
   "Use il faut + infinitive",
   "Say how often with souvent, rarement and par semaine",
   "Talk about sleep and exercise",
   "Say Je suis en forme"
  ],
  "art": {
   "emoji": "🏃"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 32,
  "id": "eating-well",
  "title": "Eating Well",
  "fr": "Bien manger",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 8: En forme !"
  ],
  "description": "Talk about a healthy diet and give simple advice.",
  "objectives": [
   "Use plus de, moins de and trop de",
   "Say tous les jours and chaque semaine",
   "Talk about fruit, sugar and water",
   "Give advice with il faut and the tu command"
  ],
  "art": {
   "emoji": "🥗"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 33,
  "id": "booking-a-room",
  "title": "Booking a Room",
  "fr": "Réserver une chambre",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 9: Bonnes vacances !"
  ],
  "description": "Check in at a hotel and ask about your room.",
  "objectives": [
   "Say J'ai réservé… au nom de…",
   "Name hotel words like chambre double and clé",
   "Ask what is included",
   "Understand opening hours"
  ],
  "art": {
   "emoji": "🏨"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 34,
  "id": "what-we-did",
  "title": "What We Did",
  "fr": "Hier, j'ai visité…",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 9: Bonnes vacances !"
  ],
  "description": "Tell a friend what you did on your trip using the past tense with avoir.",
  "objectives": [
   "Form the passé composé with avoir",
   "Use past participles like visité, mangé, pris and vu",
   "Use hier and last week",
   "Make a past sentence negative"
  ],
  "art": {
   "emoji": "📮"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 35,
  "id": "what-is-the-weather-like",
  "title": "What's the Weather Like?",
  "fr": "Quel temps fait-il ?",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 9: Bonnes vacances !"
  ],
  "description": "Talk about the weather and the seasons in a place you are visiting.",
  "objectives": [
   "Ask Quel temps fait-il ?",
   "Say il fait beau, il pleut and il neige",
   "Name the seasons with en and au",
   "Say the temperature in degrees"
  ],
  "art": {
   "emoji": "⛅"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 36,
  "id": "getting-to-your-destination",
  "title": "Getting There",
  "fr": "En route",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 9: Bonnes vacances !"
  ],
  "description": "Buy a ticket, find your platform and talk about departure and arrival times.",
  "objectives": [
   "Ask for un aller simple or un aller-retour",
   "Understand quai and voie",
   "Say departure and arrival times",
   "Say a train is late with en retard"
  ],
  "art": {
   "emoji": "🚆"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 37,
  "id": "my-job-and-workplace",
  "title": "My Job and Workplace",
  "fr": "Mon travail",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 10: Au travail !"
  ],
  "description": "Describe where you work, what your job is like and who you work with.",
  "objectives": [
   "Say where you work with dans, à and chez",
   "Describe a job with intéressant, fatigant and calme",
   "Talk about colleagues and hours with mes collègues and par semaine",
   "Use son, sa and ses"
  ],
  "art": {
   "emoji": "🏢"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 38,
  "id": "the-week-at-work",
  "title": "My Work Week",
  "fr": "Mon emploi du temps",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 10: Au travail !"
  ],
  "description": "Describe your weekly schedule and fix meetings.",
  "objectives": [
   "Say du lundi au vendredi",
   "Name the parts of the day",
   "Fix a meeting with avoir rendez-vous",
   "Say when you are free or busy"
  ],
  "art": {
   "emoji": "📅"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 39,
  "id": "calling-and-writing",
  "title": "Phone Calls and E-mails",
  "fr": "Téléphoner et écrire",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 10: Au travail !"
  ],
  "description": "Make a short phone call, leave a message and write a polite e-mail.",
  "objectives": [
   "Say Allô and ask to speak to someone",
   "Leave a message and say you will call back",
   "Use polite request forms with pouvez-vous",
   "Start and end a simple e-mail"
  ],
  "art": {
   "emoji": "📞"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a1-unit-by-unit",
  "number": 40,
  "id": "my-first-job-interview",
  "title": "My First Interview",
  "fr": "Mon premier entretien",
  "type": "Short dialogue",
  "level": "Absolute beginner",
  "minutes": 8,
  "topics": [
   "A1 Unit by Unit",
   "Unit 10: Au travail !"
  ],
  "description": "Introduce yourself in a short interview and show what you have learned in A1.",
  "objectives": [
   "Introduce yourself in a few simple sentences",
   "Say what you study and what you like",
   "Say which languages you speak",
   "Say when you can start"
  ],
  "art": {
   "emoji": "🎯"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 1,
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ub-01-arriving-in-a-new-city-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ub-01-arriving-in-a-new-city-v2.thumbnail.png",
   "vtt": "assets/video/ub-01-arriving-in-a-new-city-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🚉"
  },
  "topics": [
   "A2 Unit by Unit",
   "Unit 1: New Beginnings"
  ],
  "id": "arriving-in-a-new-city",
  "title": "Arriving in a New City",
  "fr": "Je suis arrivée à Lyon",
  "description": "Tell what you did when you arrived somewhere new, using the past tense with être.",
  "objectives": [
   "Use the passé composé with être",
   "Make the past participle agree with the subject",
   "Use déjà, pas encore and enfin",
   "Talk about a journey you made"
  ],
  "intro": "Marinette has just moved to Lyon for a new job, and Adrien meets her at the station.",
  "dialogue": [
   {
    "scene": "At Lyon station"
   },
   {
    "who": "Adrien",
    "fr": "Marinette ! Tu es enfin arrivée !",
    "en": "Marinette! You've finally arrived!"
   },
   {
    "who": "Marinette",
    "fr": "Oui ! Je suis partie de Paris ce matin et je suis arrivée à midi.",
    "en": "Yes! I left Paris this morning and arrived at noon."
   },
   {
    "who": "Adrien",
    "fr": "Tu as fait bon voyage ?",
    "en": "Did you have a good trip?"
   },
   {
    "who": "Marinette",
    "fr": "Très bon. Je suis montée dans le train à huit heures et j'ai dormi presque tout le trajet.",
    "en": "Very good. I got on the train at eight and slept almost the whole way."
   },
   {
    "who": "Adrien",
    "fr": "Et tes cartons ? Ils sont déjà arrivés ?",
    "en": "And your boxes? Have they already arrived?"
   },
   {
    "who": "Marinette",
    "fr": "Pas encore. Ils sont partis hier et ils arrivent demain.",
    "en": "Not yet. They left yesterday and arrive tomorrow."
   }
  ],
  "vocab": [
   {
    "fr": "arriver",
    "en": "to arrive",
    "say": "ah-ree-VAY",
    "cat": "Travel",
    "ex": "Je suis arrivée à midi.",
    "exEn": "I arrived at noon."
   },
   {
    "fr": "partir",
    "en": "to leave",
    "say": "pahr-TEER",
    "cat": "Travel",
    "ex": "Ils sont partis hier.",
    "exEn": "They left yesterday."
   },
   {
    "fr": "monter",
    "en": "to get on, go up",
    "say": "mohn-TAY",
    "cat": "Travel",
    "ex": "Je suis montée dans le train.",
    "exEn": "I got on the train."
   },
   {
    "fr": "descendre",
    "en": "to get off, go down",
    "say": "day-SAHN-druh",
    "cat": "Travel",
    "ex": "Elle est descendue à la gare.",
    "exEn": "She got off at the station."
   },
   {
    "fr": "entrer",
    "en": "to enter",
    "say": "ahn-TRAY",
    "cat": "Common Verbs",
    "ex": "Nous sommes entrés dans le café.",
    "exEn": "We went into the café."
   },
   {
    "fr": "le voyage",
    "en": "journey, trip",
    "say": "luh vwah-YAHZH",
    "cat": "Travel",
    "ex": "Tu as fait bon voyage ?",
    "exEn": "Did you have a good trip?"
   },
   {
    "fr": "le carton",
    "en": "cardboard box",
    "say": "luh kar-TOHN",
    "cat": "Daily Life",
    "ex": "Mes cartons arrivent demain.",
    "exEn": "My boxes arrive tomorrow."
   },
   {
    "fr": "déjà",
    "en": "already",
    "say": "day-ZHAH",
    "cat": "Time & Days",
    "ex": "Il est déjà parti.",
    "exEn": "He has already left."
   },
   {
    "fr": "pas encore",
    "en": "not yet",
    "say": "pah zahn-KOHR",
    "cat": "Time & Days",
    "ex": "Je ne suis pas encore arrivée.",
    "exEn": "I haven't arrived yet."
   }
  ],
  "grammar": [
   {
    "title": "Passé composé with être",
    "body": "A small group of verbs of movement and change use être, not avoir, in the passé composé: aller, venir, arriver, partir, monter, descendre, entrer, sortir, rester, rentrer, naître, mourir. The past participle agrees with the subject like an adjective: je suis arrivé (man), je suis arrivée (woman), nous sommes partis, elles sont parties. Monter, descendre, sortir, rentrer and passer use avoir instead when a direct object follows: je suis sortie, but j'ai sorti le chien.",
    "examples": [
     {
      "fr": "Marinette est arrivée à midi.",
      "en": "Marinette arrived at noon."
     },
     {
      "fr": "Nous sommes partis hier.",
      "en": "We left yesterday."
     }
    ]
   },
   {
    "title": "Déjà, pas encore, enfin",
    "body": "Put déjà between être and the participle: il est déjà parti. Pas encore replaces pas in the negative: je ne suis pas encore arrivée. Enfin means finally and often opens the sentence: enfin, tu es là !",
    "examples": [
     {
      "fr": "Elle est déjà arrivée.",
      "en": "She has already arrived."
     },
     {
      "fr": "Ils ne sont pas encore partis.",
      "en": "They haven't left yet."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "How does a woman say “I arrived”?",
    "options": [
     "J'ai arrivé.",
     "Je suis arrivée.",
     "Je suis arrivé.",
     "Je suis arrivées."
    ],
    "answer": "Je suis arrivée.",
    "explain": "Arriver takes être, and the participle agrees with the subject."
   },
   {
    "type": "fill",
    "q": "Complete: Nous ___ partis hier. (we left)",
    "hint": "être with nous",
    "answer": "sommes",
    "explain": "Nous sommes partis."
   },
   {
    "type": "mc",
    "q": "What does “pas encore” mean?",
    "options": [
     "not any more",
     "not at all",
     "not yet",
     "not again"
    ],
    "answer": "not yet",
    "explain": "Pas encore = not yet."
   },
   {
    "type": "mc",
    "q": "Which sentence is correct?",
    "options": [
     "Elles ont parti.",
     "Elles sont partis.",
     "Elles sont partie.",
     "Elles sont parties."
    ],
    "answer": "Elles sont parties.",
    "explain": "Elles is feminine plural: parties."
   },
   {
    "type": "fill",
    "q": "Complete: Il est ___ arrivé. (already)",
    "hint": "time word",
    "answer": "déjà",
    "explain": "Il est déjà arrivé."
   }
  ]
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 2,
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ub-02-how-long-have-you-lived-here-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ub-02-how-long-have-you-lived-here-v2.thumbnail.png",
   "vtt": "assets/video/ub-02-how-long-have-you-lived-here-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "⏳"
  },
  "topics": [
   "A2 Unit by Unit",
   "Unit 1: New Beginnings"
  ],
  "id": "how-long-have-you-lived-here",
  "title": "How Long Have You Lived Here?",
  "fr": "Tu habites ici depuis quand ?",
  "description": "Talk about how long and when with depuis, il y a and pendant.",
  "objectives": [
   "Use depuis with the present tense",
   "Use il y a with the passé composé",
   "Use pendant for a duration in the past",
   "Ask Depuis quand… ? and Depuis combien de temps… ?"
  ],
  "intro": "Adrien and Marinette compare how long they have lived in Lyon and in Paris.",
  "dialogue": [
   {
    "scene": "In a café in Lyon"
   },
   {
    "who": "Adrien",
    "fr": "Tu habites à Lyon depuis quand ?",
    "en": "How long have you been living in Lyon?"
   },
   {
    "who": "Marinette",
    "fr": "Depuis lundi ! Je suis arrivée il y a quatre jours.",
    "en": "Since Monday! I arrived four days ago."
   },
   {
    "who": "Adrien",
    "fr": "Moi, j'habite ici depuis vingt ans.",
    "en": "I've lived here for twenty years."
   },
   {
    "who": "Marinette",
    "fr": "Tu n'as jamais habité ailleurs ?",
    "en": "You've never lived anywhere else?"
   },
   {
    "who": "Adrien",
    "fr": "Si, j'ai vécu à Paris pendant deux ans, mais je préfère Lyon.",
    "en": "Yes, I lived in Paris for two years, but I prefer Lyon."
   },
   {
    "who": "Marinette",
    "fr": "Tu y as travaillé ?",
    "en": "Did you work there?"
   },
   {
    "who": "Adrien",
    "fr": "Oui, pendant six mois, il y a trois ans.",
    "en": "Yes, for six months, three years ago."
   }
  ],
  "vocab": [
   {
    "fr": "depuis",
    "en": "for, since (still true)",
    "say": "duh-PWEE",
    "cat": "Time & Days",
    "ex": "J'habite ici depuis dix ans.",
    "exEn": "I've lived here for ten years."
   },
   {
    "fr": "il y a",
    "en": "ago",
    "say": "eel ee AH",
    "cat": "Time & Days",
    "ex": "Je suis arrivée il y a quatre jours.",
    "exEn": "I arrived four days ago."
   },
   {
    "fr": "pendant",
    "en": "for, during",
    "say": "pahn-DAHN",
    "cat": "Time & Days",
    "ex": "J'ai vécu à Paris pendant deux ans.",
    "exEn": "I lived in Paris for two years."
   },
   {
    "fr": "depuis quand ?",
    "en": "since when?",
    "say": "duh-PWEE KAHN",
    "cat": "Time & Days",
    "ex": "Tu habites ici depuis quand ?",
    "exEn": "Since when have you lived here?"
   },
   {
    "fr": "depuis combien de temps ?",
    "en": "for how long?",
    "say": "duh-PWEE kohn-BYAN duh TAHN",
    "cat": "Time & Days",
    "ex": "Depuis combien de temps tu travailles ?",
    "exEn": "How long have you been working?"
   },
   {
    "fr": "vivre",
    "en": "to live",
    "say": "VEE-vruh",
    "cat": "Common Verbs",
    "ex": "J'ai vécu à Paris.",
    "exEn": "I lived in Paris."
   },
   {
    "fr": "ailleurs",
    "en": "elsewhere",
    "say": "ah-YUHR",
    "cat": "Everyday Expressions",
    "ex": "Tu as habité ailleurs ?",
    "exEn": "Have you lived elsewhere?"
   },
   {
    "fr": "longtemps",
    "en": "for a long time",
    "say": "lohn-TAHN",
    "cat": "Time & Days",
    "ex": "J'ai habité ici longtemps.",
    "exEn": "I lived here for a long time."
   },
   {
    "fr": "la semaine dernière",
    "en": "last week",
    "say": "lah suh-MEHN dehr-NYEHR",
    "cat": "Time & Days",
    "ex": "Je suis arrivée la semaine dernière.",
    "exEn": "I arrived last week."
   }
  ],
  "grammar": [
   {
    "title": "Depuis + present",
    "body": "Use depuis with the present tense for something that began in the past and is still true: J'habite ici depuis vingt ans (I have lived here for twenty years, and I still do). Depuis can give a start point (depuis lundi, depuis 2019) or a duration (depuis deux mois).",
    "examples": [
     {
      "fr": "J'habite à Lyon depuis lundi.",
      "en": "I've lived in Lyon since Monday."
     },
     {
      "fr": "Il travaille ici depuis trois ans.",
      "en": "He has worked here for three years."
     }
    ]
   },
   {
    "title": "Il y a and pendant with the past",
    "body": "Il y a + time + a past event says how long ago: je suis arrivée il y a quatre jours. Pendant + duration + past event says how long it lasted: j'ai vécu à Paris pendant deux ans. Compare: depuis (still true), il y a (ago), pendant (it lasted, and it is over).",
    "examples": [
     {
      "fr": "Il est parti il y a une heure.",
      "en": "He left an hour ago."
     },
     {
      "fr": "J'ai travaillé pendant six mois.",
      "en": "I worked for six months."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which sentence says you still live in Lyon?",
    "options": [
     "J'habite à Lyon depuis deux ans.",
     "J'ai habité à Lyon pendant deux ans.",
     "J'habitais à Lyon il y a deux ans.",
     "J'ai habité à Lyon il y a deux ans."
    ],
    "answer": "J'habite à Lyon depuis deux ans.",
    "explain": "Present + depuis means it is still true."
   },
   {
    "type": "fill",
    "q": "Complete: Je suis arrivée ___ quatre jours. (four days ago)",
    "hint": "ago",
    "answer": "il y a",
    "explain": "Il y a quatre jours."
   },
   {
    "type": "mc",
    "q": "Which sentence is correct?",
    "options": [
     "J'ai vécu à Paris depuis deux ans.",
     "J'ai vécu à Paris pendant deux ans.",
     "Je vis à Paris pendant deux ans.",
     "J'ai vécu à Paris il y a deux ans pendant."
    ],
    "answer": "J'ai vécu à Paris pendant deux ans.",
    "explain": "Pendant gives a finished duration."
   },
   {
    "type": "mc",
    "q": "What does “Depuis quand ?” ask?",
    "options": [
     "How much?",
     "Until when?",
     "Since when?",
     "Where to?"
    ],
    "answer": "Since when?",
    "explain": "Depuis quand = since when."
   },
   {
    "type": "fill",
    "q": "Complete: Il travaille ici ___ trois ans. (for three years, still true)",
    "hint": "still true",
    "answer": "depuis",
    "explain": "Depuis + present."
   }
  ]
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 3,
  "id": "opening-a-bank-account",
  "title": "Opening a Bank Account",
  "fr": "Ouvrir un compte",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 1: New Beginnings"
  ],
  "description": "Handle a simple formal request at a bank or an office.",
  "objectives": [
   "Ask politely with Je voudrais, J'aimerais and Pourriez-vous… ?",
   "Name the documents you need",
   "Use vous devez + infinitive",
   "Understand simple instructions on a form"
  ],
  "art": {
   "emoji": "🏦"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 4,
  "id": "telling-the-story-of-your-day",
  "title": "Telling the Story of Your Day",
  "fr": "Raconter ma journée",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 1: New Beginnings"
  ],
  "description": "Tell what happened step by step with d'abord, ensuite, puis and enfin.",
  "objectives": [
   "Order events with d'abord, ensuite, puis and enfin",
   "Use the passé composé with avoir and être together",
   "Make a past sentence negative with ne… jamais",
   "Ask Alors, c'était comment ?"
  ],
  "art": {
   "emoji": "📖"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 5,
  "id": "when-i-was-a-child",
  "title": "When I Was a Child",
  "fr": "Quand j'étais petit",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 2: Memories"
  ],
  "description": "Talk about your childhood and what you used to do, with the imparfait.",
  "objectives": [
   "Form the imparfait",
   "Use it for habits and descriptions in the past",
   "Talk about where you lived and what you liked as a child",
   "Use tous les jours, souvent and toujours with the imparfait"
  ],
  "art": {
   "emoji": "🧒"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 6,
  "id": "a-day-i-remember",
  "title": "A Day I Remember",
  "fr": "Un jour de pluie",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 2: Memories"
  ],
  "description": "Tell a short story with the imparfait for the background and the passé composé for the events.",
  "objectives": [
   "Choose between the imparfait and the passé composé",
   "Use quand and pendant que with the right tense",
   "Set the scene with the imparfait",
   "Use soudain and tout à coup"
  ],
  "art": {
   "emoji": "🌧️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 7,
  "id": "old-photos",
  "title": "Old Photos",
  "fr": "Comme avant",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 2: Memories"
  ],
  "description": "Describe a place or person in the past and say how things have changed.",
  "objectives": [
   "Use c'était and il y avait to describe",
   "Compare avant and maintenant",
   "Use ne… plus for something that has stopped",
   "Describe people and places in photos"
  ],
  "art": {
   "emoji": "📷"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 8,
  "id": "school-memories",
  "title": "School Memories",
  "fr": "Mes souvenirs d'école",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 2: Memories"
  ],
  "description": "Say what you remember and talk about school days of the past.",
  "objectives": [
   "Use se souvenir de and se rappeler",
   "Talk about school life in the past",
   "Ask Tu te souviens de… ?",
   "Express how often with chaque and de temps en temps"
  ],
  "art": {
   "emoji": "🏫"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 9,
  "id": "a-better-flat",
  "title": "Choosing a Better Flat",
  "fr": "Un meilleur appartement",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 3: Feeling at Home"
  ],
  "description": "Compare two homes with plus… que, moins… que, aussi… que and the superlative.",
  "objectives": [
   "Use plus, moins and aussi with que",
   "Say the biggest, the quietest, the cheapest",
   "Use meilleur and mieux correctly",
   "Ask Lequel est… ?"
  ],
  "art": {
   "emoji": "🏠"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 10,
  "id": "good-neighbours",
  "title": "Being a Good Neighbour",
  "fr": "De bons voisins",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 3: Feeling at Home"
  ],
  "description": "Make a polite request to a neighbour and understand simple rules.",
  "objectives": [
   "Ask a neighbour politely with Pourriez-vous… ?",
   "Use il est interdit de + infinitive",
   "Give a negative command with ne… pas",
   "Replace a noun with le or la before an infinitive"
  ],
  "art": {
   "emoji": "🔊"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 11,
  "id": "fixing-a-problem",
  "title": "Fixing a Problem at Home",
  "fr": "Il y a un problème",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 3: Feeling at Home"
  ],
  "description": "Report a problem in your home and arrange for someone to repair it.",
  "objectives": [
   "Describe a problem with ça ne marche pas and il y a une fuite",
   "Name common household problems",
   "Use le, la, les as direct object pronouns",
   "Arrange a repair"
  ],
  "art": {
   "emoji": "🔧"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 12,
  "id": "a-housewarming-party",
  "title": "A Housewarming Party",
  "fr": "La pendaison de crémaillère",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 3: Feeling at Home"
  ],
  "description": "Invite someone, offer to bring something and use indirect object pronouns.",
  "objectives": [
   "Invite someone and answer an invitation",
   "Use me, te, lui, nous, vous and leur",
   "Use verbs followed by à",
   "Give a command with a pronoun: apporte-moi, donne-lui"
  ],
  "art": {
   "emoji": "🎉"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 13,
  "id": "describing-personality",
  "title": "Describing Personality",
  "fr": "Le caractère",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 4: Everyone Is Different"
  ],
  "description": "Describe someone's character and say what they look like and who they resemble.",
  "objectives": [
   "Describe personality with adjectives",
   "Use avoir l'air + adjective",
   "Use ressembler à",
   "Soften or strengthen with un peu, assez, plutôt and très"
  ],
  "art": {
   "emoji": "🙂"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 14,
  "id": "alike-and-different",
  "title": "Alike and Different",
  "fr": "Pareils et différents",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 4: Everyone Is Different"
  ],
  "description": "Compare yourself with someone else and say what you have in common.",
  "objectives": [
   "Use le même, la même and les mêmes",
   "Use autant de… que and comme",
   "Say différent de and pareil",
   "Compare tastes and habits"
  ],
  "art": {
   "emoji": "🔁"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 15,
  "id": "customs-and-traditions",
  "title": "Customs and Traditions",
  "fr": "Les coutumes",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 4: Everyone Is Different"
  ],
  "description": "Talk about how people behave in different countries and compare customs.",
  "objectives": [
   "Use on to speak in general",
   "Say il est poli de, il est normal de and il ne faut pas",
   "Use en, au and aux with countries",
   "Talk about greetings and manners"
  ],
  "art": {
   "emoji": "🤝"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 16,
  "id": "talking-about-languages",
  "title": "Talking About Languages",
  "fr": "Parler d'autres langues",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 4: Everyone Is Different"
  ],
  "description": "Say which languages you speak, how well, and how you learn them.",
  "objectives": [
   "Say which languages you speak and how well",
   "Use apprendre à and depuis",
   "Use pour + infinitive",
   "Give advice on learning a language"
  ],
  "art": {
   "emoji": "🗣️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 17,
  "id": "planning-a-weekend-away",
  "title": "Planning a Weekend Away",
  "fr": "Nous partirons à Marseille",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 5: On the Road"
  ],
  "description": "Talk about plans and what will happen, with the futur simple.",
  "objectives": [
   "Form the futur simple",
   "Use irregular stems like serai, aurai, irai, ferai",
   "Use si + present + futur",
   "Plan a short trip"
  ],
  "art": {
   "emoji": "🧳"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 18,
  "id": "booking-a-stay",
  "title": "Booking a Stay",
  "fr": "Réserver un hébergement",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 5: On the Road"
  ],
  "description": "Ask about availability and prices and make or cancel a booking.",
  "objectives": [
   "Ask Avez-vous une chambre libre… ?",
   "Use à partir de, jusqu'à and du… au…",
   "Ask polite questions with est-ce que and inversion",
   "Ask about what is included and cancellation"
  ],
  "art": {
   "emoji": "🏨"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 19,
  "id": "delays-and-announcements",
  "title": "Delays and Announcements",
  "fr": "Le vol a du retard",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 5: On the Road"
  ],
  "description": "Understand simple announcements and talk about what has just happened and what is about to happen.",
  "objectives": [
   "Understand common airport and station announcements",
   "Use venir de + infinitive for what has just happened",
   "Use aller + infinitive for what is about to happen",
   "Ask about gates, platforms and times"
  ],
  "art": {
   "emoji": "✈️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 20,
  "id": "lost-and-found-abroad",
  "title": "Lost and Found",
  "fr": "J'ai perdu mon sac",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 5: On the Road"
  ],
  "description": "Report a lost or stolen item and describe it.",
  "objectives": [
   "Say what you lost or forgot in the passé composé",
   "Describe an object by colour, size and contents",
   "Use on m'a volé… for a theft",
   "Understand what you must do next"
  ],
  "art": {
   "emoji": "🎒"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 21,
  "id": "following-a-recipe",
  "title": "Following a Recipe",
  "fr": "Lire une recette",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 6: In the Kitchen"
  ],
  "description": "Read and give recipe instructions with the imperative.",
  "objectives": [
   "Use the vous imperative in recipes",
   "Name basic ingredients and utensils",
   "Use d'abord, puis, ensuite and enfin to order steps",
   "Give quantities with il faut"
  ],
  "art": {
   "emoji": "🥞"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 22,
  "id": "cooking-together-with-en",
  "title": "Cooking Together",
  "fr": "Tu en as ?",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 6: In the Kitchen"
  ],
  "description": "Ask for ingredients and answer using the pronoun en.",
  "objectives": [
   "Use en to replace du, de la, des + noun",
   "Use en with a number or a quantity",
   "Say il m'en faut and il n'y en a plus",
   "Give a command with en"
  ],
  "art": {
   "emoji": "🍳"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 23,
  "id": "ordering-with-preferences",
  "title": "Ordering With Preferences",
  "fr": "Au restaurant, avec des préférences",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 6: In the Kitchen"
  ],
  "description": "Order with dietary preferences and politely say what is wrong with a dish.",
  "objectives": [
   "Say what you cannot or do not eat",
   "Use sans + noun and plutôt… que",
   "Use trop, assez and pas assez with adjectives",
   "Complain politely about a dish"
  ],
  "art": {
   "emoji": "🥗"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 24,
  "id": "grandmothers-cake",
  "title": "My Grandmother's Cake",
  "fr": "Le gâteau de ma grand-mère",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 6: In the Kitchen"
  ],
  "description": "Tell how someone used to cook something and give tips for success.",
  "objectives": [
   "Use avant de + infinitive and après avoir + participle",
   "Use the imparfait for habits",
   "Use pour + infinitive to give tips",
   "Describe the steps of a recipe in the past"
  ],
  "art": {
   "emoji": "🎂"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 25,
  "id": "feeling-unwell",
  "title": "Feeling Unwell",
  "fr": "Je ne me sens pas bien",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 7: Your Health"
  ],
  "description": "Explain how you feel and for how long, with se sentir and depuis.",
  "objectives": [
   "Use se sentir and avoir du mal à",
   "Name common illnesses and symptoms",
   "Say how long with depuis",
   "Say what you need with avoir besoin de"
  ],
  "art": {
   "emoji": "🤒"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 26,
  "id": "pharmacy-advice",
  "title": "At the Pharmacy",
  "fr": "À la pharmacie",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 7: Your Health"
  ],
  "description": "Ask for advice and understand how to take medicine.",
  "objectives": [
   "Ask Qu'est-ce que vous me conseillez ?",
   "Understand doses: trois fois par jour, pendant cinq jours",
   "Use conseiller à quelqu'un de + infinitive",
   "Name common pharmacy items"
  ],
  "art": {
   "emoji": "💊"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 27,
  "id": "friendly-advice",
  "title": "Giving Friendly Advice",
  "fr": "À ta place, je…",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 7: Your Health"
  ],
  "description": "Give advice with the conditional: tu devrais, à ta place, il vaudrait mieux.",
  "objectives": [
   "Form the present conditional",
   "Say tu devrais, vous pourriez and à ta place, je…",
   "Use il vaudrait mieux + infinitive",
   "Give advice kindly"
  ],
  "art": {
   "emoji": "💡"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 28,
  "id": "staying-healthy",
  "title": "Staying Healthy",
  "fr": "Rester en bonne santé",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 7: Your Health"
  ],
  "description": "Explain how you stay healthy using the gérondif (en + -ant).",
  "objectives": [
   "Form the gérondif",
   "Say two things happen at the same time",
   "Say how something is done: en marchant, en dormant",
   "Talk about healthy routines"
  ],
  "art": {
   "emoji": "🏃"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 29,
  "id": "writing-a-cv",
  "title": "Writing a CV",
  "fr": "Mon CV",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 8: Work and Skills"
  ],
  "description": "Describe your studies, work experience and skills.",
  "objectives": [
   "Describe studies and jobs in the passé composé",
   "Use comme, pendant and depuis for experience",
   "Say je sais + infinitive and je suis capable de",
   "Talk about skills"
  ],
  "art": {
   "emoji": "📄"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 30,
  "id": "job-interview-in-depth",
  "title": "A Job Interview",
  "fr": "Un entretien d'embauche",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 8: Work and Skills"
  ],
  "description": "Answer interview questions and describe a job with qui and que.",
  "objectives": [
   "Answer common interview questions",
   "Use the relative pronouns qui and que",
   "Describe your strengths with mes points forts",
   "Show motivation politely"
  ],
  "art": {
   "emoji": "💼"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 31,
  "id": "working-with-colleagues",
  "title": "Working With Colleagues",
  "fr": "Entre collègues",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 8: Work and Skills"
  ],
  "description": "Ask for help, report what someone said and ask a colleague to do something.",
  "objectives": [
   "Ask Pouvez-vous… ? politely",
   "Report what someone said with dire que and demander de",
   "Use the verbs envoyer, répondre and reporter",
   "Talk about meetings and deadlines"
  ],
  "art": {
   "emoji": "🗂️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 32,
  "id": "work-life-balance",
  "title": "Work and Life",
  "fr": "Travail et vie privée",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 8: Work and Skills"
  ],
  "description": "Talk about working hours, working from home and how you organise your life.",
  "objectives": [
   "Give reasons with parce que, comme, à cause de and grâce à",
   "Give results with donc and alors",
   "Talk about télétravail and schedules",
   "Compare working lives"
  ],
  "art": {
   "emoji": "⚖️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 33,
  "id": "reading-the-news",
  "title": "Reading the News",
  "fr": "Les informations",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 9: News and Opinions"
  ],
  "description": "Talk about the news and say where information comes from.",
  "objectives": [
   "Use selon and d'après to give a source",
   "Use il paraît que and on dit que",
   "Summarise a news story in the passé composé",
   "Name types of media"
  ],
  "art": {
   "emoji": "📰"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 34,
  "id": "giving-your-opinion",
  "title": "Giving Your Opinion",
  "fr": "À mon avis…",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 9: News and Opinions"
  ],
  "description": "Give and ask for opinions and learn a first use of the subjunctive.",
  "objectives": [
   "Use à mon avis, je pense que, je trouve que",
   "Ask Qu'est-ce que tu en penses ?",
   "Agree and disagree",
   "Use il faut que + subjunctive in a few common cases"
  ],
  "art": {
   "emoji": "💬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 35,
  "id": "agreeing-and-disagreeing",
  "title": "Disagreeing Politely",
  "fr": "Je ne suis pas tout à fait d'accord",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 9: News and Opinions"
  ],
  "description": "Disagree politely and balance two points of view.",
  "objectives": [
   "Use je ne suis pas tout à fait d'accord",
   "Use mais, pourtant, cependant and en revanche",
   "Say d'un côté… de l'autre",
   "Give a reason for your view"
  ],
  "art": {
   "emoji": "🤝"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 36,
  "id": "survey-results",
  "title": "Survey Results",
  "fr": "Un sondage",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 9: News and Opinions"
  ],
  "description": "Present survey results with percentages and fractions.",
  "objectives": [
   "Say percentages and fractions",
   "Use la plupart de, la majorité and la moitié",
   "Use environ, plus de and moins de",
   "Present results of a survey"
  ],
  "art": {
   "emoji": "📊"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 37,
  "id": "future-plans",
  "title": "Future Plans",
  "fr": "Mes projets",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 10: Projects and Dreams"
  ],
  "description": "Talk about your plans, wishes and intentions.",
  "objectives": [
   "Use j'aimerais, j'ai envie de and j'ai l'intention de",
   "Use espérer and compter + infinitive",
   "Say dans cinq ans and l'année prochaine",
   "Talk about projects"
  ],
  "art": {
   "emoji": "🔮"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 38,
  "id": "if-i-could",
  "title": "If I Could…",
  "fr": "Si j'avais le temps…",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 10: Projects and Dreams"
  ],
  "description": "Imagine unreal situations with si + imparfait + conditional.",
  "objectives": [
   "Use si + imparfait + conditionnel",
   "Imagine what you would do",
   "Ask Qu'est-ce que tu ferais si… ?",
   "Talk about dreams"
  ],
  "art": {
   "emoji": "💭"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 39,
  "id": "saving-for-a-dream",
  "title": "Saving for a Dream",
  "fr": "Économiser pour un rêve",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 10: Projects and Dreams"
  ],
  "description": "Talk about a goal, how to reach it and when with dès que and quand.",
  "objectives": [
   "Talk about money with économiser, dépenser and coûter",
   "Use quand and dès que + futur",
   "Use pour + infinitive and afin de",
   "Set a goal and its steps"
  ],
  "art": {
   "emoji": "💶"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-a2-unit-by-unit",
  "number": 40,
  "id": "looking-back-and-ahead",
  "title": "Looking Back and Ahead",
  "fr": "Bilan et projets",
  "type": "Short dialogue",
  "level": "Elementary",
  "minutes": 9,
  "topics": [
   "A2 Unit by Unit",
   "Unit 10: Projects and Dreams"
  ],
  "description": "Tell your story using all the A2 tenses: past, present and future.",
  "objectives": [
   "Combine passé composé, imparfait, présent, futur proche, futur simple and conditionnel",
   "Talk about last year, this year and next year",
   "Say what you have learned",
   "Congratulate and wish someone well"
  ],
  "art": {
   "emoji": "🎓"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 1,
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/uc-01-the-story-of-my-life-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/uc-01-the-story-of-my-life-v2.thumbnail.png",
   "vtt": "assets/video/uc-01-the-story-of-my-life-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "📖"
  },
  "topics": [
   "B1 Unit by Unit",
   "Unit 1: Life Stories"
  ],
  "id": "the-story-of-my-life",
  "title": "The Story of My Life",
  "fr": "Mon parcours",
  "description": "Tell the main events of your life in order, with dates and ages.",
  "objectives": [
   "Use naître, grandir and the main life-event verbs in the past",
   "Give dates and ages: en 2006, à l'âge de dix ans",
   "Link events with the passé composé and the imparfait",
   "Ask questions about someone's background"
  ],
  "intro": "Marinette interviews Adrien for the About page of the Tiny French website.",
  "dialogue": [
   {
    "scene": "An interview for the website"
   },
   {
    "who": "Marinette",
    "fr": "Adrien, raconte-nous ton parcours. Où es-tu né ?",
    "en": "Adrien, tell us about your background. Where were you born?"
   },
   {
    "who": "Adrien",
    "fr": "Je suis né à Lyon en 2006, mais j'ai grandi dans un petit village à côté.",
    "en": "I was born in Lyon in 2006, but I grew up in a little village nearby."
   },
   {
    "who": "Marinette",
    "fr": "Et quand as-tu décidé de travailler dans le tourisme ?",
    "en": "And when did you decide to work in tourism?"
   },
   {
    "who": "Adrien",
    "fr": "À l'âge de seize ans, après un voyage en Italie qui m'a marqué.",
    "en": "At the age of sixteen, after a trip to Italy that left a mark on me."
   },
   {
    "who": "Marinette",
    "fr": "Tu as quitté la maison à dix-huit ans, non ?",
    "en": "You left home at eighteen, didn't you?"
   },
   {
    "who": "Adrien",
    "fr": "Oui, j'ai obtenu mon bac, puis j'ai commencé mes études à Lyon. Je travaillais le soir comme serveur.",
    "en": "Yes, I got my baccalauréat, then I started my studies in Lyon. I worked in the evenings as a waiter."
   }
  ],
  "vocab": [
   {
    "fr": "le parcours",
    "en": "background, career path",
    "say": "luh par-KOOR",
    "cat": "Everyday Expressions",
    "ex": "Raconte-moi ton parcours.",
    "exEn": "Tell me about your background."
   },
   {
    "fr": "naître",
    "en": "to be born",
    "say": "NEH-truh",
    "cat": "Common Verbs",
    "ex": "Je suis né à Lyon.",
    "exEn": "I was born in Lyon."
   },
   {
    "fr": "grandir",
    "en": "to grow up",
    "say": "grahn-DEER",
    "cat": "Common Verbs",
    "ex": "J'ai grandi dans un village.",
    "exEn": "I grew up in a village."
   },
   {
    "fr": "à l'âge de",
    "en": "at the age of",
    "say": "ah LAHZH duh",
    "cat": "Time & Days",
    "ex": "À l'âge de seize ans, j'ai voyagé.",
    "exEn": "At the age of sixteen, I travelled."
   },
   {
    "fr": "quitter",
    "en": "to leave",
    "say": "kee-TAY",
    "cat": "Common Verbs",
    "ex": "J'ai quitté la maison à dix-huit ans.",
    "exEn": "I left home at eighteen."
   },
   {
    "fr": "obtenir",
    "en": "to obtain, to get",
    "say": "ohb-tuh-NEER",
    "cat": "Work & School",
    "ex": "J'ai obtenu mon diplôme.",
    "exEn": "I got my degree."
   },
   {
    "fr": "le bac",
    "en": "baccalauréat (school-leaving exam)",
    "say": "luh BAHK",
    "cat": "Work & School",
    "ex": "J'ai eu mon bac en 2024.",
    "exEn": "I got my baccalauréat in 2024."
   },
   {
    "fr": "marquer",
    "en": "to leave a mark on, to affect",
    "say": "mar-KAY",
    "cat": "Everyday Expressions",
    "ex": "Ce voyage m'a marqué.",
    "exEn": "That trip left a mark on me."
   },
   {
    "fr": "décider de",
    "en": "to decide to",
    "say": "day-see-DAY duh",
    "cat": "Common Verbs",
    "ex": "J'ai décidé de partir.",
    "exEn": "I decided to leave."
   }
  ],
  "grammar": [
   {
    "title": "Telling a life story",
    "body": "Use the passé composé for events that moved your life forward (je suis né, j'ai quitté la maison, j'ai obtenu mon bac) and the imparfait for what was going on around them (je travaillais le soir, nous habitions dans un village). Naître is conjugated with être, and the participle agrees: elle est née, ils sont nés. Grandir is regular with avoir: j'ai grandi.",
    "examples": [
     {
      "fr": "Je suis né en 2006.",
      "en": "I was born in 2006."
     },
     {
      "fr": "Elle est née à Paris.",
      "en": "She was born in Paris."
     }
    ]
   },
   {
    "title": "Dates and ages",
    "body": "Say the year with en (en 2006) and the month with en or au mois de (en mai, au mois de mai). For a precise day: le 3 mars. For age, use à l'âge de + number + ans, or à + number + ans: à seize ans. Use il y a to place an event from today: il y a dix ans.",
    "examples": [
     {
      "fr": "Je suis né en 2006.",
      "en": "I was born in 2006."
     },
     {
      "fr": "À dix-huit ans, j'ai quitté la maison.",
      "en": "At eighteen, I left home."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "How do you say “I was born in Lyon”?",
    "options": [
     "J'ai né à Lyon.",
     "Je suis né à Lyon.",
     "Je suis naître à Lyon.",
     "Je nais à Lyon."
    ],
    "answer": "Je suis né à Lyon.",
    "explain": "Naître takes être: je suis né."
   },
   {
    "type": "fill",
    "q": "Complete: Elle est ___ à Paris. (born, feminine)",
    "hint": "agreement with elle",
    "answer": "née",
    "explain": "Née."
   },
   {
    "type": "mc",
    "q": "Which tense describes what was going on in the background?",
    "options": [
     "passé composé",
     "futur",
     "imparfait",
     "impératif"
    ],
    "answer": "imparfait",
    "explain": "Background = imparfait."
   },
   {
    "type": "mc",
    "q": "What does “à l'âge de seize ans” mean?",
    "options": [
     "for sixteen years",
     "sixteen years ago",
     "after sixteen years",
     "at the age of sixteen"
    ],
    "answer": "at the age of sixteen",
    "explain": "À l'âge de = at the age of."
   },
   {
    "type": "fill",
    "q": "Complete: J'ai ___ mon diplôme en juin. (got)",
    "hint": "obtenir",
    "answer": "obtenu",
    "explain": "Obtenu."
   }
  ]
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 2,
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/uc-02-what-had-happened-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/uc-02-what-had-happened-v2.thumbnail.png",
   "vtt": "assets/video/uc-02-what-had-happened-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "⏪"
  },
  "topics": [
   "B1 Unit by Unit",
   "Unit 1: Life Stories"
  ],
  "id": "what-had-happened",
  "title": "What Had Already Happened",
  "fr": "J'avais déjà…",
  "description": "Say that something had already happened before another past event, with the plus-que-parfait.",
  "objectives": [
   "Form the plus-que-parfait",
   "Use it for an action before another past action",
   "Use déjà, pas encore and enfin in the past",
   "Explain why you were late"
  ],
  "intro": "Marinette arrives late to an important meeting and explains what happened.",
  "dialogue": [
   {
    "scene": "Arriving late"
   },
   {
    "who": "Adrien",
    "fr": "Tu es en retard ! La réunion avait déjà commencé.",
    "en": "You're late! The meeting had already started."
   },
   {
    "who": "Marinette",
    "fr": "Je sais, désolée. Quand je suis arrivée à la gare, le train était déjà parti.",
    "en": "I know, sorry. When I got to the station, the train had already left."
   },
   {
    "who": "Adrien",
    "fr": "Tu n'avais pas vérifié l'horaire ?",
    "en": "Hadn't you checked the timetable?"
   },
   {
    "who": "Marinette",
    "fr": "Si, mais j'avais mal lu. Je pensais qu'il partait à neuf heures.",
    "en": "I had, but I'd read it wrong. I thought it left at nine."
   },
   {
    "who": "Adrien",
    "fr": "Et tu avais prévenu le chef ?",
    "en": "And had you told the boss?"
   },
   {
    "who": "Marinette",
    "fr": "Oui, je lui avais envoyé un message avant de monter dans le bus suivant.",
    "en": "Yes, I'd sent him a message before getting on the next bus."
   }
  ],
  "vocab": [
   {
    "fr": "le plus-que-parfait",
    "en": "pluperfect (past before a past)",
    "say": "luh plew-kuh-par-FEH",
    "cat": "Sounds & Spelling",
    "ex": "J'avais déjà mangé.",
    "exEn": "I had already eaten."
   },
   {
    "fr": "déjà",
    "en": "already",
    "say": "day-ZHAH",
    "cat": "Time & Days",
    "ex": "Il était déjà parti.",
    "exEn": "He had already left."
   },
   {
    "fr": "rater",
    "en": "to miss (a train, a chance)",
    "say": "rah-TAY",
    "cat": "Travel",
    "ex": "J'ai raté mon train.",
    "exEn": "I missed my train."
   },
   {
    "fr": "vérifier",
    "en": "to check",
    "say": "vay-ree-FYAY",
    "cat": "Common Verbs",
    "ex": "Tu avais vérifié l'horaire ?",
    "exEn": "Had you checked the timetable?"
   },
   {
    "fr": "l'horaire",
    "en": "timetable, schedule",
    "say": "loh-REHR",
    "cat": "Travel",
    "ex": "J'avais mal lu l'horaire.",
    "exEn": "I had misread the timetable."
   },
   {
    "fr": "prévenir",
    "en": "to warn, to inform",
    "say": "pray-vuh-NEER",
    "cat": "Common Verbs",
    "ex": "J'avais prévenu mon chef.",
    "exEn": "I had told my boss."
   },
   {
    "fr": "mal lire",
    "en": "to misread",
    "say": "mahl LEER",
    "cat": "Common Verbs",
    "ex": "J'avais mal lu.",
    "exEn": "I had misread it."
   },
   {
    "fr": "suivant / suivante",
    "en": "next, following",
    "say": "swee-VAHN",
    "cat": "Time & Days",
    "ex": "J'ai pris le bus suivant.",
    "exEn": "I took the next bus."
   },
   {
    "fr": "se rendre compte que",
    "en": "to realise that",
    "say": "suh RAHN-druh KOHNT kuh",
    "cat": "Everyday Expressions",
    "ex": "Je me suis rendu compte qu'il était tard.",
    "exEn": "I realised it was late."
   }
  ],
  "grammar": [
   {
    "title": "Forming the plus-que-parfait",
    "body": "Take the imparfait of avoir or être and add the past participle: j'avais mangé, tu avais fini, il était parti, nous étions arrivés, elles étaient sorties. Use être for the same verbs as in the passé composé (aller, venir, arriver, partir, sortir, naître…) and for reflexive verbs: je m'étais levé. The participle agrees as usual: elle était partie.",
    "examples": [
     {
      "fr": "Le train était déjà parti.",
      "en": "The train had already left."
     },
     {
      "fr": "J'avais mal lu l'horaire.",
      "en": "I had misread the timetable."
     }
    ]
   },
   {
    "title": "What it is used for",
    "body": "The plus-que-parfait places an action before another past action, which is in the passé composé or the imparfait: quand je suis arrivée, le train était parti (first the train left, then I arrived). It often explains a cause: j'étais en retard parce que j'avais raté le bus. English uses 'had' in the same cases.",
    "examples": [
     {
      "fr": "Quand je suis arrivée, il était parti.",
      "en": "When I arrived, he had left."
     },
     {
      "fr": "J'étais en retard parce que j'avais raté le bus.",
      "en": "I was late because I had missed the bus."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which is the plus-que-parfait of “il part”?",
    "options": [
     "il était parti",
     "il est parti",
     "il partait",
     "il serait parti"
    ],
    "answer": "il était parti",
    "explain": "Être (imparfait) + participle."
   },
   {
    "type": "fill",
    "q": "Complete: J'___ mal lu l'horaire. (I had)",
    "hint": "avoir, imparfait",
    "answer": "avais",
    "explain": "J'avais mal lu."
   },
   {
    "type": "mc",
    "q": "Which sentence says the train left first?",
    "options": [
     "Quand je suis arrivée, le train partait.",
     "Quand je suis arrivée, le train était parti.",
     "Quand j'étais arrivée, le train est parti.",
     "Quand je suis arrivée, le train partira."
    ],
    "answer": "Quand je suis arrivée, le train était parti.",
    "explain": "The earlier action uses the plus-que-parfait."
   },
   {
    "type": "mc",
    "q": "What does “rater un train” mean?",
    "options": [
     "to catch a train",
     "to take a train",
     "to miss a train",
     "to delay a train"
    ],
    "answer": "to miss a train",
    "explain": "Rater = miss."
   },
   {
    "type": "fill",
    "q": "Complete: Elle était ___ avant mon arrivée. (left, feminine)",
    "hint": "agreement",
    "answer": "partie",
    "explain": "Partie."
   }
  ]
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 3,
  "id": "turning-points",
  "title": "Turning Points",
  "fr": "Un tournant dans ma vie",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 1: Life Stories"
  ],
  "description": "Talk about big decisions and the moments that changed your life.",
  "objectives": [
   "Use c'est… que and c'est… qui to emphasise",
   "Talk about decisions with décider de, se décider à and hésiter à",
   "Use grâce à and à cause de for reasons",
   "Say what you would never have thought"
  ],
  "art": {
   "emoji": "🔀"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 4,
  "id": "writing-a-short-biography",
  "title": "Writing a Short Biography",
  "fr": "Écrire une biographie",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 1: Life Stories"
  ],
  "description": "Write a clear short biography of someone with narrative connectors.",
  "objectives": [
   "Use the passé composé and imparfait in third-person narration",
   "Use reflexive verbs in the passé composé",
   "Link a story with quelques années plus tard, finalement, entre-temps",
   "Describe important life stages"
  ],
  "art": {
   "emoji": "✍️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 5,
  "id": "how-things-have-changed",
  "title": "How Things Have Changed",
  "fr": "Tout a changé",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 2: Habits and Change"
  ],
  "description": "Describe changes over time in a place or a way of life.",
  "objectives": [
   "Use devenir and changer",
   "Use de plus en plus and de moins en moins",
   "Use autrefois, à l'époque and désormais",
   "Compare past and present"
  ],
  "art": {
   "emoji": "🏙️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 6,
  "id": "getting-used-to-it",
  "title": "Getting Used to It",
  "fr": "S'habituer à…",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 2: Habits and Change"
  ],
  "description": "Talk about adapting to something new with s'habituer, avoir l'habitude and verbs + à / de.",
  "objectives": [
   "Use s'habituer à, avoir l'habitude de and se mettre à",
   "Use commencer à, continuer à, arrêter de, essayer de",
   "Say peu à peu and petit à petit",
   "Describe how you adapt"
  ],
  "art": {
   "emoji": "🧭"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 7,
  "id": "new-habits",
  "title": "New Habits",
  "fr": "De nouvelles habitudes",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 2: Habits and Change"
  ],
  "description": "Explain what you changed and how long ago, with depuis que and ça fait… que.",
  "objectives": [
   "Use depuis que + indicative",
   "Use ça fait… que and il y a… que",
   "Say how a habit has changed your life",
   "Give advice about starting a habit"
  ],
  "art": {
   "emoji": "🌱"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 8,
  "id": "then-and-now",
  "title": "Then and Now",
  "fr": "Avant et maintenant",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 2: Habits and Change"
  ],
  "description": "Compare generations and ways of life with plus, moins and autant.",
  "objectives": [
   "Compare verbs with plus que, moins que and autant que",
   "Compare nouns with plus de, moins de and autant de",
   "Talk about generations",
   "Say à mon époque and de nos jours"
  ],
  "art": {
   "emoji": "👵"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 9,
  "id": "getting-along",
  "title": "Getting Along",
  "fr": "Bien s'entendre",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 3: Living Together"
  ],
  "description": "Talk about relationships and disagreements with reciprocal verbs.",
  "objectives": [
   "Use s'entendre bien / mal avec",
   "Use se disputer, se réconcilier, se parler, se voir",
   "Use reciprocal verbs in the passé composé",
   "Say l'un l'autre / les uns les autres"
  ],
  "art": {
   "emoji": "🤝"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 10,
  "id": "asking-a-favour",
  "title": "Asking a Favour",
  "fr": "Un petit service",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 3: Living Together"
  ],
  "description": "Ask for a favour politely and use two pronouns together.",
  "objectives": [
   "Ask Pourrais-tu me rendre un service ?",
   "Use Ça te dérange si… ? and Ça ne te dérange pas de… ?",
   "Use double pronouns: je te le prête, il me la donne",
   "Accept and refuse politely"
  ],
  "art": {
   "emoji": "🙏"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 11,
  "id": "sharing-a-flat",
  "title": "Sharing a Flat",
  "fr": "La colocation",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 3: Living Together"
  ],
  "description": "Agree on rules and duties in a shared flat using the subjunctive.",
  "objectives": [
   "Use il faut que + subjunctive",
   "Form the subjunctive of regular verbs and a few irregular ones",
   "Share duties with chacun son tour",
   "Negotiate rules politely"
  ],
  "art": {
   "emoji": "🏘️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 12,
  "id": "helping-each-other",
  "title": "Helping Each Other",
  "fr": "S'entraider",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 3: Living Together"
  ],
  "description": "Offer and ask for help, and replace à / de + something with y and en.",
  "objectives": [
   "Offer help with Je peux t'aider ? and Tu as besoin de quelque chose ?",
   "Use y and en as pronouns",
   "Use s'occuper de, penser à, compter sur",
   "Thank people for their help"
  ],
  "art": {
   "emoji": "🫶"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 13,
  "id": "dealing-with-administration",
  "title": "Dealing With Administration",
  "fr": "Les démarches administratives",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 4: Public Life and Services"
  ],
  "description": "Handle an administrative appointment and understand formal instructions.",
  "objectives": [
   "Understand and use formal vocabulary for documents and appointments",
   "Use veuillez + infinitive and je vous prie de",
   "Use il faut que + subjunctive for requirements",
   "Ask clearly what you need to provide"
  ],
  "art": {
   "emoji": "🏛️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 14,
  "id": "making-a-complaint",
  "title": "Making a Complaint",
  "fr": "Faire une réclamation",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 4: Public Life and Services"
  ],
  "description": "Complain politely about a product or a service and ask for a solution.",
  "objectives": [
   "Describe a problem with a purchase",
   "Use the passive: la commande n'a pas été livrée",
   "Ask for a refund or replacement with je souhaiterais",
   "Stay polite but firm"
  ],
  "art": {
   "emoji": "📦"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 15,
  "id": "reading-official-letters",
  "title": "Writing a Formal Letter",
  "fr": "Une lettre officielle",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 4: Public Life and Services"
  ],
  "description": "Write and understand a short formal letter or e-mail.",
  "objectives": [
   "Use the standard opening and closing formulas",
   "Use je me permets de, je vous serais reconnaissant de and ci-joint",
   "Structure a letter in three parts",
   "Use formal connectors"
  ],
  "art": {
   "emoji": "✉️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 16,
  "id": "reporting-a-problem-in-the-city",
  "title": "Reporting a Problem in the City",
  "fr": "Signaler un problème",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 4: Public Life and Services"
  ],
  "description": "Report a local problem and ask the authorities to act.",
  "objectives": [
   "Name common public problems",
   "Use il faudrait que + subjunctive",
   "Use passive and on to describe what should be done",
   "Write a short message to the town hall"
  ],
  "art": {
   "emoji": "🚧"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 17,
  "id": "books-and-films",
  "title": "Talking About Books and Films",
  "fr": "Un film dont on parle",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 5: Culture and Leisure"
  ],
  "description": "Talk about a film or a book and link ideas with qui, que, dont and où.",
  "objectives": [
   "Use qui and que to describe a film or book",
   "Use dont for something you talk about",
   "Use où for a place or a time",
   "Name film and book elements: scénario, personnage, intrigue"
  ],
  "art": {
   "emoji": "🎬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 18,
  "id": "recommending-and-reviewing",
  "title": "Recommending and Reviewing",
  "fr": "Je te le recommande",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 5: Culture and Leisure"
  ],
  "description": "Recommend something and write a short review with ce qui and ce que.",
  "objectives": [
   "Use je te conseille de, je te recommande, c'est à voir absolument",
   "Use ce qui, ce que and ce dont",
   "Give a balanced opinion with certes… mais",
   "Rate something"
  ],
  "art": {
   "emoji": "⭐"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 19,
  "id": "planning-an-outing",
  "title": "Planning an Outing",
  "fr": "Une sortie culturelle",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 5: Culture and Leisure"
  ],
  "description": "Ask for information about an exhibition or a concert, with indirect questions.",
  "objectives": [
   "Ask indirect questions: Je voudrais savoir si…, Pouvez-vous me dire quand…",
   "Use tarif réduit, visite guidée and réserver des places",
   "Understand opening hours",
   "Book tickets"
  ],
  "art": {
   "emoji": "🖼️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 20,
  "id": "passions-and-interests",
  "title": "Passions and Interests",
  "fr": "Mes passions",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 5: Culture and Leisure"
  ],
  "description": "Talk about what you are passionate about and how you got into it.",
  "objectives": [
   "Use s'intéresser à, être passionné de, se passionner pour",
   "Use depuis que and depuis + duration for interests",
   "Use à qui, avec qui, pour qui, chez qui",
   "Explain how you discovered something"
  ],
  "art": {
   "emoji": "🎨"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 21,
  "id": "everyday-ecology",
  "title": "Everyday Ecology",
  "fr": "Les gestes écologiques",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 6: Environment and Society"
  ],
  "description": "Talk about everyday environmental actions and give advice.",
  "objectives": [
   "Use trier, recycler, gaspiller, économiser",
   "Use pour que and afin que + subjunctive",
   "Use éviter de and penser à",
   "Compare habits"
  ],
  "art": {
   "emoji": "♻️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 22,
  "id": "causes-and-consequences",
  "title": "Causes and Consequences",
  "fr": "Cause et conséquence",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 6: Environment and Society"
  ],
  "description": "Explain why something happens and what follows, with a range of connectors.",
  "objectives": [
   "Use parce que, car, puisque, comme for causes",
   "Use donc, c'est pourquoi, si bien que, tellement… que for consequences",
   "Distinguish à cause de and grâce à",
   "Explain a local problem"
  ],
  "art": {
   "emoji": "⚖️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 23,
  "id": "taking-part-in-the-community",
  "title": "Taking Part in the Community",
  "fr": "S'engager",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 6: Environment and Society"
  ],
  "description": "Talk about volunteering and local associations and use demonstrative pronouns.",
  "objectives": [
   "Use bénévole, association, s'engager, organiser",
   "Use celui, celle, ceux, celles + qui / que / de",
   "Explain why you volunteer",
   "Invite others to take part"
  ],
  "art": {
   "emoji": "🤲"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 24,
  "id": "debating-a-local-project",
  "title": "Debating a Local Project",
  "fr": "Un projet pour le quartier",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 6: Environment and Society"
  ],
  "description": "Discuss a local project and give opinions with the subjunctive and concessions.",
  "objectives": [
   "Use je ne pense pas que + subjunctive",
   "Use bien que and même si",
   "Use je suis pour / contre",
   "Give pros and cons"
  ],
  "art": {
   "emoji": "🏗️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 25,
  "id": "online-life",
  "title": "Online Life",
  "fr": "La vie en ligne",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 7: Technology and Media"
  ],
  "description": "Talk about how you use the internet, apps and social media.",
  "objectives": [
   "Use se connecter, télécharger, mettre à jour, s'abonner",
   "Use passer du temps à + infinitive",
   "Talk about screen time and habits",
   "Compare online and offline life"
  ],
  "art": {
   "emoji": "💻"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 26,
  "id": "reported-speech",
  "title": "Reporting What Was Said",
  "fr": "Raconter ce qu'on a dit",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 7: Technology and Media"
  ],
  "description": "Report what someone said or asked, with the right tense changes.",
  "objectives": [
   "Use dire que, demander si, demander de",
   "Change the tense after a past reporting verb",
   "Change pronouns and time expressions",
   "Report orders and questions"
  ],
  "art": {
   "emoji": "🗣️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 27,
  "id": "fake-news-and-trust",
  "title": "Trusting Information",
  "fr": "Peut-on y croire ?",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 7: Technology and Media"
  ],
  "description": "Talk about how reliable information is and express doubt and probability.",
  "objectives": [
   "Use peut-être que, probablement, sans doute",
   "Use il se peut que, il est possible que, je doute que + subjunctive",
   "Ask about sources",
   "Express certainty and doubt"
  ],
  "art": {
   "emoji": "🧐"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 28,
  "id": "tech-support",
  "title": "Calling Tech Support",
  "fr": "Assistance technique",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 7: Technology and Media"
  ],
  "description": "Describe a technical problem and follow instructions from support.",
  "objectives": [
   "Describe what stopped working with ne… plus, ne… rien, ne… jamais, ne… personne",
   "Follow instructions with il faut que vous + subjunctive",
   "Use the imperative with pronouns",
   "Ask for help"
  ],
  "art": {
   "emoji": "🛠️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 29,
  "id": "a-professional-email",
  "title": "A Professional E-mail",
  "fr": "Un e-mail professionnel",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 8: Work and Careers"
  ],
  "description": "Write a clear professional e-mail with the right tone.",
  "objectives": [
   "Use suite à, je vous remercie de, n'hésitez pas à",
   "Structure a professional e-mail",
   "Use en pièce jointe and afin de",
   "Close politely"
  ],
  "art": {
   "emoji": "📧"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 30,
  "id": "leading-a-meeting",
  "title": "Leading a Meeting",
  "fr": "Diriger une réunion",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 8: Work and Careers"
  ],
  "description": "Open and run a short meeting with an agenda and proposals.",
  "objectives": [
   "Use l'ordre du jour, prendre la parole, passer au point suivant",
   "Propose with on pourrait + infinitive and je propose que + subjunctive",
   "Ask for opinions and agree or disagree",
   "Conclude a meeting"
  ],
  "art": {
   "emoji": "👥"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 31,
  "id": "deadlines-and-planning",
  "title": "Deadlines and Planning",
  "fr": "Les délais",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 8: Work and Careers"
  ],
  "description": "Talk about what will be done by a given time, with the futur antérieur.",
  "objectives": [
   "Form the futur antérieur",
   "Use quand, dès que and après que + futur antérieur",
   "Use d'ici + date and avant que",
   "Plan a project timeline"
  ],
  "art": {
   "emoji": "⏰"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 32,
  "id": "negotiating-conditions",
  "title": "Negotiating Conditions",
  "fr": "Négocier ses conditions",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 8: Work and Careers"
  ],
  "description": "Negotiate working conditions with conditional structures: au cas où, à moins que, sauf si.",
  "objectives": [
   "Use au cas où + conditionnel",
   "Use à moins que + subjunctive and sauf si + present",
   "Ask for flexible conditions",
   "Present your arguments politely"
  ],
  "art": {
   "emoji": "🤝"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 33,
  "id": "structuring-an-argument",
  "title": "Structuring an Argument",
  "fr": "Construire un argument",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 9: Debating Ideas"
  ],
  "description": "Organise an argument with clear steps and linking words.",
  "objectives": [
   "Use d'abord, ensuite, enfin to order points",
   "Use d'une part… d'autre part, non seulement… mais aussi",
   "Use en effet and c'est pourquoi",
   "Open and close an argument"
  ],
  "art": {
   "emoji": "🏗️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 34,
  "id": "giving-examples-and-evidence",
  "title": "Giving Examples and Evidence",
  "fr": "Illustrer ses idées",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 9: Debating Ideas"
  ],
  "description": "Support an argument with examples, figures and sources.",
  "objectives": [
   "Use par exemple, notamment, c'est le cas de",
   "Use selon une étude, d'après les chiffres",
   "Use ce qui montre que and il ressort que",
   "Introduce evidence clearly"
  ],
  "art": {
   "emoji": "📈"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 35,
  "id": "conceding-and-contrasting",
  "title": "Conceding and Contrasting",
  "fr": "Nuancer son avis",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 9: Debating Ideas"
  ],
  "description": "Concede a point and contrast ideas with alors que, tandis que, au contraire and pourtant.",
  "objectives": [
   "Use certes… mais, il est vrai que… mais",
   "Use alors que and tandis que for contrast",
   "Use au contraire, pourtant, cependant",
   "Use plutôt que and au lieu de"
  ],
  "art": {
   "emoji": "⚖️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 36,
  "id": "summing-up",
  "title": "Summing Up",
  "fr": "Conclure",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 9: Debating Ideas"
  ],
  "description": "Conclude a discussion clearly and make a recommendation.",
  "objectives": [
   "Use en résumé, pour conclure, en fin de compte",
   "Use il en résulte que, j'en conclus que",
   "Use il faudrait que + subjunctive for recommendations",
   "Summarise in one sentence"
  ],
  "art": {
   "emoji": "🧾"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 37,
  "id": "regrets-and-what-if",
  "title": "Regrets and What-Ifs",
  "fr": "Si j'avais su…",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 10: Looking Forward"
  ],
  "description": "Talk about regrets and unreal past situations with the past conditional.",
  "objectives": [
   "Form the conditionnel passé",
   "Say j'aurais dû, j'aurais voulu, j'aurais pu",
   "Use si + plus-que-parfait + conditionnel passé",
   "Talk about what might have been"
  ],
  "art": {
   "emoji": "🕰️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 38,
  "id": "wishes-and-hopes",
  "title": "Wishes and Hopes",
  "fr": "Souhaits et espoirs",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 10: Looking Forward"
  ],
  "description": "Express wishes and hopes with souhaiter que, espérer que and pourvu que.",
  "objectives": [
   "Use souhaiter que and j'aimerais que + subjunctive",
   "Use espérer que + indicative",
   "Use pourvu que + subjunctive",
   "Wish someone well"
  ],
  "art": {
   "emoji": "🌟"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 39,
  "id": "making-big-plans",
  "title": "Making Big Plans",
  "fr": "Mes grands projets",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 10: Looking Forward"
  ],
  "description": "Describe long-term plans and what will have happened by then.",
  "objectives": [
   "Combine futur simple, futur antérieur and conditionnel",
   "Use dans dix ans and d'ici là",
   "Describe plans and alternatives",
   "Use si tout se passe bien"
  ],
  "art": {
   "emoji": "🚀"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b1-unit-by-unit",
  "number": 40,
  "id": "looking-back-on-b1",
  "title": "Looking Back on B1",
  "fr": "Bilan du niveau B1",
  "type": "Short dialogue",
  "level": "Intermediate",
  "minutes": 10,
  "topics": [
   "B1 Unit by Unit",
   "Unit 10: Looking Forward"
  ],
  "description": "Review everything you have learned at B1 and tell your own story using all the tenses.",
  "objectives": [
   "Combine past, present, future, conditional and subjunctive in one story",
   "Say what you have learned",
   "Use ce que j'ai appris, ce dont je suis fier",
   "Congratulate and say goodbye"
  ],
  "art": {
   "emoji": "🎓"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 1,
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ud-01-living-abroad-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ud-01-living-abroad-v2.thumbnail.png",
   "vtt": "assets/video/ud-01-living-abroad-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🌍"
  },
  "topics": [
   "B2 Unit by Unit",
   "Unit 1: Perspectives"
  ],
  "id": "living-abroad",
  "title": "Living Abroad",
  "fr": "Vivre à l'étranger",
  "description": "Describe the experience of living in another country and your feelings about it.",
  "objectives": [
   "Use the past subjunctive: bien que j'aie vécu, je suis content que tu sois venu",
   "Express emotions with je suis ravi que, je regrette que, il est dommage que",
   "Use plus… plus… and d'autant plus que",
   "Talk about culture shock and adaptation"
  ],
  "intro": "Adrien comes back from six months in Montréal and tells Marinette about the experience.",
  "dialogue": [
   {
    "scene": "After six months in Québec"
   },
   {
    "who": "Marinette",
    "fr": "Alors, ce séjour à Montréal ? Je suis ravie que tu aies pu partir si longtemps.",
    "en": "So, that stay in Montréal? I'm delighted you were able to go for so long."
   },
   {
    "who": "Adrien",
    "fr": "Bien que je parle la langue, j'ai subi un vrai choc culturel au début.",
    "en": "Although I speak the language, I experienced real culture shock at first."
   },
   {
    "who": "Marinette",
    "fr": "Pourtant, le français est le même, non ?",
    "en": "But the French is the same, isn't it?"
   },
   {
    "who": "Adrien",
    "fr": "Pas tout à fait. Plus je restais, plus je découvrais des expressions que je ne connaissais pas. C'était d'autant plus déroutant que tout le monde parlait vite.",
    "en": "Not quite. The longer I stayed, the more expressions I discovered that I didn't know. It was all the more confusing as everyone spoke fast."
   },
   {
    "who": "Marinette",
    "fr": "Tu as eu le mal du pays ?",
    "en": "Did you get homesick?"
   },
   {
    "who": "Adrien",
    "fr": "Parfois. Il est dommage que je n'aie pas pu rentrer pour les fêtes, mais je me suis fait de vrais amis. Je ne regrette pas d'être parti.",
    "en": "Sometimes. It's a pity I couldn't come home for the holidays, but I made real friends. I don't regret having gone."
   }
  ],
  "vocab": [
   {
    "fr": "le choc culturel",
    "en": "culture shock",
    "say": "luh SHOHK kewl-tew-REHL",
    "cat": "Everyday Expressions",
    "ex": "J'ai eu un choc culturel.",
    "exEn": "I experienced culture shock."
   },
   {
    "fr": "le dépaysement",
    "en": "disorientation, change of scenery",
    "say": "luh day-pay-eez-MAHN",
    "cat": "Everyday Expressions",
    "ex": "Le dépaysement est total.",
    "exEn": "The change of scenery is total."
   },
   {
    "fr": "le mal du pays",
    "en": "homesickness",
    "say": "luh MAHL dew pay-EE",
    "cat": "Everyday Expressions",
    "ex": "Il a le mal du pays.",
    "exEn": "He's homesick."
   },
   {
    "fr": "s'adapter à",
    "en": "to adapt to",
    "say": "sah-dahp-TAY ah",
    "cat": "Common Verbs",
    "ex": "Je m'adapte à la vie ici.",
    "exEn": "I'm adapting to life here."
   },
   {
    "fr": "s'intégrer",
    "en": "to integrate, fit in",
    "say": "san-tay-GRAY",
    "cat": "Common Verbs",
    "ex": "Il s'est bien intégré.",
    "exEn": "He's integrated well."
   },
   {
    "fr": "déroutant / déroutante",
    "en": "confusing, disorienting",
    "say": "day-roo-TAHN",
    "cat": "Everyday Expressions",
    "ex": "L'accent était déroutant.",
    "exEn": "The accent was disorienting."
   },
   {
    "fr": "le séjour",
    "en": "stay",
    "say": "luh say-ZHOOR",
    "cat": "Travel",
    "ex": "Ce séjour était enrichissant.",
    "exEn": "This stay was enriching."
   },
   {
    "fr": "enrichissant / enrichissante",
    "en": "enriching",
    "say": "ahn-ree-shee-SAHN",
    "cat": "Everyday Expressions",
    "ex": "C'est une expérience enrichissante.",
    "exEn": "It's an enriching experience."
   },
   {
    "fr": "d'autant plus que",
    "en": "all the more so as",
    "say": "doh-tahn PLEW kuh",
    "cat": "Everyday Expressions",
    "ex": "C'était d'autant plus dur que j'étais seul.",
    "exEn": "It was all the harder as I was alone."
   }
  ],
  "grammar": [
   {
    "title": "The past subjunctive",
    "body": "Form it with the subjunctive of avoir or être + the past participle: que j'aie vécu, que tu aies pu, qu'il soit parti, que nous soyons arrivés. Use it when the action in the subordinate clause happened before the main verb: je suis ravi que tu aies pu partir; il est dommage que je n'aie pas pu rentrer; bien que j'aie vécu là-bas pendant deux ans. Emotions (je suis ravi que, je regrette que, il est dommage que, je suis surpris que) take the subjunctive.",
    "examples": [
     {
      "fr": "Je suis ravie que tu aies pu partir.",
      "en": "I'm delighted you were able to go."
     },
     {
      "fr": "Bien qu'il soit parti jeune, il s'est adapté.",
      "en": "Although he left young, he adapted."
     }
    ]
   },
   {
    "title": "Proportion: plus… plus…",
    "body": "Plus… plus… (and moins… moins…, plus… moins…) links two changes that grow together: plus je restais, plus je découvrais des expressions. D'autant plus que gives a reason that reinforces what you say: c'était d'autant plus déroutant que tout le monde parlait vite. Use the same tense in both halves.",
    "examples": [
     {
      "fr": "Plus je restais, plus je m'adaptais.",
      "en": "The longer I stayed, the more I adapted."
     },
     {
      "fr": "C'était d'autant plus dur que j'étais seul.",
      "en": "It was all the harder as I was alone."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which is the past subjunctive of “je pars”?",
    "options": [
     "que je parte",
     "que je sois parti",
     "que je suis parti",
     "que je serais parti"
    ],
    "answer": "que je sois parti",
    "explain": "Subjunctive of être + participle."
   },
   {
    "type": "fill",
    "q": "Complete: Je suis ravi que tu ___ pu partir. (could have, past subjunctive)",
    "hint": "avoir, subjunctive",
    "answer": "aies",
    "explain": "Que tu aies pu."
   },
   {
    "type": "mc",
    "q": "What does “plus je restais, plus je découvrais” express?",
    "options": [
     "a comparison of two places",
     "a past habit only",
     "two changes growing together",
     "a condition"
    ],
    "answer": "two changes growing together",
    "explain": "Plus… plus… = the more… the more."
   },
   {
    "type": "mc",
    "q": "What does “d'autant plus que” mean?",
    "options": [
     "although",
     "unless",
     "instead of",
     "all the more so as"
    ],
    "answer": "all the more so as",
    "explain": "Reinforces a reason."
   },
   {
    "type": "fill",
    "q": "Complete: Il est dommage que je n'___ pas pu rentrer. (subjunctive of avoir)",
    "hint": "past subjunctive",
    "answer": "aie",
    "explain": "N'aie pas pu."
   }
  ]
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 2,
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "video": {
   "src": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ud-02-stereotypes-and-identity-v2.mp4",
   "poster": "https://sabaghanbarlo-hash.github.io/tiny-grammar-videos/videos/ud-02-stereotypes-and-identity-v2.thumbnail.png",
   "vtt": "assets/video/ud-02-stereotypes-and-identity-v2.vtt",
   "uploaded": "2026-12-30",
   "note": "Animated lesson with Marinette and Adrien: the rules explained in English, the conversation and a quiz."
  },
  "instagram": "",
  "art": {
   "emoji": "🎭"
  },
  "topics": [
   "B2 Unit by Unit",
   "Unit 1: Perspectives"
  ],
  "id": "stereotypes-and-identity",
  "title": "Stereotypes and Identity",
  "fr": "Les clichés",
  "description": "Generalise with nuance and talk about stereotypes about nationalities and groups.",
  "objectives": [
   "Use avoir tendance à, en général, dans l'ensemble",
   "Use certains… d'autres…, la plupart, nombre de",
   "Use aucun(e), chacun(e), plusieurs, quelques",
   "Say il ne faut pas généraliser"
  ],
  "intro": "Adrien and Marinette discuss stereotypes about French people that Adrien heard in Montréal.",
  "dialogue": [
   {
    "scene": "Clichés and reality"
   },
   {
    "who": "Marinette",
    "fr": "Qu'est-ce que les gens disent sur les Français, là-bas ?",
    "en": "What do people say about the French over there?"
   },
   {
    "who": "Adrien",
    "fr": "Ils pensent que nous râlons tout le temps et que nous mangeons tous du fromage à chaque repas.",
    "en": "They think we complain all the time and that we all eat cheese at every meal."
   },
   {
    "who": "Marinette",
    "fr": "En général, on a tendance à exagérer. Certains Français râlent beaucoup, d'autres pas du tout.",
    "en": "Generally, people tend to exaggerate. Some French people complain a lot, others not at all."
   },
   {
    "who": "Adrien",
    "fr": "Exactement. Aucun peuple ne correspond entièrement à son cliché. Il ne faut pas généraliser.",
    "en": "Exactly. No people fully matches its cliché. You mustn't generalise."
   },
   {
    "who": "Marinette",
    "fr": "Pourtant, plusieurs études montrent que chacun a des habitudes liées à sa culture.",
    "en": "Yet several studies show that everyone has habits linked to their culture."
   },
   {
    "who": "Adrien",
    "fr": "Dans l'ensemble, c'est vrai, mais la plupart des gens sont bien plus nuancés qu'on ne le dit.",
    "en": "On the whole that's true, but most people are far more nuanced than people say."
   }
  ],
  "vocab": [
   {
    "fr": "le cliché",
    "en": "cliché, stereotype",
    "say": "luh klee-SHAY",
    "cat": "Everyday Expressions",
    "ex": "C'est un cliché sur les Français.",
    "exEn": "That's a cliché about the French."
   },
   {
    "fr": "le préjugé",
    "en": "prejudice",
    "say": "luh pray-zhew-ZHAY",
    "cat": "Everyday Expressions",
    "ex": "Il faut combattre les préjugés.",
    "exEn": "We must fight prejudice."
   },
   {
    "fr": "généraliser",
    "en": "to generalise",
    "say": "zhay-nay-rah-lee-ZAY",
    "cat": "Common Verbs",
    "ex": "Il ne faut pas généraliser.",
    "exEn": "You mustn't generalise."
   },
   {
    "fr": "avoir tendance à",
    "en": "to tend to",
    "say": "ah-VWAHR tahn-DAHNSS ah",
    "cat": "Everyday Expressions",
    "ex": "On a tendance à exagérer.",
    "exEn": "People tend to exaggerate."
   },
   {
    "fr": "dans l'ensemble",
    "en": "on the whole",
    "say": "dahn lahn-SAHN-bluh",
    "cat": "Everyday Expressions",
    "ex": "Dans l'ensemble, c'est vrai.",
    "exEn": "On the whole, it's true."
   },
   {
    "fr": "nuancé / nuancée",
    "en": "nuanced",
    "say": "new-ahn-SAY",
    "cat": "Everyday Expressions",
    "ex": "Son avis est nuancé.",
    "exEn": "His opinion is nuanced."
   },
   {
    "fr": "râler",
    "en": "to grumble, to complain",
    "say": "rah-LAY",
    "cat": "Common Verbs",
    "ex": "Les gens râlent beaucoup.",
    "exEn": "People grumble a lot."
   },
   {
    "fr": "aucun / aucune",
    "en": "no, not any",
    "say": "oh-KUHN",
    "cat": "Everyday Expressions",
    "ex": "Aucun peuple n'est identique.",
    "exEn": "No people is identical."
   },
   {
    "fr": "chacun / chacune",
    "en": "each one, everyone",
    "say": "shah-KUHN",
    "cat": "Everyday Expressions",
    "ex": "Chacun a ses habitudes.",
    "exEn": "Everyone has their habits."
   }
  ],
  "grammar": [
   {
    "title": "Generalising with nuance",
    "body": "To avoid absolute statements, use avoir tendance à + infinitive (on a tendance à exagérer), en général, dans l'ensemble, souvent, la plupart des (la plupart des gens sont nuancés), nombre de (nombre de Français râlent). Contrast groups with certains… d'autres… (certains râlent, d'autres pas). Correct yourself with pas toujours, pas forcément, loin de là. Say il ne faut pas généraliser.",
    "examples": [
     {
      "fr": "On a tendance à exagérer.",
      "en": "People tend to exaggerate."
     },
     {
      "fr": "Certains râlent, d'autres pas du tout.",
      "en": "Some complain, others not at all."
     }
    ]
   },
   {
    "title": "Indefinite adjectives and pronouns",
    "body": "Aucun(e) ne + verb: aucun peuple ne correspond à son cliché. Chacun(e) (each one): chacun a ses habitudes. Plusieurs (several) and quelques (a few) are always plural: plusieurs études montrent que… Certains / certaines (some): certains pensent que… Tout le monde (everyone) takes a singular verb: tout le monde parle vite. Personne ne and rien ne work like aucun ne.",
    "examples": [
     {
      "fr": "Aucun peuple ne correspond à son cliché.",
      "en": "No people matches its cliché."
     },
     {
      "fr": "Plusieurs études montrent que c'est vrai.",
      "en": "Several studies show it's true."
     }
    ]
   }
  ],
  "quiz": [
   {
    "type": "mc",
    "q": "Which phrase softens a generalisation?",
    "options": [
     "avoir tendance à",
     "il est certain que",
     "tout le monde",
     "à coup sûr"
    ],
    "answer": "avoir tendance à",
    "explain": "Avoir tendance à = to tend to."
   },
   {
    "type": "fill",
    "q": "Complete: ___ peuple ne correspond entièrement à son cliché. (no)",
    "hint": "indefinite adjective",
    "answer": "Aucun",
    "explain": "Aucun."
   },
   {
    "type": "mc",
    "q": "Which is correct?",
    "options": [
     "Chacun ont ses habitudes.",
     "Chacun a ses habitudes.",
     "Chaque ont ses habitudes.",
     "Chacun avons ses habitudes."
    ],
    "answer": "Chacun a ses habitudes.",
    "explain": "Chacun takes a singular verb."
   },
   {
    "type": "mc",
    "q": "What does “dans l'ensemble” mean?",
    "options": [
     "all together, in a group",
     "in the set",
     "on the whole",
     "all the time"
    ],
    "answer": "on the whole",
    "explain": "Dans l'ensemble = overall."
   },
   {
    "type": "fill",
    "q": "Complete: Il ne faut pas ___ . (generalise)",
    "hint": "verb",
    "answer": "généraliser",
    "explain": "Généraliser."
   }
  ]
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 3,
  "id": "first-impressions",
  "title": "First Impressions",
  "fr": "Les premières impressions",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 1: Perspectives"
  ],
  "description": "Talk about impressions and how they changed, with sembler, paraître and avoir l'impression que.",
  "objectives": [
   "Use il me semble que + indicative and il semble que + subjunctive",
   "Use avoir l'impression que, paraître, sembler",
   "Use au premier abord… en réalité…",
   "Say when you were wrong"
  ],
  "art": {
   "emoji": "👀"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 4,
  "id": "telling-an-anecdote",
  "title": "Telling an Anecdote",
  "fr": "Raconter une anecdote",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 1: Perspectives"
  ],
  "description": "Tell a lively story and recognise the passé simple in written narratives.",
  "objectives": [
   "Use à peine… que, aussitôt, tout à coup",
   "Use il m'est arrivé de + infinitive",
   "Recognise the passé simple in written stories",
   "Keep a listener interested with tenses and connectors"
  ],
  "art": {
   "emoji": "📚"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 5,
  "id": "how-we-learn",
  "title": "How We Learn",
  "fr": "Comment apprend-on ?",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 2: Education and Learning"
  ],
  "description": "Discuss learning methods and memory with compound relative pronouns.",
  "objectives": [
   "Use lequel, laquelle, lesquels, auquel, duquel after prepositions",
   "Use ce à quoi, ce dont, ce par quoi",
   "Talk about memory and methods",
   "Explain what works for you"
  ],
  "art": {
   "emoji": "🧠"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 6,
  "id": "schools-and-methods",
  "title": "Schools and Methods",
  "fr": "Systèmes scolaires",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 2: Education and Learning"
  ],
  "description": "Compare education systems and teaching methods with nuanced connectors.",
  "objectives": [
   "Use quant à, en ce qui concerne, par rapport à",
   "Use tandis que, alors que, contrairement à, à l'inverse",
   "Use autant… autant…",
   "Compare two systems"
  ],
  "art": {
   "emoji": "🏫"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 7,
  "id": "lifelong-learning",
  "title": "Lifelong Learning",
  "fr": "Se former tout au long de la vie",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 2: Education and Learning"
  ],
  "description": "Talk about retraining and continuing education, with participles.",
  "objectives": [
   "Use the present participle and the gérondif correctly",
   "Use ayant + past participle for an earlier action",
   "Talk about retraining and skills",
   "Describe a career change"
  ],
  "art": {
   "emoji": "🔄"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 8,
  "id": "exams-and-stress",
  "title": "Exams and Stress",
  "fr": "Examens et stress",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 2: Education and Learning"
  ],
  "description": "Talk about pressure, results and how to cope, with avoir beau, quoique and de peur que.",
  "objectives": [
   "Use avoir beau + infinitive",
   "Use quoique and bien que with the subjunctive",
   "Use de peur de / de peur que, de crainte que",
   "Use il n'empêche que"
  ],
  "art": {
   "emoji": "📝"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 9,
  "id": "reading-the-press",
  "title": "Reading the Press",
  "fr": "La presse écrite",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 3: Media and Information"
  ],
  "description": "Read and discuss newspaper articles, and use nominalisation.",
  "objectives": [
   "Name the parts of an article: la une, le titre, le chapeau, la rubrique",
   "Turn verbs into nouns: augmenter → l'augmentation",
   "Read headlines written in a nominal style",
   "Summarise an article in your own words"
  ],
  "art": {
   "emoji": "📰"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 10,
  "id": "analysing-an-article",
  "title": "Analysing an Article",
  "fr": "Analyser un article",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 3: Media and Information"
  ],
  "description": "Identify an author's position and arguments, and use reporting verbs and the journalistic conditional.",
  "objectives": [
   "Use reporting verbs: affirmer, soutenir, prétendre, estimer, souligner",
   "Use the conditional to report unconfirmed information",
   "Identify arguments and counter-arguments",
   "Summarise an author's position"
  ],
  "art": {
   "emoji": "🔍"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 11,
  "id": "bias-and-objectivity",
  "title": "Bias and Objectivity",
  "fr": "Objectivité et parti pris",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 3: Media and Information"
  ],
  "description": "Discuss how reliable and balanced a source is, and use concessive structures.",
  "objectives": [
   "Use biaisé, partial, objectif, nuancer",
   "Use pourtant, néanmoins, toutefois, en dépit de",
   "Use qu'il s'agisse de… ou de…, quoi qu'il en soit",
   "Judge the quality of a source"
  ],
  "art": {
   "emoji": "⚖️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 12,
  "id": "social-media-and-influence",
  "title": "Social Media and Influence",
  "fr": "Réseaux sociaux et influence",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 3: Media and Information"
  ],
  "description": "Discuss social media and influence with the causative faire and laisser + infinitive.",
  "objectives": [
   "Use faire + infinitive (faire réagir, faire connaître)",
   "Use laisser + infinitive and se faire + infinitive",
   "Use il est probable que + indicative and il se peut que + subjunctive",
   "Talk about virality and influence"
  ],
  "art": {
   "emoji": "📱"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 13,
  "id": "consumer-rights",
  "title": "Consumer Rights",
  "fr": "Les droits du consommateur",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 4: Rules and Rights"
  ],
  "description": "Talk about warranties, refunds and your rights as a buyer.",
  "objectives": [
   "Use avoir le droit de, être en droit de, être tenu de",
   "Use dans le cas où + conditional and sous réserve que",
   "Talk about warranty and returns",
   "Assert your rights politely and firmly"
  ],
  "art": {
   "emoji": "🛒"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 14,
  "id": "reading-a-contract",
  "title": "Reading a Contract",
  "fr": "Lire un contrat",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 4: Rules and Rights"
  ],
  "description": "Understand the main clauses of a lease and use legal register.",
  "objectives": [
   "Understand legal vocabulary: le bail, la clause, résilier, le préavis",
   "Use le locataire s'engage à + infinitive",
   "Use sauf disposition contraire and the formal register",
   "Ask about clauses before signing"
  ],
  "art": {
   "emoji": "📜"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 15,
  "id": "disputes-and-mediation",
  "title": "Disputes and Mediation",
  "fr": "Régler un différend",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 4: Rules and Rights"
  ],
  "description": "Negotiate a settlement and find a compromise.",
  "objectives": [
   "Use à l'amiable, un compromis, faire des concessions",
   "Use quitte à + infinitive and quitte à ce que + subjunctive",
   "Use à condition de, pourvu que, à moins que",
   "Propose a solution diplomatically"
  ],
  "art": {
   "emoji": "🕊️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 16,
  "id": "rights-at-work",
  "title": "Rights at Work",
  "fr": "Droits et devoirs au travail",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 4: Rules and Rights"
  ],
  "description": "Talk about employment rights, notice and obligations.",
  "objectives": [
   "Use avoir droit à, être en droit de, être tenu de in a work context",
   "Talk about notice, leave and resignation",
   "Use il est nécessaire que + subjunctive",
   "Explain what an employer may or may not do"
  ],
  "art": {
   "emoji": "👔"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 17,
  "id": "scientific-progress",
  "title": "Scientific Progress",
  "fr": "Les avancées scientifiques",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 5: Science and Innovation"
  ],
  "description": "Talk about discoveries and research results with advanced passive structures.",
  "objectives": [
   "Use il a été démontré que, il a été prouvé que",
   "Use s'avérer + adjective",
   "Use grâce aux progrès de",
   "Talk about research and discoveries"
  ],
  "art": {
   "emoji": "🔬"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 18,
  "id": "ethics-of-technology",
  "title": "The Ethics of Technology",
  "fr": "Les enjeux éthiques",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 5: Science and Innovation"
  ],
  "description": "Discuss the benefits and risks of technology with subjunctive conjunctions.",
  "objectives": [
   "Use sans que, avant que, jusqu'à ce que, pour que + subjunctive",
   "Use l'enjeu, le risque, le bénéfice, encadrer, réglementer",
   "Present both sides of a debate",
   "Make recommendations"
  ],
  "art": {
   "emoji": "🤖"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 19,
  "id": "explaining-a-process",
  "title": "Explaining How Something Works",
  "fr": "Comment ça marche ?",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 5: Science and Innovation"
  ],
  "description": "Explain a mechanism or process clearly.",
  "objectives": [
   "Use consister à / en, permettre de, il s'agit de",
   "Use ce qui permet de, grâce auquel, au moyen de",
   "Describe stages in order",
   "Explain cause and effect in a process"
  ],
  "art": {
   "emoji": "⚙️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 20,
  "id": "presenting-results",
  "title": "Presenting Results",
  "fr": "Présenter des résultats",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 5: Science and Innovation"
  ],
  "description": "Describe data and trends in a short presentation.",
  "objectives": [
   "Describe change with augmenter de, passer de… à…, atteindre, rester stable",
   "Use comme le montre, ainsi que, de même que",
   "Use plus… que prévu, moins… qu'attendu",
   "Structure a short presentation"
  ],
  "art": {
   "emoji": "📊"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 21,
  "id": "reading-a-novel-extract",
  "title": "Reading a Novel Extract",
  "fr": "Lire un extrait de roman",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 6: Arts and Culture"
  ],
  "description": "Analyse a short literary extract: narrator, point of view, imagery.",
  "objectives": [
   "Use le narrateur, le point de vue, la métaphore, le champ lexical",
   "Use comme si + imperfect",
   "Recognise literary tenses",
   "Comment on style and atmosphere"
  ],
  "art": {
   "emoji": "📖"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 22,
  "id": "reviewing-an-exhibition",
  "title": "Reviewing an Exhibition",
  "fr": "Critiquer une exposition",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 6: Arts and Culture"
  ],
  "description": "Write and say an informed opinion on an art exhibition with emphatic structures.",
  "objectives": [
   "Use c'est… qui / que, ce qui… c'est…, ce que… c'est…",
   "Use évoquer, susciter, dégager, faire penser à",
   "Describe style, themes and impact",
   "Give a balanced critique"
  ],
  "art": {
   "emoji": "🖼️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 23,
  "id": "music-and-emotion",
  "title": "Music and Emotion",
  "fr": "La musique et les émotions",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 6: Arts and Culture"
  ],
  "description": "Describe music and the feelings it gives you.",
  "objectives": [
   "Use mélodie, paroles, rythme, ambiance and adjectives like entraînant, bouleversant",
   "Use donner envie de, faire + infinitive (faire danser, faire pleurer)",
   "Use rappeler, faire penser à, ressembler à",
   "Express strong feelings with nuance"
  ],
  "art": {
   "emoji": "🎶"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 24,
  "id": "cultural-heritage",
  "title": "Cultural Heritage",
  "fr": "Le patrimoine",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 6: Arts and Culture"
  ],
  "description": "Talk about monuments, restoration and the transmission of heritage.",
  "objectives": [
   "Use faire l'objet de, dater de, être classé",
   "Use participe présent datant de",
   "Use il convient de, il importe que + subjunctive",
   "Discuss why heritage matters"
  ],
  "art": {
   "emoji": "🏛️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 25,
  "id": "the-economy-in-the-news",
  "title": "The Economy in the News",
  "fr": "L'économie dans l'actualité",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 7: Economy and Consumption"
  ],
  "description": "Talk about economic news and explain causes and effects with precision.",
  "objectives": [
   "Use le pouvoir d'achat, l'inflation, la croissance, le taux",
   "Use provoquer, entraîner, résulter de, découler de, être dû à",
   "Use en raison de, du fait de, faute de",
   "Explain causes and consequences"
  ],
  "art": {
   "emoji": "📉"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 26,
  "id": "responsible-consumption",
  "title": "Responsible Consumption",
  "fr": "Consommer autrement",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 7: Economy and Consumption"
  ],
  "description": "Discuss responsible and sustainable consumption and compare options.",
  "objectives": [
   "Use mieux vaut + infinitive (que de), il vaut mieux que + subjunctive",
   "Use plutôt que de, au lieu de",
   "Talk about seconde main, circuit court, durable, label",
   "Argue for lasting choices"
  ],
  "art": {
   "emoji": "🛍️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 27,
  "id": "personal-finances",
  "title": "Personal Finances",
  "fr": "Gérer son budget",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 7: Economy and Consumption"
  ],
  "description": "Talk about budgeting, saving and borrowing with hypothetical structures.",
  "objectives": [
   "Use épargner, emprunter, rembourser, le taux d'intérêt",
   "Use à supposer que, en admettant que, au cas où, dans l'hypothèse où",
   "Compare scenarios with si + imparfait and the conditional",
   "Discuss a budget plan"
  ],
  "art": {
   "emoji": "💶"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 28,
  "id": "advertising-and-persuasion",
  "title": "Advertising and Persuasion",
  "fr": "Publicité et persuasion",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 7: Economy and Consumption"
  ],
  "description": "Analyse how advertising persuades and use structures of consequence and purpose.",
  "objectives": [
   "Use inciter à, pousser à, séduire, cibler",
   "Use faire en sorte que + subjunctive",
   "Use tellement… que, tant de… que, de façon à ce que",
   "Analyse a slogan"
  ],
  "art": {
   "emoji": "📢"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 29,
  "id": "public-health-debates",
  "title": "Public Health Debates",
  "fr": "La santé publique",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 8: Health and Well-being"
  ],
  "description": "Discuss prevention and public health policy with le fait que + subjunctive.",
  "objectives": [
   "Use la prévention, le dépistage, l'espérance de vie, une campagne",
   "Use le fait que + subjunctive",
   "Use il vaut mieux prévenir que guérir",
   "Argue a position on public policy"
  ],
  "art": {
   "emoji": "🏥"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 30,
  "id": "stress-and-overwork",
  "title": "Stress and Overwork",
  "fr": "Surmenage et burn-out",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 8: Health and Well-being"
  ],
  "description": "Talk about work pressure and how to take a step back.",
  "objectives": [
   "Use le surmenage, l'épuisement, la charge de travail, prendre du recul",
   "Use au point de + infinitive / au point que + indicative",
   "Use tellement… que, à force de",
   "Offer supportive advice"
  ],
  "art": {
   "emoji": "😮‍💨"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 31,
  "id": "sleep-and-routines",
  "title": "Sleep and Routines",
  "fr": "Sommeil et rythme de vie",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 8: Health and Well-being"
  ],
  "description": "Discuss sleep habits and healthy routines with impersonal recommendations.",
  "objectives": [
   "Use il est recommandé de, il est conseillé de, il est préférable de",
   "Use ne… que, seulement, uniquement",
   "Talk about sleep, rhythm and recovery",
   "Give general health advice"
  ],
  "art": {
   "emoji": "😴"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 32,
  "id": "supporting-someone",
  "title": "Supporting Someone",
  "fr": "Être là pour quelqu'un",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 8: Health and Well-being"
  ],
  "description": "Offer support to a friend who is going through a difficult time, with emotions and the subjunctive.",
  "objectives": [
   "Use se confier, soutenir, être à l'écoute, prendre soin de soi",
   "Use avoir besoin que + subjunctive, je voudrais que",
   "Express feelings with je suis touché que, ça me soulage que",
   "Offer reassurance without giving false promises"
  ],
  "art": {
   "emoji": "🤲"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 33,
  "id": "leading-a-team",
  "title": "Leading a Team",
  "fr": "Diriger une équipe",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 9: Work and Management"
  ],
  "description": "Talk about leadership, delegation and motivation.",
  "objectives": [
   "Use veiller à ce que + subjunctive and s'assurer que",
   "Use déléguer, motiver, fixer des objectifs, évaluer",
   "Use chacun d'entre eux, quiconque",
   "Describe a leadership style"
  ],
  "art": {
   "emoji": "🧭"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 34,
  "id": "writing-a-report",
  "title": "Writing a Report",
  "fr": "Rédiger un rapport",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 9: Work and Management"
  ],
  "description": "Structure and write a clear professional report with formal connectors.",
  "objectives": [
   "Use constat, analyse, recommandations as structure",
   "Use en outre, par ailleurs, ainsi, par conséquent",
   "Use il ressort de… que, force est de constater que",
   "Write a short formal synthesis"
  ],
  "art": {
   "emoji": "📑"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 35,
  "id": "handling-conflict-at-work",
  "title": "Handling Conflict at Work",
  "fr": "Gérer un désaccord",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 9: Work and Management"
  ],
  "description": "Manage a tense conversation with a colleague diplomatically.",
  "objectives": [
   "Use reprocher à quelqu'un de + infinitive",
   "Use regretter que + subjunctive / regretter de + infinitive",
   "Use tenir compte de, prendre en compte",
   "Use s'excuser de, être à l'origine de"
  ],
  "art": {
   "emoji": "🗣️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 36,
  "id": "recruiting-and-interviews",
  "title": "Recruiting and Interviews",
  "fr": "Recruter",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 9: Work and Management"
  ],
  "description": "Talk about hiring from the recruiter's and the candidate's side.",
  "objectives": [
   "Use recruiter, candidat, poste à pourvoir, valoriser",
   "Use dès lors que, à mesure que, à partir du moment où",
   "Use si + plus-que-parfait + conditionnel passé in interviews",
   "Justify a choice"
  ],
  "art": {
   "emoji": "🤝"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 37,
  "id": "register-and-tone",
  "title": "Register and Tone",
  "fr": "Les registres de langue",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 10: Nuance and Style"
  ],
  "description": "Recognise and switch between formal, standard and informal French.",
  "objectives": [
   "Distinguish registre soutenu, courant and familier",
   "Use inversion and cela / ça, ne dropping",
   "Rephrase a message for different readers",
   "Choose vocabulary that fits the situation"
  ],
  "art": {
   "emoji": "🎚️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 38,
  "id": "idioms-and-expressions",
  "title": "Idioms and Expressions",
  "fr": "Expressions imagées",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 10: Nuance and Style"
  ],
  "description": "Understand and use common French idioms in context.",
  "objectives": [
   "Use idioms such as avoir le cafard, coûter les yeux de la tête, poser un lapin",
   "Understand the literal and the figurative meaning",
   "Use similes with comme",
   "Choose the right idiom for the situation"
  ],
  "art": {
   "emoji": "🗯️"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 39,
  "id": "humour-and-irony",
  "title": "Humour and Irony",
  "fr": "Humour et ironie",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 10: Nuance and Style"
  ],
  "description": "Understand irony, understatement and wordplay in conversation.",
  "objectives": [
   "Use litotes: ce n'est pas mauvais, ce n'est pas sans intérêt",
   "Use il n'est pas rare que + subjunctive",
   "Recognise irony, understatement and double meanings",
   "Play with words and puns"
  ],
  "art": {
   "emoji": "😏"
  },
  "instagram": "",
  "video": null,
  "premium": true
 },
 {
  "course": "tiny-b2-unit-by-unit",
  "number": 40,
  "id": "looking-back-on-b2",
  "title": "Looking Back on B2",
  "fr": "Bilan du niveau B2",
  "type": "Short dialogue",
  "level": "Upper-intermediate",
  "minutes": 11,
  "topics": [
   "B2 Unit by Unit",
   "Unit 10: Nuance and Style"
  ],
  "description": "Review everything you have learned at B2 and tell your own story with nuance and style.",
  "objectives": [
   "Combine subjunctive, relative pronouns, participles and concessive structures",
   "Express nuanced opinions",
   "Say what you have learned and what you want to improve",
   "Congratulate and look ahead to C1"
  ],
  "art": {
   "emoji": "🎓"
  },
  "instagram": "",
  "video": null,
  "premium": true
 }
];
