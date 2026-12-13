// =====================================================================
// НАСТРОЙКИ ОТЗЫВОВ
// Впишите свои данные между кавычками. Пустая строка "" = кнопка скрыта.
// =====================================================================
const FEEDBACK = {
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfOYWpcKGSTZy12Jgm0JAr80SjGQv2vp6kp4x2naBhASHFlqg/viewform",     // пример: "https://forms.gle/abc123"
  whatsappNumber: "996999120404",    // только цифры, с кодом страны: "996700123456"
  telegramUsername: "zholochievislam",  // без @: "my_username"
  email: "zholochiev111@gmail.com",             // пример: "name@gmail.com"
};

// =====================================================================
// СЛОВА
// Чтобы добавить слово, скопируйте одну строку { ... }, вставьте ниже
// и поменяйте текст. Код в app.js трогать не нужно.
// Пометка "// новое" = слова не было в Word-файле, его нужно проверить.
// =====================================================================
const CATEGORIES = [
  // ---------------------------- A1 ----------------------------
  {
    id: "a1-family", level: "A1", name: "Үй-бүлө", emoji: "👪",
    words: [
      { english: "mother", translation_ky: "эне", example: "This is my mother." },
      { english: "father", translation_ky: "ата", example: "My father is at home." },
      { english: "parents", translation_ky: "ата-эне", example: "I love my parents." },
      { english: "older brother", translation_ky: "ага", example: "I have an older brother." },
      { english: "younger brother", translation_ky: "ини", example: "My younger brother is ten." },
      { english: "older sister", translation_ky: "эже", example: "My older sister is a teacher." },
      { english: "younger sister", translation_ky: "сиңди", example: "This is my younger sister." },
      { english: "child", translation_ky: "бала", example: "The child is happy." },
      { english: "family", translation_ky: "үй-бүлө", example: "I have a big family." },
      { english: "friend", translation_ky: "дос", example: "This is my friend." },
    ],
  },
  {
    id: "a1-food", level: "A1", name: "Тамак-аш", emoji: "🍎",
    words: [
      { english: "apple", translation_ky: "алма", example: "I eat an apple." },
      { english: "bread", translation_ky: "нан", example: "I buy bread." },
      { english: "water", translation_ky: "суу", example: "I drink water." },
      { english: "milk", translation_ky: "сүт", example: "The milk is cold." },
      { english: "tea", translation_ky: "чай", example: "I like tea." },
      { english: "coffee", translation_ky: "кофе", example: "I drink coffee in the morning." },
      { english: "meat", translation_ky: "эт", example: "We eat meat." },
      { english: "chicken", translation_ky: "тоок эти", example: "I like chicken." },
      { english: "egg", translation_ky: "жумуртка", example: "I eat an egg." },
      { english: "fruit", translation_ky: "мөмө", example: "Fruit is good for you." },
    ],
  },
  {
    id: "a1-home", level: "A1", name: "Үй", emoji: "🏠",
    words: [
      { english: "house", translation_ky: "үй", example: "This is my house." },
      { english: "apartment", translation_ky: "батир", example: "We live in an apartment." },
      { english: "room", translation_ky: "бөлмө", example: "My room is small." },
      { english: "kitchen", translation_ky: "ашкана", example: "Mother is in the kitchen." },
      { english: "door", translation_ky: "эшик", example: "Open the door, please." },
      { english: "window", translation_ky: "терезе", example: "The window is big." },
      { english: "table", translation_ky: "стол", example: "The bread is on the table." },
      { english: "chair", translation_ky: "отургуч", example: "Sit on the chair." },
      { english: "bed", translation_ky: "керебет", example: "My bed is new." },
      { english: "sofa", translation_ky: "диван", example: "The sofa is red." },
    ],
  },
  {
    id: "a1-school", level: "A1", name: "Мектеп", emoji: "🏫",
    words: [
      { english: "school", translation_ky: "мектеп", example: "I go to school." }, // новое
      { english: "teacher", translation_ky: "мугалим", example: "My teacher is kind." }, // новое
      { english: "student", translation_ky: "окуучу", example: "I am a student." }, // новое
      { english: "book", translation_ky: "китеп", example: "This is my book." }, // новое
      { english: "pen", translation_ky: "калем", example: "I have a pen." }, // новое
      { english: "pencil", translation_ky: "карандаш", example: "The pencil is on the table." }, // новое
      { english: "notebook", translation_ky: "дептер", example: "Open your notebook." }, // новое
      { english: "lesson", translation_ky: "сабак", example: "The lesson is easy." }, // новое
      { english: "go to school", translation_ky: "мектепке баруу", example: "I go to school every day." },
      { english: "read a book", translation_ky: "китеп окуу", example: "I read a book at night." },
    ],
  },
  {
    id: "a1-work", level: "A1", name: "Жумуш", emoji: "🔨",
    words: [
      { english: "work", translation_ky: "жумуш", example: "I like my work." }, // новое
      { english: "worker", translation_ky: "жумушчу", example: "He is a good worker." }, // новое
      { english: "driver", translation_ky: "айдоочу", example: "My father is a driver." }, // новое
      { english: "cook", translation_ky: "ашпозчу", example: "She is a cook." }, // новое
      { english: "seller", translation_ky: "сатуучу", example: "The seller is at the market." }, // новое
      { english: "farmer", translation_ky: "дыйкан", example: "The farmer has a big field." }, // новое
      { english: "builder", translation_ky: "куруучу", example: "My brother is a builder." }, // новое
      { english: "office", translation_ky: "кеңсе", example: "I work in an office." }, // новое
      { english: "money", translation_ky: "акча", example: "I need money." }, // новое
      { english: "go to work", translation_ky: "жумушка баруу", example: "I go to work by bus." },
    ],
  },
  {
    id: "a1-routine", level: "A1", name: "Күн тартиби", emoji: "⏰",
    words: [
      { english: "wake up", translation_ky: "ойгонуу", example: "I wake up at seven." }, // новое
      { english: "wash your face", translation_ky: "бет жуу", example: "I wash my face." }, // новое
      { english: "brush your teeth", translation_ky: "тиш жуу", example: "I brush my teeth." }, // новое
      { english: "have breakfast", translation_ky: "эртең мененки тамактануу", example: "I have breakfast at eight." },
      { english: "drink water", translation_ky: "суу ичүү", example: "I drink water every day." },
      { english: "have lunch", translation_ky: "түшкү тамактануу", example: "We have lunch at one." }, // новое
      { english: "have dinner", translation_ky: "кечки тамактануу", example: "We have dinner together." }, // новое
      { english: "go to bed", translation_ky: "уктаганы жатуу", example: "I go to bed at ten." }, // новое
      { english: "morning", translation_ky: "эртең менен", example: "Good morning!" }, // новое
      { english: "evening", translation_ky: "кеч", example: "Good evening!" }, // новое
    ],
  },
  {
    id: "a1-hobbies", level: "A1", name: "Кызыгуулар", emoji: "⚽",
    words: [
      { english: "listen to music", translation_ky: "музыка угуу", example: "I listen to music." },
      { english: "watch TV", translation_ky: "телевизор көрүү", example: "We watch TV in the evening." },
      { english: "football", translation_ky: "футбол", example: "I play football." }, // новое
      { english: "play", translation_ky: "ойноо", example: "Children play outside." }, // новое
      { english: "game", translation_ky: "оюн", example: "This game is fun." }, // новое
      { english: "dance", translation_ky: "бийлөө", example: "She likes to dance." }, // новое
      { english: "sing", translation_ky: "ырдоо", example: "I sing a song." }, // новое
      { english: "draw", translation_ky: "сүрөт тартуу", example: "I draw a house." }, // новое
      { english: "swim", translation_ky: "сүзүү", example: "I swim in the lake." }, // новое
      { english: "ride a horse", translation_ky: "ат минүү", example: "I can ride a horse." }, // новое
    ],
  },
  {
    id: "a1-city", level: "A1", name: "Шаар", emoji: "🏙️",
    words: [
      { english: "city", translation_ky: "шаар", example: "Bishkek is a big city." }, // новое
      { english: "village", translation_ky: "айыл", example: "My grandmother lives in a village." }, // новое
      { english: "street", translation_ky: "көчө", example: "This street is long." }, // новое
      { english: "shop", translation_ky: "дүкөн", example: "The shop is open." }, // новое
      { english: "market", translation_ky: "базар", example: "We go to the market." }, // новое
      { english: "park", translation_ky: "сейил бак", example: "Children play in the park." }, // новое
      { english: "bank", translation_ky: "банк", example: "The bank is near my house." }, // новое
      { english: "cafe", translation_ky: "кафе", example: "Let's go to a cafe." }, // новое
      { english: "building", translation_ky: "имарат", example: "This building is tall." }, // новое
      { english: "bridge", translation_ky: "көпүрө", example: "The bridge is old." }, // новое
    ],
  },
  {
    id: "a1-transport", level: "A1", name: "Транспорт", emoji: "🚌",
    words: [
      { english: "car", translation_ky: "унаа", example: "My father has a car." }, // новое
      { english: "bus", translation_ky: "автобус", example: "I go by bus." }, // новое
      { english: "minibus", translation_ky: "маршрутка", example: "The minibus is full." }, // новое
      { english: "taxi", translation_ky: "такси", example: "Call a taxi, please." }, // новое
      { english: "train", translation_ky: "поезд", example: "The train is fast." }, // новое
      { english: "plane", translation_ky: "учак", example: "The plane is in the sky." }, // новое
      { english: "bicycle", translation_ky: "велосипед", example: "I ride a bicycle." }, // новое
      { english: "road", translation_ky: "жол", example: "The road is long." }, // новое
      { english: "bus stop", translation_ky: "аялдама", example: "I wait at the bus stop." }, // новое
      { english: "walk", translation_ky: "жөө басуу", example: "I walk to school." }, // новое
    ],
  },
  {
    id: "a1-weather", level: "A1", name: "Аба ырайы", emoji: "☀️",
    words: [
      { english: "weather", translation_ky: "аба ырайы", example: "The weather is good today." }, // новое
      { english: "sun", translation_ky: "күн", example: "The sun is hot." }, // новое
      { english: "rain", translation_ky: "жамгыр", example: "I don't like rain." }, // новое
      { english: "snow", translation_ky: "кар", example: "There is snow in the mountains." }, // новое
      { english: "wind", translation_ky: "шамал", example: "The wind is strong." }, // новое
      { english: "cloud", translation_ky: "булут", example: "I see a white cloud." }, // новое
      { english: "sky", translation_ky: "асман", example: "The sky is blue." }, // новое
      { english: "hot", translation_ky: "ысык", example: "It is hot today." }, // новое
      { english: "cold", translation_ky: "суук", example: "It is cold in winter." }, // новое
      { english: "warm", translation_ky: "жылуу", example: "The water is warm." }, // новое
    ],
  },

  // ---------------------------- A2 ----------------------------
  {
    id: "a2-travel", level: "A2", name: "Саякат", emoji: "✈️",
    words: [
      { english: "trip", translation_ky: "саякат", example: "We had a great trip to Issyk-Kul." },
      { english: "journey", translation_ky: "сапар", example: "The journey takes five hours." },
      { english: "ticket", translation_ky: "билет", example: "I have two tickets." },
      { english: "luggage", translation_ky: "жүк", example: "My luggage is heavy." },
      { english: "passport", translation_ky: "паспорт", example: "Show me your passport, please." },
      { english: "hotel", translation_ky: "мейманкана", example: "The hotel is near the lake." },
      { english: "book a room", translation_ky: "бөлмө брондоо", example: "I want to book a room for two nights." },
      { english: "buy a ticket", translation_ky: "билет сатып алуу", example: "Where can I buy a ticket?" },
      { english: "go to the airport", translation_ky: "аэропортко баруу", example: "We go to the airport by taxi." },
      { english: "arrive early", translation_ky: "эрте келүү", example: "Please arrive early." },
    ],
  },
  {
    id: "a2-work", level: "A2", name: "Жумуш", emoji: "💼",
    words: [
      { english: "profession", translation_ky: "кесип", example: "What is your profession?" },
      { english: "experience", translation_ky: "тажрыйба", example: "I have two years of experience." },
      { english: "skill", translation_ky: "жөндөм", example: "English is a useful skill." },
      { english: "colleague", translation_ky: "кесиптеш", example: "My colleague helps me." },
      { english: "manager", translation_ky: "жетекчи", example: "The manager is in a meeting." },
      { english: "customer", translation_ky: "кардар", example: "The customer is happy." },
      { english: "employee", translation_ky: "кызматкер", example: "The company has fifty employees." },
      { english: "look for a job", translation_ky: "жумуш издөө", example: "I am looking for a job." },
      { english: "get a job", translation_ky: "жумушка орношуу", example: "She got a job in a bank." },
      { english: "job interview", translation_ky: "жумушка орношуу боюнча маек", example: "I have a job interview tomorrow." },
    ],
  },
  {
    id: "a2-health", level: "A2", name: "Ден соолук", emoji: "💊",
    words: [
      { english: "health", translation_ky: "ден соолук", example: "Health is very important." },
      { english: "doctor", translation_ky: "дарыгер", example: "The doctor is very kind." },
      { english: "medicine", translation_ky: "дары", example: "Take this medicine twice a day." },
      { english: "pain", translation_ky: "оору", example: "I have pain in my back." },
      { english: "hospital", translation_ky: "оорукана", example: "He is in the hospital." },
      { english: "pharmacy", translation_ky: "дарыкана", example: "The pharmacy is open until ten." },
      { english: "feel well", translation_ky: "өзүн жакшы сезүү", example: "I don't feel well today." },
      { english: "get some rest", translation_ky: "эс алуу", example: "You need to get some rest." },
      { english: "take medicine", translation_ky: "дары ичүү", example: "I take medicine in the morning." },
      { english: "see a doctor", translation_ky: "дарыгерге баруу", example: "You should see a doctor." },
    ],
  },
  {
    id: "a2-shopping", level: "A2", name: "Соода", emoji: "🛒",
    words: [
      { english: "price", translation_ky: "баа", example: "The price is too high." }, // новое
      { english: "cheap", translation_ky: "арзан", example: "These shoes are cheap." }, // новое
      { english: "expensive", translation_ky: "кымбат", example: "This phone is expensive." }, // новое
      { english: "discount", translation_ky: "арзандатуу", example: "Is there a discount?" }, // новое
      { english: "cash", translation_ky: "накталай акча", example: "Can I pay in cash?" }, // новое
      { english: "bank card", translation_ky: "банк картасы", example: "I pay by bank card." }, // новое
      { english: "receipt", translation_ky: "чек", example: "Here is your receipt." }, // новое
      { english: "size", translation_ky: "өлчөм", example: "Do you have a bigger size?" }, // новое
      { english: "pay", translation_ky: "төлөө", example: "Where do I pay?" }, // новое
      { english: "How much does it cost?", translation_ky: "Канча турат?", example: "How much does this bag cost?" },
    ],
  },
  {
    id: "a2-education", level: "A2", name: "Билим", emoji: "🎓",
    words: [
      { english: "university", translation_ky: "университет", example: "My sister studies at university." }, // новое
      { english: "exam", translation_ky: "экзамен", example: "I have an exam on Monday." }, // новое
      { english: "homework", translation_ky: "үй тапшырма", example: "I do my homework after school." }, // новое
      { english: "library", translation_ky: "китепкана", example: "I read books in the library." }, // новое
      { english: "dictionary", translation_ky: "сөздүк", example: "Look in the dictionary." }, // новое
      { english: "course", translation_ky: "курс", example: "I am taking an English course." }, // новое
      { english: "diploma", translation_ky: "диплом", example: "She got her diploma last year." }, // новое
      { english: "study", translation_ky: "окуу", example: "I study every evening." }, // новое
      { english: "learn", translation_ky: "үйрөнүү", example: "I learn English every day." }, // новое
      { english: "I don't understand", translation_ky: "Мен түшүнбөй жатам", example: "Sorry, I don't understand this word." },
    ],
  },
  {
    id: "a2-technology", level: "A2", name: "Технология", emoji: "💻",
    words: [
      { english: "computer", translation_ky: "компьютер", example: "I work on a computer." },
      { english: "phone", translation_ky: "телефон", example: "I left my phone at home." },
      { english: "screen", translation_ky: "экран", example: "The screen is too dark." },
      { english: "internet", translation_ky: "интернет", example: "The internet is slow today." },
      { english: "password", translation_ky: "сырсөз", example: "Don't tell anyone your password." },
      { english: "message", translation_ky: "билдирүү", example: "I sent you a message." },
      { english: "download a file", translation_ky: "файл жүктөп алуу", example: "Download the file from this link." },
      { english: "upload a file", translation_ky: "файл жүктөө", example: "Upload the file to the website." },
      { english: "search for information", translation_ky: "маалымат издөө", example: "I search for information online." },
      { english: "share the link", translation_ky: "шилтемени бөлүшүү", example: "Please share the link with me." },
    ],
  },
  {
    id: "a2-housing", level: "A2", name: "Турак жай", emoji: "🔑",
    words: [
      { english: "rent", translation_ky: "ижара", example: "The rent is high in Bishkek." }, // новое
      { english: "rent an apartment", translation_ky: "батир ижарага алуу", example: "We want to rent an apartment." }, // новое
      { english: "landlord", translation_ky: "үй ээси", example: "The landlord lives next door." }, // новое
      { english: "neighbour", translation_ky: "коңшу", example: "My neighbour is very friendly." }, // новое
      { english: "floor", translation_ky: "кабат", example: "I live on the fifth floor." }, // новое
      { english: "key", translation_ky: "ачкыч", example: "I can't find my key." }, // новое
      { english: "bathroom", translation_ky: "ванна бөлмөсү", example: "The bathroom is small." }, // новое
      { english: "address", translation_ky: "дарек", example: "What is your address?" }, // новое
      { english: "utility bills", translation_ky: "коммуналдык төлөмдөр", example: "I pay the utility bills every month." }, // новое
      { english: "move house", translation_ky: "көчүү", example: "We move house next week." }, // новое
    ],
  },
];
