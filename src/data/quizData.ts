export type CityId =
  | "rome"
  | "florence"
  | "venice"
  | "naples"
  | "milan"
  | "amalfi"
  | "cinque-terre"
  | "siena"
  | "bologna"
  | "verona"
  | "palermo"
  | "lake-como"
  | "turin"
  | "capri"
  | "matera";

export interface Answer {
  text: string;
  emoji: string;
  scores: Partial<Record<CityId, number>>;
}

export interface Question {
  id: number;
  question: string;
  subtitle: string;
  answers: Answer[];
}

export interface CityResult {
  id: CityId;
  name: string;
  tagline: string;
  description: string;
  showcaseDescription: string;
  funFacts: string[];
  highlights: string[];
  emoji: string;
  gradient: string;
  imageUrl: string;
  images: { url: string; caption: string }[];
  region: string;
  bestTime: string;
  mapPosition: { x: number; y: number };
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Pick your ideal weekend vibe",
    subtitle: "No wrong answers here!",
    answers: [
      {
        text: "Exploring ancient ruins",
        emoji: "🏛️",
        scores: { rome: 3, naples: 1, matera: 2 },
      },
      {
        text: "Wandering through art galleries",
        emoji: "🎨",
        scores: { florence: 3, milan: 1, turin: 1 },
      },
      {
        text: "Cruising along the water",
        emoji: "🚣",
        scores: { venice: 3, "lake-como": 2, capri: 1 },
      },
      {
        text: "Shopping at designer boutiques",
        emoji: "🛍️",
        scores: { milan: 3, florence: 1, capri: 1 },
      },
    ],
  },
  {
    id: 2,
    question: "What's your dream Italian meal?",
    subtitle: "Mangia, mangia!",
    answers: [
      {
        text: "Wood-fired pizza on a street corner",
        emoji: "🍕",
        scores: { naples: 3, rome: 1, palermo: 1 },
      },
      {
        text: "Fresh seafood by the water",
        emoji: "🦐",
        scores: { amalfi: 2, venice: 1, "cinque-terre": 2, capri: 2 },
      },
      {
        text: "A perfectly cooked bistecca",
        emoji: "🥩",
        scores: { florence: 3, bologna: 1, turin: 1 },
      },
      {
        text: "Handmade pasta with a secret recipe",
        emoji: "🍝",
        scores: { bologna: 3, rome: 1, siena: 1 },
      },
    ],
  },
  {
    id: 3,
    question: "It's May in Italy — what are you doing?",
    subtitle: "Spring is in full bloom!",
    answers: [
      {
        text: "Hiking coastal trails with wildflowers",
        emoji: "🌺",
        scores: { "cinque-terre": 3, amalfi: 2, capri: 1 },
      },
      {
        text: "Sipping wine in a sunny piazza",
        emoji: "🍷",
        scores: { siena: 3, florence: 1, verona: 1 },
      },
      {
        text: "Swimming in crystal-clear coves",
        emoji: "🏊",
        scores: { capri: 3, amalfi: 1, palermo: 2 },
      },
      {
        text: "Exploring before the summer crowds hit",
        emoji: "🧭",
        scores: { matera: 3, bologna: 2, turin: 1 },
      },
    ],
  },
  {
    id: 4,
    question: "How do you explore a new city?",
    subtitle: "Everyone's got a style!",
    answers: [
      {
        text: "Get lost in the backstreets",
        emoji: "🗺️",
        scores: { venice: 3, matera: 2, naples: 1 },
      },
      {
        text: "Hit every museum and landmark",
        emoji: "🏛️",
        scores: { rome: 2, florence: 2, turin: 2 },
      },
      {
        text: "Find the best cafés and people-watch",
        emoji: "☕",
        scores: { milan: 2, bologna: 2, verona: 2 },
      },
      {
        text: "Head straight for the coastline",
        emoji: "🏖️",
        scores: { amalfi: 2, "cinque-terre": 2, capri: 2, palermo: 1 },
      },
    ],
  },
  {
    id: 5,
    question: "Pick a drink to sip al fresco",
    subtitle: "Cin cin! 🥂",
    answers: [
      {
        text: "Espresso — short and strong",
        emoji: "☕",
        scores: { naples: 3, turin: 2, rome: 1 },
      },
      {
        text: "Aperol Spritz — bubbly vibes",
        emoji: "🍹",
        scores: { venice: 3, "lake-como": 1, verona: 1 },
      },
      {
        text: "Chianti — a classic red wine",
        emoji: "🍷",
        scores: { florence: 2, siena: 3, bologna: 1 },
      },
      {
        text: "Limoncello — sweet and zesty",
        emoji: "🍋",
        scores: { amalfi: 2, capri: 3, palermo: 1 },
      },
    ],
  },
  {
    id: 6,
    question: "What sounds most romantic?",
    subtitle: "Italy IS the land of love...",
    answers: [
      {
        text: "Sunset over ancient rooftops",
        emoji: "🌅",
        scores: { rome: 2, matera: 3, siena: 1 },
      },
      {
        text: "A moonlit boat ride on canals",
        emoji: "🌙",
        scores: { venice: 3, "lake-como": 2 },
      },
      {
        text: "A serenade beneath a balcony",
        emoji: "🎵",
        scores: { verona: 3, naples: 1, palermo: 1 },
      },
      {
        text: "Cliffside dinner over the sea",
        emoji: "🌊",
        scores: { amalfi: 2, capri: 2, "cinque-terre": 2 },
      },
    ],
  },
  {
    id: 7,
    question: "Who's taller than you?",
    subtitle: "Think carefully...",
    answers: [
      {
        text: "Shaun",
        emoji: "📏",
        scores: {},
      },
      {
        text: "Shauuuuun",
        emoji: "🦒",
        scores: {},
      },
      {
        text: "The one and only Shaun",
        emoji: "👑",
        scores: {},
      },
      {
        text: "Obviously Shaun",
        emoji: "🏔️",
        scores: {},
      },
    ],
  },
  {
    id: 8,
    question: "Pick a color palette",
    subtitle: "Trust your gut!",
    answers: [
      {
        text: "Warm terracotta & gold",
        emoji: "🟠",
        scores: { rome: 2, siena: 3, matera: 2 },
      },
      {
        text: "Ocean blues & white",
        emoji: "🔵",
        scores: { amalfi: 2, capri: 2, "cinque-terre": 1, "lake-como": 1 },
      },
      {
        text: "Deep reds & olive green",
        emoji: "🟤",
        scores: { florence: 2, bologna: 2, verona: 1, palermo: 1 },
      },
      {
        text: "Sleek black & silver",
        emoji: "⚫",
        scores: { milan: 3, turin: 3 },
      },
    ],
  },
  {
    id: 9,
    question: "What type of photo would you post?",
    subtitle: "For the 'gram!",
    answers: [
      {
        text: "Colorful houses on a cliff",
        emoji: "📸",
        scores: { "cinque-terre": 3, amalfi: 2, matera: 1 },
      },
      {
        text: "Me with a gelato at a fountain",
        emoji: "🍦",
        scores: { rome: 3, florence: 1, verona: 1 },
      },
      {
        text: "A sleek rooftop bar at night",
        emoji: "🌃",
        scores: { milan: 3, turin: 1, naples: 1 },
      },
      {
        text: "A rustic vineyard at golden hour",
        emoji: "🍇",
        scores: { siena: 3, bologna: 1, "lake-como": 1 },
      },
    ],
  },
  {
    id: 10,
    question: "Pick a fun activity for the day",
    subtitle: "What's on the itinerary?",
    answers: [
      {
        text: "Hiking a scenic trail",
        emoji: "🥾",
        scores: { "cinque-terre": 3, "lake-como": 2, amalfi: 1 },
      },
      {
        text: "Taking a cooking class",
        emoji: "👨‍🍳",
        scores: { bologna: 3, naples: 1, palermo: 2 },
      },
      {
        text: "Visiting a palace or castle",
        emoji: "🏰",
        scores: { turin: 3, verona: 2, palermo: 1 },
      },
      {
        text: "Exploring caves or underground sites",
        emoji: "🕳️",
        scores: { matera: 3, naples: 2, capri: 1 },
      },
    ],
  },
  {
    id: 11,
    question: "What kind of traveler are you?",
    subtitle: "Be honest!",
    answers: [
      {
        text: "The culture buff — history is everything",
        emoji: "📚",
        scores: { rome: 2, florence: 2, palermo: 2, matera: 1 },
      },
      {
        text: "The foodie — eat first, sightsee later",
        emoji: "🤤",
        scores: { bologna: 3, naples: 2, palermo: 1 },
      },
      {
        text: "The romantic — love is in the air",
        emoji: "💕",
        scores: { venice: 2, verona: 3, "lake-como": 2 },
      },
      {
        text: "The adventurer — off the beaten path",
        emoji: "🧭",
        scores: { matera: 2, "cinque-terre": 2, capri: 1, siena: 1 },
      },
    ],
  },
  {
    id: 12,
    question: "Pick your gelato flavor",
    subtitle: "This says a LOT about you...",
    answers: [
      {
        text: "Pistachio — nutty and classic",
        emoji: "🟢",
        scores: { palermo: 3, naples: 1, rome: 1 },
      },
      {
        text: "Stracciatella — simple perfection",
        emoji: "🍦",
        scores: { florence: 2, bologna: 2, milan: 1 },
      },
      {
        text: "Lemon sorbet — fresh and zingy",
        emoji: "🍋",
        scores: { capri: 3, amalfi: 2, "cinque-terre": 1 },
      },
      {
        text: "Gianduja — chocolate hazelnut heaven",
        emoji: "🍫",
        scores: { turin: 3, "lake-como": 1, verona: 1 },
      },
    ],
  },
  {
    id: 13,
    question: "What's your ideal evening in Italy?",
    subtitle: "The night is young!",
    answers: [
      {
        text: "Open-air opera under the stars",
        emoji: "🎭",
        scores: { verona: 3, milan: 2, rome: 1 },
      },
      {
        text: "A long dinner that lasts til midnight",
        emoji: "🕯️",
        scores: { bologna: 2, florence: 2, siena: 2 },
      },
      {
        text: "Watching the sunset from a cliff",
        emoji: "🌅",
        scores: { amalfi: 2, matera: 2, "cinque-terre": 2 },
      },
      {
        text: "Bar-hopping through lively streets",
        emoji: "🍸",
        scores: { naples: 2, palermo: 2, turin: 1, milan: 1 },
      },
    ],
  },
  {
    id: 14,
    question: "Pick a street food snack",
    subtitle: "You're starving and walking around...",
    answers: [
      {
        text: "Arancini — crispy fried rice balls",
        emoji: "🍙",
        scores: { palermo: 3, naples: 2, rome: 1 },
      },
      {
        text: "Focaccia — warm and oily and perfect",
        emoji: "🫓",
        scores: { "cinque-terre": 3, bologna: 1, milan: 1 },
      },
      {
        text: "Supplì — gooey mozzarella inside",
        emoji: "🧀",
        scores: { rome: 3, naples: 1, florence: 1 },
      },
      {
        text: "Tramezzino — a fancy little sandwich",
        emoji: "🥪",
        scores: { venice: 3, turin: 2, "lake-como": 1 },
      },
    ],
  },
  {
    id: 15,
    question: "What would make your trip unforgettable?",
    subtitle: "Dream big!",
    answers: [
      {
        text: "Stumbling on a hidden local festival",
        emoji: "🎉",
        scores: { siena: 3, naples: 2, palermo: 1 },
      },
      {
        text: "A private boat ride at golden hour",
        emoji: "⛵",
        scores: { capri: 3, "lake-como": 2, venice: 1 },
      },
      {
        text: "Finding a tiny family-run restaurant",
        emoji: "🏠",
        scores: { bologna: 2, matera: 2, "cinque-terre": 2 },
      },
      {
        text: "Standing where legends stood centuries ago",
        emoji: "⭐",
        scores: { rome: 3, florence: 2, verona: 1 },
      },
    ],
  },
  {
    id: 16,
    question: "What kind of shopping are you doing?",
    subtitle: "Treat yourself!",
    answers: [
      {
        text: "High-end fashion and designer labels",
        emoji: "👗",
        scores: { milan: 3, capri: 2, florence: 1 },
      },
      {
        text: "Local leather goods and handmade crafts",
        emoji: "👜",
        scores: { florence: 3, venice: 1, siena: 1 },
      },
      {
        text: "Vintage finds and antique markets",
        emoji: "🪞",
        scores: { turin: 3, rome: 2, bologna: 1 },
      },
      {
        text: "Local food products — olive oil, spices, wine",
        emoji: "🫒",
        scores: { bologna: 2, palermo: 2, siena: 2, amalfi: 1 },
      },
    ],
  },
  {
    id: 17,
    question: "Pick a cultural experience",
    subtitle: "Feed your soul!",
    answers: [
      {
        text: "Standing in front of a Michelangelo masterpiece",
        emoji: "🖼️",
        scores: { rome: 2, florence: 3, milan: 1 },
      },
      {
        text: "Watching glassblowing by a master artisan",
        emoji: "🔥",
        scores: { venice: 3, naples: 1, matera: 1 },
      },
      {
        text: "Attending an outdoor opera or concert",
        emoji: "🎶",
        scores: { verona: 3, milan: 2, naples: 1 },
      },
      {
        text: "Exploring ancient cave churches and frescoes",
        emoji: "⛪",
        scores: { matera: 3, palermo: 2, rome: 1 },
      },
    ],
  },
  {
    id: 18,
    question: "What type of art moves you most?",
    subtitle: "Everyone has a taste...",
    answers: [
      {
        text: "Renaissance paintings and sculptures",
        emoji: "🎨",
        scores: { florence: 3, rome: 2, siena: 1 },
      },
      {
        text: "Modern design and architecture",
        emoji: "🏗️",
        scores: { milan: 3, turin: 2, bologna: 1 },
      },
      {
        text: "Byzantine mosaics and ancient crafts",
        emoji: "✨",
        scores: { palermo: 3, venice: 2, matera: 1 },
      },
      {
        text: "Natural beauty IS the art — cliffs, seas, sunsets",
        emoji: "🌊",
        scores: { amalfi: 2, "cinque-terre": 2, capri: 2, "lake-como": 1 },
      },
    ],
  },
  {
    id: 19,
    question: "You're at a market — what catches your eye?",
    subtitle: "So many stalls, so little time...",
    answers: [
      {
        text: "Hand-painted ceramics and tiles",
        emoji: "🏺",
        scores: { amalfi: 3, palermo: 2, siena: 1 },
      },
      {
        text: "Handmade Venetian masks",
        emoji: "🎭",
        scores: { venice: 3, verona: 1, florence: 1 },
      },
      {
        text: "Truffle oil, aged cheese, cured meats",
        emoji: "🧀",
        scores: { bologna: 3, turin: 2, siena: 1 },
      },
      {
        text: "Lemon soaps, perfumes, and limoncello",
        emoji: "🍋",
        scores: { capri: 3, amalfi: 2, "cinque-terre": 1 },
      },
    ],
  },
  {
    id: 20,
    question: "Pick a museum or attraction vibe",
    subtitle: "Where are you spending the afternoon?",
    answers: [
      {
        text: "A world-famous gallery with jaw-dropping art",
        emoji: "🖼️",
        scores: { florence: 3, rome: 2, milan: 1 },
      },
      {
        text: "An open-air archaeological site",
        emoji: "🏺",
        scores: { rome: 2, naples: 3, matera: 2 },
      },
      {
        text: "A quirky local museum with a cool story",
        emoji: "🔍",
        scores: { turin: 3, bologna: 2, verona: 1 },
      },
      {
        text: "Skip the museum — I'll explore the town itself",
        emoji: "🚶",
        scores: { "cinque-terre": 2, venice: 2, "lake-como": 2, capri: 1 },
      },
    ],
  },
  {
    id: 21,
    question: "How do you feel about crowds?",
    subtitle: "It's May — tourist season is warming up!",
    answers: [
      {
        text: "Bring it on — I love the buzz",
        emoji: "🎊",
        scores: { rome: 2, venice: 2, naples: 2, milan: 1 },
      },
      {
        text: "I'll deal with them for the right spot",
        emoji: "🤷",
        scores: { florence: 2, amalfi: 2, capri: 1, verona: 1 },
      },
      {
        text: "I'd rather find the hidden gems",
        emoji: "🤫",
        scores: { matera: 3, bologna: 2, siena: 1, turin: 1 },
      },
      {
        text: "Total peace and quiet, please",
        emoji: "🧘",
        scores: { "lake-como": 3, "cinque-terre": 2, palermo: 1 },
      },
    ],
  },
  {
    id: 22,
    question: "Last one — pick a vibe for the whole trip",
    subtitle: "Go with your heart!",
    answers: [
      {
        text: "Slow living, long lunches, no rush",
        emoji: "🐌",
        scores: { siena: 2, "lake-como": 2, amalfi: 2, matera: 1 },
      },
      {
        text: "Non-stop adventure, see everything",
        emoji: "🚀",
        scores: { rome: 2, naples: 2, palermo: 1, florence: 1 },
      },
      {
        text: "Romantic and dreamy from start to finish",
        emoji: "💫",
        scores: { venice: 2, verona: 2, capri: 2, "lake-como": 1 },
      },
      {
        text: "Eat my way through the entire country",
        emoji: "🍽️",
        scores: { bologna: 3, naples: 2, turin: 1, palermo: 1 },
      },
    ],
  },
  {
    id: 23,
    question: "Who's the best?",
    subtitle: "Choose wisely...",
    answers: [
      {
        text: "Heavenly Demon King",
        emoji: "😈",
        scores: {},
      },
      {
        text: "HeWhoGetsHisAssSlapped",
        emoji: "👋",
        scores: {},
      },
      {
        text: "CasualFeetEnthoonoist28",
        emoji: "🦶",
        scores: {},
      },
      {
        text: "Shaunieboy",
        emoji: "👑",
        scores: {},
      },
    ],
  },
];

export const cityResults: Record<CityId, CityResult> = {
  rome: {
    id: "rome",
    name: "Rome",
    tagline: "The Eternal City awaits you!",
    description:
      "You're drawn to history, grandeur, and the thrill of walking where emperors once stood. Rome's layered past and vibrant present are calling your name.",
    showcaseDescription:
      "Rome, Italy's capital, is a sprawling cosmopolitan city with nearly 3,000 years of globally influential art, architecture, and culture on display. Ancient ruins such as the Forum and the Colosseum evoke the power of the former Roman Empire. Vatican City, headquarters of the Roman Catholic Church, has St. Peter's Basilica and the Vatican Museums, which house masterpieces such as Michelangelo's Sistine Chapel frescoes.",
    funFacts: [
      "Rome has more fountains than any other city in the world",
      "The Colosseum could hold up to 80,000 spectators",
      "Romans throw €1.5 million into the Trevi Fountain each year",
    ],
    highlights: ["Colosseum", "Vatican Museums", "Trevi Fountain", "Pantheon", "Roman Forum"],
    emoji: "🏛️",
    gradient: "from-amber-500 to-orange-600",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80", caption: "The Colosseum at golden hour" },
      { url: "https://images.unsplash.com/photo-1525874684015-58379d421a52?w=800&q=80", caption: "Trevi Fountain" },
      { url: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=800&q=80", caption: "The Roman Forum" },
      { url: "https://images.unsplash.com/photo-1555992828-ca4dbe41d294?w=800&q=80", caption: "St. Peter's Basilica at sunset" },
    ],
    region: "Lazio",
    bestTime: "April - June, September - October",
    mapPosition: { x: 53, y: 62 },
  },
  florence: {
    id: "florence",
    name: "Florence",
    tagline: "Where art meets the soul!",
    description:
      "You have an eye for beauty and a taste for the finer things. Florence's Renaissance treasures, rolling hills, and incredible food are your perfect match.",
    showcaseDescription:
      "Florence, capital of Italy's Tuscany region, is home to many masterpieces of Renaissance art and architecture. One of its most iconic sights is the Duomo, a cathedral with a terracotta-tiled dome engineered by Brunelleschi and a bell tower by Giotto. The Galleria dell'Accademia displays Michelangelo's David. The Uffizi Gallery exhibits Botticelli's Birth of Venus and da Vinci's Annunciation.",
    funFacts: [
      "Florence was the birthplace of the Renaissance",
      "The Duomo took 140 years to complete",
      "Gelato was invented here in the 16th century",
    ],
    highlights: ["Uffizi Gallery", "Duomo", "Ponte Vecchio", "Palazzo Pitti", "Piazzale Michelangelo"],
    emoji: "🎨",
    gradient: "from-rose-500 to-red-700",
    imageUrl: "https://images.unsplash.com/photo-1543429776-2782f8f0e98b?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1543429776-2782f8f0e98b?w=800&q=80", caption: "Florence Cathedral (Duomo)" },
      { url: "https://images.unsplash.com/photo-1541370976299-4d24ebbc9077?w=800&q=80", caption: "Ponte Vecchio over the Arno" },
      { url: "https://images.unsplash.com/photo-1476362174823-3a23f4aa6d76?w=800&q=80", caption: "View from Piazzale Michelangelo" },
      { url: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800&q=80", caption: "Tuscan countryside near Florence" },
    ],
    region: "Tuscany",
    bestTime: "April - June, September - October",
    mapPosition: { x: 46, y: 50 },
  },
  venice: {
    id: "venice",
    name: "Venice",
    tagline: "A floating dream come true!",
    description:
      "You're a romantic at heart who loves mystery and magic. Venice's winding canals, hidden squares, and timeless charm were made for someone like you.",
    showcaseDescription:
      "Venice, the capital of northern Italy's Veneto region, is built on more than 100 small islands in a lagoon in the Adriatic Sea. It has no roads, just canals — including the Grand Canal thoroughfare — lined with Renaissance and Gothic palaces. The central square, Piazza San Marco, contains St. Mark's Basilica, which is tiled with Byzantine mosaics, and the Campanile bell tower.",
    funFacts: [
      "Venice is built on 118 small islands",
      "There are over 400 bridges connecting the islands",
      "The city sinks about 1-2mm every year",
    ],
    highlights: ["Grand Canal", "St. Mark's Basilica", "Rialto Bridge", "Doge's Palace", "Murano Island"],
    emoji: "🚣",
    gradient: "from-blue-400 to-indigo-600",
    imageUrl: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80", caption: "Grand Canal at dusk" },
      { url: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=800&q=80", caption: "Gondolas along the canal" },
      { url: "https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?w=800&q=80", caption: "St. Mark's Square" },
      { url: "https://images.unsplash.com/photo-1559311745-1ef2b3038a1c?w=800&q=80", caption: "Colorful Burano island" },
    ],
    region: "Veneto",
    bestTime: "April - June, September - November",
    mapPosition: { x: 52, y: 28 },
  },
  naples: {
    id: "naples",
    name: "Naples",
    tagline: "Raw, real, and unforgettable!",
    description:
      "You love energy, authenticity, and bold flavors. Naples will hit you with its chaotic charm, world-class pizza, and a spirit that's impossible to resist.",
    showcaseDescription:
      "Naples, a city in southern Italy, sits on the Bay of Naples. Nearby is Mount Vesuvius, the still-active volcano that destroyed nearby Roman town Pompeii. Dating to the 2nd millennium B.C., Naples has centuries of important art and architecture. The city's cathedral, the Duomo di San Gennaro, is filled with Renaissance and Baroque frescoes. It's also famous for being the birthplace of pizza.",
    funFacts: [
      "Naples is the birthplace of pizza",
      "It sits in the shadow of Mount Vesuvius",
      "The city has an entire underground ancient Greek city beneath it",
    ],
    highlights: ["Pompeii", "Naples Underground", "Spaccanapoli", "Castel dell'Ovo", "National Archaeological Museum"],
    emoji: "🍕",
    gradient: "from-red-500 to-yellow-500",
    imageUrl: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80", caption: "Naples waterfront with Vesuvius" },
      { url: "https://images.unsplash.com/photo-1515859005217-8a1f08870f59?w=800&q=80", caption: "Spaccanapoli street life" },
      { url: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=800&q=80", caption: "Ruins of Pompeii" },
      { url: "https://images.unsplash.com/photo-1562281302-809108fd533c?w=800&q=80", caption: "Authentic Neapolitan pizza" },
    ],
    region: "Campania",
    bestTime: "April - June, September - October",
    mapPosition: { x: 57, y: 72 },
  },
  milan: {
    id: "milan",
    name: "Milan",
    tagline: "Style, culture, sophistication!",
    description:
      "You appreciate design, innovation, and a touch of luxury. Milan's fashion scene, cutting-edge culture, and cosmopolitan energy are right up your alley.",
    showcaseDescription:
      "Milan, a metropolis in Italy's northern Lombardy region, is a global capital of fashion and design. Home to the national stock exchange, it's a financial hub also known for its high-end restaurants and shops. The Gothic Duomo di Milano cathedral and the Santa Maria delle Grazie convent, housing Leonardo da Vinci's mural The Last Supper, testify to centuries of art and culture.",
    funFacts: [
      "Milan is home to da Vinci's 'The Last Supper'",
      "La Scala is one of the world's most famous opera houses",
      "Milan Fashion Week draws 30,000+ visitors twice a year",
    ],
    highlights: ["Duomo di Milano", "The Last Supper", "Galleria Vittorio Emanuele II", "La Scala", "Navigli District"],
    emoji: "🛍️",
    gradient: "from-gray-700 to-zinc-900",
    imageUrl: "https://images.unsplash.com/photo-1520440229-6469a149ac59?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1520440229-6469a149ac59?w=800&q=80", caption: "Milan Cathedral (Duomo)" },
      { url: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=800&q=80", caption: "Galleria Vittorio Emanuele II" },
      { url: "https://images.unsplash.com/photo-1610016302534-6f67f1c968d8?w=800&q=80", caption: "Navigli canal district at night" },
      { url: "https://images.unsplash.com/photo-1594156596782-656c93e4d504?w=800&q=80", caption: "Modern Milan skyline" },
    ],
    region: "Lombardy",
    bestTime: "April - June, September - October",
    mapPosition: { x: 36, y: 24 },
  },
  amalfi: {
    id: "amalfi",
    name: "Amalfi Coast",
    tagline: "Paradise on the cliffs!",
    description:
      "You crave beauty, relaxation, and breathtaking views. The Amalfi Coast's pastel villages, crystal-clear waters, and lemon groves are your happy place.",
    showcaseDescription:
      "The Amalfi Coast is a 50-kilometer stretch of coastline along the southern edge of Italy's Sorrentine Peninsula, in the Campania region. A UNESCO World Heritage Site, it's known for its sheer cliffs, dramatic coastline dotted with pastel-colored fishing villages, and lush gardens with Mediterranean vegetation. The town of Positano is a picture-perfect cascade of peach and pink houses tumbling down to the sea.",
    funFacts: [
      "The Amalfi Coast is a UNESCO World Heritage Site",
      "Positano was a poor fishing village until the 1950s",
      "The region produces the famous Sfusato Amalfitano lemons",
    ],
    highlights: ["Positano", "Ravello Gardens", "Path of the Gods", "Amalfi Cathedral", "Emerald Grotto"],
    emoji: "🍋",
    gradient: "from-cyan-400 to-blue-500",
    imageUrl: "https://images.unsplash.com/photo-1534008897995-27a23e859048?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1534008897995-27a23e859048?w=800&q=80", caption: "Positano cliffside village" },
      { url: "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=800&q=80", caption: "Amalfi Coast road views" },
      { url: "https://images.unsplash.com/photo-1612698093158-e07ac200d44e?w=800&q=80", caption: "Ravello gardens overlooking the sea" },
      { url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80", caption: "Lemon groves of the coast" },
    ],
    region: "Campania",
    bestTime: "May - September",
    mapPosition: { x: 59, y: 75 },
  },
  "cinque-terre": {
    id: "cinque-terre",
    name: "Cinque Terre",
    tagline: "Five villages, one unforgettable coast!",
    description:
      "You love colorful scenery, coastal hikes, and authentic small-town charm. Cinque Terre's dramatic cliffs and vibrant villages are your perfect escape.",
    showcaseDescription:
      "Cinque Terre is a string of five centuries-old seaside villages on the rugged Italian Riviera coastline. In each of the five towns — Monterosso al Mare, Vernazza, Corniglia, Manarola, and Riomaggiore — colorful houses and vineyards cling to steep terraces, harbors are filled with fishing boats, and trattorias turn out fresh seafood specialties alongside local Sciacchetrà wine.",
    funFacts: [
      "The five villages are connected by a famous hiking trail",
      "Cars are banned in most of Cinque Terre",
      "The terraced vineyards date back over 1,000 years",
    ],
    highlights: ["Vernazza Harbor", "Blue Trail Hike", "Manarola at Sunset", "Monterosso Beach", "Local Pesto"],
    emoji: "🏘️",
    gradient: "from-yellow-400 to-pink-500",
    imageUrl: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?w=800&q=80", caption: "Manarola at sunset" },
      { url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80", caption: "Vernazza harbor from above" },
      { url: "https://images.unsplash.com/photo-1569880153113-76d33abc369d?w=800&q=80", caption: "Colorful houses of Riomaggiore" },
      { url: "https://images.unsplash.com/photo-1548872204-5f69ad7f3acf?w=800&q=80", caption: "Hiking the Blue Trail" },
    ],
    region: "Liguria",
    bestTime: "April - June, September - October",
    mapPosition: { x: 33, y: 38 },
  },
  siena: {
    id: "siena",
    name: "Siena",
    tagline: "Medieval magic in the heart of Tuscany!",
    description:
      "You appreciate tradition, local culture, and timeless beauty. Siena's medieval streets, wine country, and passionate spirit will steal your heart.",
    showcaseDescription:
      "Siena, a city in central Tuscany, is distinguished by its medieval brick buildings. The fan-shaped central square, Piazza del Campo, is the site of the Palio, a famous biannual horse race held each summer. Siena's 13th-century Duomo, built in the Italian Romanesque-Gothic style, features a striking striped marble exterior and an elaborate interior filled with masterworks of art.",
    funFacts: [
      "The Palio horse race has been held since 1644",
      "Siena's historic center is a UNESCO World Heritage Site",
      "The city's contrade (districts) have their own flags, songs, and rivalries",
    ],
    highlights: ["Piazza del Campo", "Siena Cathedral", "Torre del Mangia", "Tuscan Wine Tours", "Palazzo Pubblico"],
    emoji: "🏰",
    gradient: "from-amber-600 to-red-800",
    imageUrl: "https://images.unsplash.com/photo-1539998073005-2e5a8015a0f0?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1539998073005-2e5a8015a0f0?w=800&q=80", caption: "Piazza del Campo" },
      { url: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80", caption: "Siena Cathedral exterior" },
      { url: "https://images.unsplash.com/photo-1534445867742-43195f401b6c?w=800&q=80", caption: "Tuscan rolling hills" },
      { url: "https://images.unsplash.com/photo-1551106652-a5bcf0b6703d?w=800&q=80", caption: "Medieval streets of Siena" },
    ],
    region: "Tuscany",
    bestTime: "May - October",
    mapPosition: { x: 44, y: 52 },
  },
  bologna: {
    id: "bologna",
    name: "Bologna",
    tagline: "Italy's delicious hidden gem!",
    description:
      "You're a true foodie who values authenticity over hype. Bologna's incredible cuisine, lively piazzas, and student energy make it irresistible.",
    showcaseDescription:
      "Bologna is the lively, historic capital of the Emilia-Romagna region in northern Italy. Its Piazza Maggiore is a sprawling plaza lined with arched colonnades, cafés, and medieval and Renaissance structures. Known as 'La Grassa' (the fat one) for its rich cuisine, Bologna is the birthplace of bolognese sauce, tortellini, and mortadella.",
    funFacts: [
      "Bologna is nicknamed 'La Grassa' (The Fat One) for its food",
      "It has the oldest university in the world (founded 1088)",
      "The city has over 40km of covered porticoes",
    ],
    highlights: ["Piazza Maggiore", "Two Towers", "Quadrilatero Market", "Bolognese Cooking Classes", "Porticoes Walk"],
    emoji: "🍝",
    gradient: "from-orange-500 to-red-600",
    imageUrl: "https://images.unsplash.com/photo-1568111561564-08726a1563e1?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1568111561564-08726a1563e1?w=800&q=80", caption: "Piazza Maggiore" },
      { url: "https://images.unsplash.com/photo-1558015276-1a4746abfc4d?w=800&q=80", caption: "Bologna's famous porticoes" },
      { url: "https://images.unsplash.com/photo-1567608346657-0a3239ba2fa5?w=800&q=80", caption: "The Two Towers (Due Torri)" },
      { url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80", caption: "Fresh pasta at the market" },
    ],
    region: "Emilia-Romagna",
    bestTime: "April - June, September - November",
    mapPosition: { x: 46, y: 40 },
  },
  verona: {
    id: "verona",
    name: "Verona",
    tagline: "The city of love and legends!",
    description:
      "You're a hopeless romantic who loves stories, atmosphere, and charm. Verona's Shakespearean heritage and intimate beauty are made for you.",
    showcaseDescription:
      "Verona is a city in northern Italy's Veneto region, best known as the setting of Shakespeare's Romeo and Juliet. With its old town and elegant bridges, it's a romantic destination where ancient Roman ruins coexist with bustling piazzas. The Arena di Verona, a 1st-century Roman amphitheater, still hosts spectacular open-air opera performances during summer months.",
    funFacts: [
      "Juliet's balcony receives thousands of love letters each year",
      "The Arena di Verona is the third largest Roman amphitheater",
      "Verona's wines (Valpolicella, Amarone) are world-renowned",
    ],
    highlights: ["Juliet's Balcony", "Arena di Verona", "Piazza delle Erbe", "Castelvecchio", "Ponte Pietra"],
    emoji: "💌",
    gradient: "from-pink-400 to-rose-600",
    imageUrl: "https://images.unsplash.com/photo-1580391564590-aeca65c5e2d3?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1580391564590-aeca65c5e2d3?w=800&q=80", caption: "Verona's rooftops at sunset" },
      { url: "https://images.unsplash.com/photo-1558882224-dda166ffe594?w=800&q=80", caption: "Arena di Verona" },
      { url: "https://images.unsplash.com/photo-1548867892-2e1b5dab885e?w=800&q=80", caption: "Piazza delle Erbe" },
      { url: "https://images.unsplash.com/photo-1585164135246-bbb76278ebc2?w=800&q=80", caption: "Ponte Pietra over the Adige" },
    ],
    region: "Veneto",
    bestTime: "April - September",
    mapPosition: { x: 44, y: 28 },
  },
  palermo: {
    id: "palermo",
    name: "Palermo",
    tagline: "Where cultures collide beautifully!",
    description:
      "You crave bold flavors, vibrant street life, and layers of history. Palermo's mix of Arab, Norman, and Baroque influences will fascinate you endlessly.",
    showcaseDescription:
      "Palermo, the capital of Sicily, is a city of stunning contrasts. Its Arab-Norman architecture, including the magnificent Cappella Palatina, reflects centuries of multicultural influence. Vibrant street markets like Ballarò and Vucciria burst with exotic flavors and aromas. The city's street food — from arancini to panelle — is legendary.",
    funFacts: [
      "Palermo has been ruled by 7 different cultures throughout history",
      "Its street food scene is considered one of the best in the world",
      "The Cappella Palatina has some of the finest Byzantine mosaics in existence",
    ],
    highlights: ["Cappella Palatina", "Ballarò Market", "Teatro Massimo", "Mondello Beach", "Cathedral of Palermo"],
    emoji: "🧡",
    gradient: "from-amber-400 to-orange-600",
    imageUrl: "https://images.unsplash.com/photo-1523365280197-f1783db9fe62?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1523365280197-f1783db9fe62?w=800&q=80", caption: "Teatro Massimo opera house" },
      { url: "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=800&q=80", caption: "Palermo street market" },
      { url: "https://images.unsplash.com/photo-1580502304784-8985b7eb7260?w=800&q=80", caption: "Mondello Beach" },
      { url: "https://images.unsplash.com/photo-1528460033278-a6ba57a8e678?w=800&q=80", caption: "Cappella Palatina mosaics" },
    ],
    region: "Sicily",
    bestTime: "April - June, September - October",
    mapPosition: { x: 47, y: 95 },
  },
  "lake-como": {
    id: "lake-como",
    name: "Lake Como",
    tagline: "Luxury nestled in the Alps!",
    description:
      "You love serene beauty, elegant escapes, and mountain scenery. Lake Como's glassy waters and grand villas are your idea of paradise.",
    showcaseDescription:
      "Lake Como, surrounded by the foothills of the Alps in northern Italy's Lombardy region, is one of the most scenic lakes in Europe. Its dramatic setting — deep blue waters backed by steep wooded hills — has been attracting visitors since Roman times. Grand villas and palatial hotels line its shores.",
    funFacts: [
      "George Clooney owns a villa on Lake Como",
      "It's one of the deepest lakes in Europe at 410m",
      "The area has been a retreat for the wealthy since Roman times",
    ],
    highlights: ["Villa del Balbianello", "Bellagio", "Varenna", "Ferry Rides", "Villa Carlotta Gardens"],
    emoji: "⛰️",
    gradient: "from-emerald-400 to-teal-600",
    imageUrl: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80", caption: "Lake Como aerial view" },
      { url: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800&q=80", caption: "Bellagio waterfront" },
      { url: "https://images.unsplash.com/photo-1581922814498-6a02e2424ea3?w=800&q=80", caption: "Villa del Balbianello" },
      { url: "https://images.unsplash.com/photo-1537031183380-3ea4cd822db0?w=800&q=80", caption: "Varenna at sunset" },
    ],
    region: "Lombardy",
    bestTime: "April - October",
    mapPosition: { x: 36, y: 18 },
  },
  turin: {
    id: "turin",
    name: "Turin",
    tagline: "Elegant, inventive, and surprising!",
    description:
      "You appreciate sophistication, innovation, and great coffee. Turin's royal palaces, chocolate culture, and forward-thinking spirit are calling you.",
    showcaseDescription:
      "Turin, the capital city of Piedmont in northern Italy, is known for its refined architecture and cuisine. It was the first capital of unified Italy and is home to some of the country's most important palaces. The city is famous for its café culture, chocolate tradition (it's where Nutella and gianduja were born), and the world-renowned Egyptian Museum.",
    funFacts: [
      "Turin was the first capital of unified Italy",
      "Nutella and gianduja chocolate were invented here",
      "It houses the Shroud of Turin, one of Christianity's most famous relics",
    ],
    highlights: ["Mole Antonelliana", "Egyptian Museum", "Palazzo Reale", "Eataly Original", "Chocolate Shops"],
    emoji: "🍫",
    gradient: "from-stone-500 to-amber-700",
    imageUrl: "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&q=80", caption: "Mole Antonelliana at dusk" },
      { url: "https://images.unsplash.com/photo-1568819317551-31051b37f69f?w=800&q=80", caption: "Piazza San Carlo" },
      { url: "https://images.unsplash.com/photo-1571397132831-b08789094e8e?w=800&q=80", caption: "Royal Palace of Turin" },
      { url: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80", caption: "Turin chocolate and café culture" },
    ],
    region: "Piedmont",
    bestTime: "April - June, September - October",
    mapPosition: { x: 28, y: 22 },
  },
  capri: {
    id: "capri",
    name: "Capri",
    tagline: "A glamorous island escape!",
    description:
      "You love luxury, natural beauty, and the good life. Capri's turquoise waters, dramatic cliffs, and chic atmosphere are your dream getaway.",
    showcaseDescription:
      "Capri is an island in Italy's Bay of Naples, famed for its rugged landscape, upscale hotels, and shopping. One of its most famous natural attractions is the Blue Grotto, a dark cavern where the sea glows electric blue, the result of sunlight passing through an underwater cavity. The island has been a resort since the time of the Roman Republic.",
    funFacts: [
      "Emperor Tiberius ruled the Roman Empire from Capri for 10 years",
      "The Blue Grotto was rediscovered in 1826 by a German poet",
      "Capri pants were named after this island",
    ],
    highlights: ["Blue Grotto", "Faraglioni Rocks", "Gardens of Augustus", "Piazzetta", "Monte Solaro Chairlift"],
    emoji: "💎",
    gradient: "from-sky-400 to-blue-600",
    imageUrl: "https://images.unsplash.com/photo-1533606688076-b6b1c5f4baa6?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1533606688076-b6b1c5f4baa6?w=800&q=80", caption: "Faraglioni rocks from above" },
      { url: "https://images.unsplash.com/photo-1548678870-6f0276b0df9e?w=800&q=80", caption: "Blue Grotto cave" },
      { url: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80", caption: "Crystal-clear Capri waters" },
      { url: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800&q=80", caption: "Gardens of Augustus" },
    ],
    region: "Campania",
    bestTime: "May - September",
    mapPosition: { x: 56, y: 76 },
  },
  matera: {
    id: "matera",
    name: "Matera",
    tagline: "Ancient caves, timeless wonder!",
    description:
      "You seek unique, off-the-beaten-path experiences that blow your mind. Matera's ancient cave dwellings and otherworldly landscape will leave you speechless.",
    showcaseDescription:
      "Matera is a city in the southern Italian region of Basilicata, known for the Sassi di Matera, an ancient cave-dwelling district carved into the limestone hillside. These stone houses, churches, and monasteries — some dating back 9,000 years — make Matera one of the oldest continuously inhabited settlements in history.",
    funFacts: [
      "Matera is one of the oldest continuously inhabited cities in the world",
      "Many movies have been filmed here, including The Passion of the Christ",
      "People lived in the Sassi caves until the 1950s when the government relocated them",
    ],
    highlights: ["Sassi di Matera", "Cave Churches", "Palombaro Lungo", "Murgia Plateau Viewpoint", "Casa Grotta"],
    emoji: "🪨",
    gradient: "from-stone-400 to-yellow-700",
    imageUrl: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=800&q=80",
    images: [
      { url: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=800&q=80", caption: "Sassi di Matera cave dwellings" },
      { url: "https://images.unsplash.com/photo-1572098455585-1e445508f7db?w=800&q=80", caption: "Matera at night" },
      { url: "https://images.unsplash.com/photo-1584802459773-3d31e1e3b404?w=800&q=80", caption: "Cave church interior" },
      { url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80", caption: "Panoramic view of the Sassi" },
    ],
    region: "Basilicata",
    bestTime: "April - June, September - November",
    mapPosition: { x: 65, y: 74 },
  },
};

export const allCities: CityResult[] = Object.values(cityResults);

export function calculateResult(scores: Partial<Record<CityId, number>>): CityResult {
  const entries = Object.entries(scores) as [CityId, number][];
  entries.sort((a, b) => b[1] - a[1]);
  return cityResults[entries[0][0]];
}
