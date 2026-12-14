const CATALOG = [
  {
    "id": "L01",
    "title": "Tea at Hagrid's",
    "uaTitle": "Чай у Геґріда",
    "en": "Come round for tea this afternoon. I've baked some rock cakes. They're a bit harder than usual, so bring a spell for your teeth. — Hagrid",
    "ua": "Завітай сьогодні після обіду на чай. Я спік кам'яні кекси. Вони трохи твердіші, ніж зазвичай, тож прихопи заклинання для зубів. — Геґрід",
    "author": ""
  },
  {
    "id": "L02",
    "title": "A Curious Discovery",
    "uaTitle": "Дивовижна знахідка",
    "en": "I found a silver feather beside the Black Lake. It hums whenever the moon appears. Would you like to investigate? — Luna",
    "ua": "Біля Чорного озера я знайшла срібну пір'їну. Вона гуде, коли сходить місяць. Хочеш дослідити її? — Луна",
    "author": ""
  },
  {
    "id": "L03",
    "title": "The Missing Ingredient",
    "uaTitle": "Зниклий інгредієнт",
    "en": "Return the missing vial to my classroom before supper. I expect explanations, not excuses. — Snape",
    "ua": "Поверни зниклий флакон до мого класу до вечері. Чекаю пояснень, а не виправдань. — Снейп",
    "author": ""
  },
  {
    "id": "L04",
    "title": "An Unexpected Invitation",
    "uaTitle": "Несподіване запрошення",
    "en": "A private gathering will take place after lessons. Discretion is expected. Bring your best ideas. — Draco",
    "ua": "Після уроків відбудеться закрита зустріч. Розраховую на твою розсудливість. Принось найкращі ідеї. — Драко",
    "author": ""
  },
  {
    "id": "L05",
    "title": "Library Secrets",
    "uaTitle": "Таємниці бібліотеки",
    "en": "A book in the library has started writing notes in its own margins. Meet me there after class. — Hermione",
    "ua": "Одна книжка в бібліотеці почала сама писати примітки на полях. Зустріньмося там після уроків. — Герміона",
    "author": ""
  },
  {
    "id": "L06",
    "title": "Quidditch Practice",
    "uaTitle": "Тренування з квідичу",
    "en": "Meet at the pitch before breakfast tomorrow. Bring your broom and plenty of determination. — Oliver",
    "ua": "Завтра зустрічаємося на полі до сніданку. Бери мітлу й запас рішучості. — Олівер",
    "author": ""
  },
  {
    "id": "L07",
    "title": "A Little Experiment",
    "uaTitle": "Маленький експеримент",
    "en": "Our newest invention needs a brave volunteer. Side effects may include singing shoes. — Fred and George",
    "ua": "Нашому новому винаходу потрібен сміливий доброволець. Серед побічних ефектів — черевики, що співають. — Фред і Джордж",
    "author": ""
  },
  {
    "id": "L08",
    "title": "A Gift from the Greenhouse",
    "uaTitle": "Подарунок із теплиці",
    "en": "A curious plant has grown leaves shaped like stars. Come see it, but please do not tickle it. — Professor Sprout",
    "ua": "Дивовижна рослина виростила листочки у формі зірок. Приходь подивитися, тільки не лоскочи її. — Професорка Спраут",
    "author": ""
  },
  {
    "id": "L09",
    "title": "The Midnight Feast",
    "uaTitle": "Опівнічний бенкет",
    "en": "Dobby has saved some cakes for a secret midnight feast. Good friends are always welcome! — Dobby",
    "ua": "Добі приховав тістечка для таємного опівнічного бенкету. Добрим друзям завжди раді! — Добі",
    "author": ""
  },
  {
    "id": "L10",
    "title": "A Word of Wisdom",
    "uaTitle": "Слово мудрості",
    "en": "A wise wizard knows when to ask questions, and when to accept a second helping of pudding. — Dumbledore",
    "ua": "Мудрий чарівник знає, коли ставити запитання, а коли погодитися на другу порцію пудингу. — Дамблдор",
    "author": ""
  },
  {
    "id": "P01",
    "title": "Chocolate Frog",
    "uaTitle": "Шоколадна жабка",
    "en": "A sweet surprise from Honeydukes. Open carefully: it may hop away!",
    "ua": "Солодкий сюрприз із «Медових руць». Відкривай обережно: жабка може втекти!",
    "author": ""
  },
  {
    "id": "P02",
    "title": "Bertie Bott’s Every Flavour Beans",
    "uaTitle": "Боби Берті Ботта",
    "en": "A colourful assortment of entirely unpredictable flavours.",
    "ua": "Барвистий набір цілком непередбачуваних смаків.",
    "author": ""
  },
  {
    "id": "P03",
    "title": "Extendable Ears",
    "uaTitle": "Видовжувальні вуха",
    "en": "A clever Weasley invention for curious listeners.",
    "ua": "Дотепний винахід Візлів для допитливих слухачів.",
    "author": ""
  },
  {
    "id": "P04",
    "title": "Remembrall",
    "uaTitle": "Нагадайко",
    "en": "A glass sphere that reminds you when something has been forgotten.",
    "ua": "Скляна куля, що нагадує, коли ти щось забув.",
    "author": ""
  },
  {
    "id": "P05",
    "title": "Quick-Quotes Quill",
    "uaTitle": "Швидкоцитатне перо",
    "en": "A self-writing quill with a remarkable talent for exaggeration.",
    "ua": "Самописне перо з неабияким талантом до перебільшень.",
    "author": ""
  },
  {
    "id": "P06",
    "title": "Baby Mandrake",
    "uaTitle": "Маленька мандрагора",
    "en": "A greenhouse gift. Keep its pot upright and your earmuffs nearby.",
    "ua": "Подарунок із теплиці. Тримай горщик рівно, а навушники — напоготові.",
    "author": ""
  },
  {
    "id": "P07",
    "title": "Weasley’s Wildfire Whiz-bangs",
    "uaTitle": "Чарівні феєрверки Візлів",
    "en": "A colourful collection of magical fireworks from the twins.",
    "ua": "Барвистий набір чарівних феєрверків від близнюків.",
    "author": ""
  },
  {
    "id": "P08",
    "title": "Crystal Ball",
    "uaTitle": "Кришталева куля",
    "en": "A mysterious gift from Professor Trelawney. The mist inside refuses to settle.",
    "ua": "Таємничий подарунок професорки Трелоні. Туман усередині ніяк не розсіюється.",
    "author": ""
  },
  {
    "id": "P09",
    "title": "Dobby’s Socks",
    "uaTitle": "Шкарпетки Добі",
    "en": "Two wonderfully mismatched socks, wrapped with care.",
    "ua": "Дві чудові непарні шкарпетки, дбайливо загорнуті.",
    "author": ""
  },
  {
    "id": "P10",
    "title": "Miniature Golden Snitch",
    "uaTitle": "Мініатюрний золотий снич",
    "en": "A tiny collectible replica with delicate golden wings.",
    "ua": "Крихітна колекційна копія з витонченими золотими крильцями.",
    "author": ""
  },
  {
    "id": "N01",
    "title": "Chaos at the Quidditch Pitch",
    "uaTitle": "Хаос на полі для квідичу",
    "en": "A bewitched Bludger interrupted practice yesterday. Players escaped unharmed, but three goal hoops needed repairs.",
    "ua": "Зачарований бладжер учора зірвав тренування. Гравці не постраждали, але три кільця довелося ремонтувати.",
    "author": ""
  },
  {
    "id": "N02",
    "title": "Gringotts Mystery",
    "uaTitle": "Таємниця Ґрінґотсу",
    "en": "Goblins have discovered a vault with no recorded owner. Its door bears a mysterious silver mark.",
    "ua": "Ґобліни виявили сховище без зареєстрованого власника. На дверях є таємнича срібна позначка.",
    "author": ""
  },
  {
    "id": "N03",
    "title": "The Forbidden Forest Incident",
    "uaTitle": "Пригода в Забороненому лісі",
    "en": "A strange glow was spotted among the trees. Staff advise students to stay on school grounds.",
    "ua": "Між деревами помітили дивне сяйво. Викладачі радять учням залишатися на території школи.",
    "author": ""
  },
  {
    "id": "N04",
    "title": "Weasley Twins Strike Again",
    "uaTitle": "Близнюки Візлі знову дивують",
    "en": "A new invention made school corridors echo with laughter. Its creators insist the test was a success.",
    "ua": "Новий винахід наповнив шкільні коридори сміхом. Його творці запевняють, що випробування вдалося.",
    "author": ""
  },
  {
    "id": "N05",
    "title": "The Vanishing Staircase",
    "uaTitle": "Зниклі сходи",
    "en": "A staircase vanished before morning lessons. It reappeared just in time for lunch.",
    "ua": "Сходи зникли перед ранковими уроками й повернулися саме до обіду.",
    "author": ""
  },
  {
    "id": "N06",
    "title": "A Dragon in the Highlands",
    "uaTitle": "Дракон у горах",
    "en": "Witnesses in the Scottish Highlands report an unfamiliar dragon. Experts are investigating the sighting.",
    "ua": "Очевидці в горах Шотландії повідомляють про невідомого дракона. Фахівці перевіряють свідчення.",
    "author": ""
  },
  {
    "id": "N07",
    "title": "The Great Potion Disaster",
    "uaTitle": "Велика катастрофа із зіллям",
    "en": "A classroom potion turned several students' hair emerald green. The colour is expected to fade by tomorrow.",
    "ua": "Зілля на уроці пофарбувало волосся кількох учнів у смарагдовий колір. До завтра колір має зникнути.",
    "author": ""
  },
  {
    "id": "N08",
    "title": "Mystery Beneath the Black Lake",
    "uaTitle": "Таємниця Чорного озера",
    "en": "Residents of the Black Lake discovered an unidentified artefact. Its origin remains a mystery.",
    "ua": "Мешканці Чорного озера знайшли невідомий артефакт. Його походження залишається загадкою.",
    "author": ""
  },
  {
    "id": "N09",
    "title": "The Ghosts' Grand Celebration",
    "uaTitle": "Велике свято привидів",
    "en": "Hogwarts ghosts held a midnight celebration. Witnesses report music drifting through solid walls.",
    "ua": "Привиди Гоґвортсу влаштували опівнічне свято. Очевидці чули музику крізь кам'яні стіни.",
    "author": ""
  },
  {
    "id": "N10",
    "title": "Owl Post Under Investigation",
    "uaTitle": "Розслідування совиної пошти",
    "en": "The Ministry of Magic is investigating missing golden letters. Students are advised to watch the morning deliveries closely.",
    "ua": "Міністерство магії розслідує зникнення золотих листів. Учням радять уважно стежити за ранковою поштою.",
    "author": ""
  },
  {
    "id": "H01",
    "title": "Where Is Your Homework?",
    "uaTitle": "Де домашнє завдання?",
    "en": "YOU HAD ALL WEEK TO FINISH YOUR HOMEWORK!",
    "ua": "У ТЕБЕ БУВ ЦІЛИЙ ТИЖДЕНЬ, ЩОБ ЗРОБИТИ ДОМАШНЄ ЗАВДАННЯ!",
    "author": "Molly Weasley"
  },
  {
    "id": "H02",
    "title": "A Potion Catastrophe",
    "uaTitle": "Катастрофа із зіллям",
    "en": "THAT WAS A POTION, NOT A BOWL OF SOUP!",
    "ua": "ЦЕ МАЛО БУТИ ЗІЛЛЯ, А НЕ ТАРІЛКА СУПУ!",
    "author": "Severus Snape"
  },
  {
    "id": "H03",
    "title": "Unacceptable Transfiguration",
    "uaTitle": "Неприпустима трансфігурація",
    "en": "TURN THAT CHAIR BACK INTO A CHAIR IMMEDIATELY!",
    "ua": "НЕГАЙНО ПОВЕРНІТЬ ЦЬОМУ СТІЛЬЦЮ ЙОГО СПРАВЖНІЙ ВИГЛЯД!",
    "author": "Minerva McGonagall"
  },
  {
    "id": "H04",
    "title": "Muddy Footprints",
    "uaTitle": "Брудні сліди",
    "en": "WHO LEFT MUDDY FOOTPRINTS ON MY CLEAN FLOOR?!",
    "ua": "ХТО ЗАЛИШИВ БРУДНІ СЛІДИ НА МОЇЙ ЧИСТІЙ ПІДЛОЗІ?!",
    "author": "Argus Filch"
  },
  {
    "id": "H05",
    "title": "Library Silence",
    "uaTitle": "Тиша в бібліотеці",
    "en": "THE LIBRARY IS NOT A QUIDDITCH STADIUM!",
    "ua": "БІБЛІОТЕКА — ЦЕ НЕ СТАДІОН ДЛЯ КВІДИЧУ!",
    "author": "Madam Pince"
  },
  {
    "id": "H06",
    "title": "The Missing Hair Potion",
    "uaTitle": "Зникле зілля для волосся",
    "en": "WHO REPLACED MY HAIR POTION WITH PUMPKIN JUICE?!",
    "ua": "ХТО ЗАМІНИВ МОЄ ЗІЛЛЯ ДЛЯ ВОЛОССЯ ГАРБУЗОВИМ СОКОМ?!",
    "author": "Draco Malfoy"
  },
  {
    "id": "G01",
    "title": "The Secret of Ambition",
    "uaTitle": "Таємниця амбіцій",
    "en": "Ambition is not the desire to stand above others. It is the determination to become greater than you were yesterday. Let wisdom guide your ambition, and patience conceal your strength.",
    "ua": "Амбіції — це не прагнення піднестися над іншими. Це рішучість стати кращим, ніж ти був учора. Нехай мудрість спрямовує твої амбіції, а терпіння приховує твою силу.",
    "author": "Salazar Slytherin"
  },
  {
    "id": "G02",
    "title": "The Courage Within",
    "uaTitle": "Відвага всередині",
    "en": "Courage begins when fear is acknowledged, yet the right choice is made. Let your deeds speak before your sword.",
    "ua": "Відвага починається тоді, коли визнаєш страх, але робиш правильний вибір. Нехай твої вчинки промовляють раніше за меч.",
    "author": "Godric Gryffindor"
  },
  {
    "id": "G03",
    "title": "Beyond the Known",
    "uaTitle": "За межами відомого",
    "en": "Books open doors, but curiosity carries you beyond them. Never mistake an answer for the end of a question.",
    "ua": "Книжки відчиняють двері, але допитливість веде далі. Ніколи не вважай відповідь кінцем запитання.",
    "author": "Rowena Ravenclaw"
  },
  {
    "id": "G04",
    "title": "The Power of Loyalty",
    "uaTitle": "Сила відданості",
    "en": "Great things grow from small acts of kindness. Be patient with others, and keep faith with your friends.",
    "ua": "Великі справи виростають із малих проявів доброти. Будь терплячим до інших і залишайся вірним друзям.",
    "author": "Helga Hufflepuff"
  },
  {
    "id": "G05",
    "title": "The Unwritten Future",
    "uaTitle": "Ненаписане майбутнє",
    "en": "I see a feather, a golden light and a choice not yet made. Your next chapter awaits your own hand.",
    "ua": "Я бачу пір'їну, золоте сяйво й вибір, якого ще не зроблено. Наступний розділ чекає на твою руку.",
    "author": "Sybill Trelawney"
  },
  {
    "id": "G06",
    "title": "The Greatest Magic",
    "uaTitle": "Найвеличніша магія",
    "en": "The greatest magic is often invisible: a kindness offered when no reward is expected.",
    "ua": "Найвеличніша магія часто невидима: це доброта, виявлена без сподівання на винагороду.",
    "author": "Albus Dumbledore"
  }
];
