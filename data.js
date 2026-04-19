// Ukrainian words covering the alphabet - Cyrillic reading practice
const DATA = [
  // А - Cyrillic A
  { word: "абетка", transliteration: "abetka", meaning: "alphabet" },
  { word: "автобус", transliteration: "avtobus", meaning: "bus" },
  { word: "апельсин", transliteration: "apelsyn", meaning: "orange" },
  { word: "акула", transliteration: "akula", meaning: "shark" },
  { word: "атлас", transliteration: "atlas", meaning: "atlas" },
  
  // Б - Cyrillic B
  { word: "байк", transliteration: "baik", meaning: "bike" },
  { word: "біологія", transliteration: "biolohiya", meaning: "biology" },
  { word: "блакитний", transliteration: "blakytnyy", meaning: "blue" },
  { word: "борщ", transliteration: "borsch", meaning: "borscht" },
  { word: "бібліотека", transliteration: "biblioteka", meaning: "library" },
  
  // В - Cyrillic V
  { word: "вода", transliteration: "voda", meaning: "water" },
  { word: "вікно", transliteration: "vikno", meaning: "window" },
  { word: "вчитель", transliteration: "vchytel", meaning: "teacher" },
  { word: "варення", transliteration: "varenna", meaning: "jam" },
  { word: "валіза", transliteration: "valiza", meaning: "suitcase" },
  
  // Г - Cyrillic H (soft G)
  { word: "гараж", transliteration: "garazh", meaning: "garage" },
  { word: "гарячий", transliteration: "haryachyy", meaning: "hot" },
  { word: "гроза", transliteration: "hroza", meaning: "thunderstorm" },
  { word: "гелікоптер", transliteration: "helikopter", meaning: "helicopter" },
  { word: "гітара", transliteration: "hitara", meaning: "guitar" },
  
  // Д - Cyrillic D
  { word: "дім", transliteration: "dim", meaning: "house" },
  { word: "дерево", transliteration: "derevo", meaning: "tree" },
  { word: "доза", transliteration: "doza", meaning: "dose" },
  { word: "данина", transliteration: "danyna", meaning: "tribute" },
  { word: "детектив", transliteration: "detektiv", meaning: "detective" },
  
  // Е - Cyrillic E
  { word: "енергія", transliteration: "energiya", meaning: "energy" },
  { word: "експорт", transliteration: "eksport", meaning: "export" },
  { word: "єдиноріг", transliteration: "yedynorih", meaning: "unicorn" },
  { word: "екран", transliteration: "ekran", meaning: "screen" },
  { word: "ехідна", transliteration: "ekhidna", meaning: "echidna" },
  
  // Є - Cyrillic YE
  { word: "єнот", transliteration: "yenot", meaning: "raccoon" },
  { word: "ємність", transliteration: "yemnist", meaning: "capacity" },
  
  // Ж - Cyrillic ZH
  { word: "жаба", transliteration: "zhaba", meaning: "frog" },
  { word: "журавель", transliteration: "zhuravel", meaning: "crane" },
  { word: "журнал", transliteration: "zhurnal", meaning: "magazine" },
  { word: "жарт", transliteration: "zhart", meaning: "joke" },
  { word: "жмень", transliteration: "zhmen", meaning: "handful" },
  
  // З - Cyrillic Z
  { word: "зубожир", transliteration: "zubozhyr", meaning: "toothpick" },
  { word: "зілля", transliteration: "zilla", meaning: "herbs" },
  { word: "зміст", transliteration: "zmist", meaning: "content" },
  { word: "зірка", transliteration: "zirka", meaning: "star" },
  { word: "зустріч", transliteration: "zustrich", meaning: "meeting" },
  
  // Ї - Cyrillic YI
  { word: "їжак", transliteration: "yizhak", meaning: "hedgehog" },
  { word: "їхати", transliteration: "yikhaty", meaning: "to go" },
  
  // І - Cyrillic I
  { word: "ідея", transliteration: "ideya", meaning: "idea" },
  { word: "іспит", transliteration: "ispyt", meaning: "exam" },
  { word: "ідейний", transliteration: "ideynyy", meaning: "ideological" },
  
  // Й - Cyrillic Y
  { word: "йогурт", transliteration: "yogurt", meaning: "yogurt" },
  { word: "йод", transliteration: "yod", meaning: "iodine" },
  
  // К - Cyrillic K
  { word: "кіт", transliteration: "kit", meaning: "cat" },
  { word: "книга", transliteration: "knyha", meaning: "book" },
  { word: "квадрат", transliteration: "kvadrat", meaning: "square" },
  { word: "король", transliteration: "korol", meaning: "king" },
  { word: "космос", transliteration: "kosmos", meaning: "cosmos" },
  
  // Л - Cyrillic L
  { word: "ліс", transliteration: "lis", meaning: "forest" },
  { word: "ліфт", transliteration: "lift", meaning: "elevator" },
  { word: "листак", transliteration: "lystak", meaning: "leaf" },
  { word: "лимон", transliteration: "lymon", meaning: "lemon" },
  { word: "лиця", transliteration: "lytsya", meaning: "faces" },
  
  // М - Cyrillic M
  { word: "мама", transliteration: "mama", meaning: "mother" },
  { word: "місяць", transliteration: "misyats", meaning: "month" },
  { word: "м'ясо", transliteration: "myaso", meaning: "meat" },
  { word: "машина", transliteration: "mashyna", meaning: "car" },
  { word: "матч", transliteration: "match", meaning: "match" },
  
  // Н - Cyrillic N
  { word: "ніч", transliteration: "nich", meaning: "night" },
  { word: "ніс", transliteration: "nis", meaning: "nose" },
  { word: "номер", transliteration: "nomer", meaning: "number" },
  { word: "ноутбук", transliteration: "noutbuk", meaning: "laptop" },
  { word: "нобель", transliteration: "nobel", meaning: "Nobel" },
  
  // О - Cyrillic O
  { word: "океан", transliteration: "okean", meaning: "ocean" },
  { word: "олія", transliteration: "oliya", meaning: "oil" },
  { word: "оновлення", transliteration: "onovlennya", meaning: "update" },
  { word: "оцет", transliteration: "otset", meaning: "vinegar" },
  { word: "одяг", transliteration: "odyah", meaning: "clothes" },
  
  // П - Cyrillic P
  { word: "палиця", transliteration: "palytsia", meaning: "stick" },
  { word: "папір", transliteration: "papir", meaning: "paper" },
  { word: "парк", transliteration: "park", meaning: "park" },
  { word: "півень", transliteration: "piven", meaning: "rooster" },
  { word: "пісня", transliteration: "pisnya", meaning: "song" },
  
  // Р - Cyrillic R
  { word: "радіо", transliteration: "radio", meaning: "radio" },
  { word: "радість", transliteration: "radist", meaning: "joy" },
  { word: "рак", transliteration: "rak", meaning: "cancer" },
  { word: "робот", transliteration: "robot", meaning: "robot" },
  { word: "роман", transliteration: "roman", meaning: "novel" },
  
  // С - Cyrillic S
  { word: "сніг", transliteration: "snig", meaning: "snow" },
  { word: "сонце", transliteration: "sontse", meaning: "sun" },
  { word: "сало", transliteration: "salo", meaning: "lard" },
  { word: "скорпіон", transliteration: "skorpion", meaning: "scorpion" },
  { word: "супозиторій", transliteration: "supozytoriiy", meaning: "suppository" },
  
  // Т - Cyrillic T
  { word: "телевізор", transliteration: "televizor", meaning: "television" },
  { word: "тисяча", transliteration: "tysyacha", meaning: "thousand" },
  { word: "температура", transliteration: "temperatura", meaning: "temperature" },
  { word: "теплиця", transliteration: "teplytsya", meaning: "greenhouse" },
  { word: "ти", transliteration: "ty", meaning: "you" },
  
  // У - Cyrillic U
  { word: "усмішка", transliteration: "usmishka", meaning: "smile" },
  { word: "удар", transliteration: "udar", meaning: "blow" },
  { word: "унікальний", transliteration: "unikalnyy", meaning: "unique" },
  { word: "уроки", transliteration: "uroki", meaning: "lessons" },
  { word: "упакування", transliteration: "upakovannya", meaning: "packaging" },
  
  // Ф - Cyrillic F
  { word: "факт", transliteration: "fakt", meaning: "fact" },
  { word: "фен", transliteration: "fen", meaning: "hair dryer" },
  { word: "фіолет", transliteration: "fiolet", meaning: "violet" },
  { word: "форма", transliteration: "forma", meaning: "form" },
  { word: "фотографія", transliteration: "fotografiya", meaning: "photograph" },
  
  // Х - Cyrillic KH
  { word: "хата", transliteration: "khata", meaning: "hut" },
  { word: "хліб", transliteration: "khlib", meaning: "bread" },
  { word: "характер", transliteration: "kharakter", meaning: "character" },
  { word: "хімія", transliteration: "khimiya", meaning: "chemistry" },
  { word: "художник", transliteration: "khudozhnyk", meaning: "artist" },
  
  // Ц - Cyrillic TS
  { word: "царівна", transliteration: "tsarivna", meaning: "princess" },
  { word: "центр", transliteration: "tsentr", meaning: "center" },
  { word: "цукор", transliteration: "tsukor", meaning: "sugar" },
  { word: "цемент", transliteration: "tsement", meaning: "cement" },
  { word: "циклон", transliteration: "tsyklon", meaning: "cyclone" },
  
  // Ч - Cyrillic CH
  { word: "чай", transliteration: "chay", meaning: "tea" },
  { word: "човен", transliteration: "choven", meaning: "boat" },
  { word: "чорний", transliteration: "chornyy", meaning: "black" },
  { word: "число", transliteration: "chyslo", meaning: "number" },
  { word: "чемпіон", transliteration: "champion", meaning: "champion" },
  
  // Ш - Cyrillic SH
  { word: "шапка", transliteration: "shapka", meaning: "hat" },
  { word: "шахта", transliteration: "shakhta", meaning: "mine" },
  { word: "школа", transliteration: "shkola", meaning: "school" },
  { word: "шинель", transliteration: "shynel", meaning: "overcoat" },
  { word: "штучка", transliteration: "shtuchka", meaning: "thing" },
  
  // Щ - Cyrillic SHCH
  { word: "щока", transliteration: "shchoka", meaning: "cheek" },
  { word: "щітка", transliteration: "shchitka", meaning: "brush" },
  { word: "щоденник", transliteration: "shchodennyk", meaning: "diary" },
  { word: "щит", transliteration: "shchit", meaning: "shield" },
  { word: "щасливий", transliteration: "shchaslyvyy", meaning: "happy" },
  
  // Ь - Soft Sign
  { word: "кінь", transliteration: "kin", meaning: "horse" },
  { word: "вість", transliteration: "vist", meaning: "news" },
  
  // Ю - Cyrillic YU
  { word: "юнак", transliteration: "yunak", meaning: "young man" },
  { word: "юність", transliteration: "yunist", meaning: "youth" },
  { word: "юридичний", transliteration: "yurydychniy", meaning: "legal" },
  { word: "юнга", transliteration: "yunga", meaning: "cabin boy" },
  { word: "Юлія", transliteration: "yuliya", meaning: "Julia" },
  
  // Я - Cyrillic YA
  { word: "ягода", transliteration: "yagoda", meaning: "berry" },
  { word: "якір", transliteration: "yakir", meaning: "anchor" },
  { word: "язик", transliteration: "yazyk", meaning: "tongue" },
  { word: "ящик", transliteration: "yashchyk", meaning: "box" },
  { word: "ясень", transliteration: "yasen", meaning: "ash tree" },
];

// Export for use in JS
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DATA;
}
