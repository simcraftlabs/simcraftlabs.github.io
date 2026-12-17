/*
  Каталог SimCraft Labs — єдине джерело даних для сайту.

  Щоб додати матеріал, допишіть один запис у MATERIALS.
  Після змін оновіть дату в catalog.js?v=... в index.html і material.html,
  інакше браузери ще до 10 хвилин показуватимуть старий каталог.
  Поля:
    id        — коротка латинська назва (для адреси material.html?id=...)
    title     — назва українською
    subject   — physics | geography | informatics | logic | misc | finance
    grades    — масив класів, наприклад [8] або [8, 9]
    topic     — тема програми (має збігатися з однією з SUBJECTS[...].topics)
    type      — simulation | lab | atlas | drill | game | builder | handout | tool | lesson | contour | timeline | model3d
    summary   — одне-два речення для картки
    features  — що можна робити на уроці (список)
    open      — шлях до HTML-файлу матеріалу
    download  — шлях до .zip (необов'язково)
    size      — розмір .zip, наприклад "289 КБ"
    thumb     — скриншот у assets/thumbs/ (або motif — малюнок-заглушка)
    thumbCrop — [збільшення, "точка X Y"]: обрізає скриншот 16:10, напр. [1.3, "50% 60%"]
    mobile    — true, якщо зручно працює на телефоні
    added     — дата додавання, РРРР-ММ-ДД
    sample    — true для ПРИКЛАДІВ. Їх видно на сайті з позначкою «Приклад».
                Видаліть ці записи, коли з'являться справжні матеріали.
*/
window.SIMCRAFT = {
  SUBJECTS: {
    physics: {
      name: "Фізика",
      topics: [
        "Фізичні величини",
        "Механічний рух",
        "Взаємодія тіл. Сили",
        "Тиск",
        "Робота й енергія",
        "Механічні коливання й хвилі",
        "Теплові явища",
        "Електричні явища",
        "Магнітні явища",
        "Світлові явища",
        "Молекулярна фізика"
      ]
    },
    geography: {
      name: "Географія",
      topics: ["Час і часові пояси", "Географія світу", "Материки й океани", "Фізична географія України", "Населення й адміністративний устрій", "Економічна географія України"]
    },
    informatics: {
      name: "Інформатика",
      topics: ["Безпека в Інтернеті", "Комп'ютер і програми", "Алгоритми", "Кодування даних", "Комп'ютерна графіка", "Комп'ютерні мережі"]
    },
    logic: {
      name: "Логіка",
      topics: ["Логічні операції", "Логічні задачі"]
    },
    misc: {
      name: "Різне",
      topics: ["Час і годинник", "Сприйняття й ілюзії", "Випадковість", "Моделювання"]
    },
    finance: {
      name: "Фінансова грамотність",
      topics: ["Банківські платежі й розрахунки"]
    }
  },

  TYPES: {
    simulation: "Симуляція",
    lab: "Лабораторна",
    atlas: "Атлас",
    drill: "Тренажер",
    game: "Гра",
    builder: "Конструктор",
    handout: "Роздатка",
    tool: "Інструмент",
    lesson: "Інтерактивний урок",
    contour: "Контурна карта",
    timeline: "Стрічка часу",
    model3d: "Розбірна 3D-модель"
  },

  /* Той самий тип у знахідному відмінку — для кнопки «Відкрити …» */
  TYPES_ACC: {
    simulation: "симуляцію",
    lab: "лабораторну",
    atlas: "атлас",
    drill: "тренажер",
    game: "гру",
    builder: "конструктор",
    handout: "роздатку",
    tool: "інструмент",
    lesson: "інтерактивний урок",
    contour: "контурну карту",
    timeline: "стрічку часу",
    model3d: "розбірну 3D-модель"
  },

  MATERIALS: [
    {
      id: "atlas-ukraine-8",
      title: "Інтерактивний атлас України",
      subject: "geography",
      grades: [8],
      topic: "Фізична географія України",
      type: "atlas",
      summary: "Гіпсометрична карта зі справжньої моделі рельєфу SRTM і 24 шари: від тектоніки до природних зон і населення.",
      features: [
        "Пресети під кожну тему уроку",
        "Режим опитування без підказок",
        "Контурна карта для друку",
        "Збереження карти в PNG",
        "Режим проєктора й збільшений шрифт"
      ],
      open: "apps/geography/ATLAS-UKRAINE-8/ATLAS-UKRAINE.html",
      download: "archives/Atlas%20Ukraine%208.zip",
      size: "289 КБ",
      thumb: "assets/thumbs/atlas-ukraine-8.png",
      thumbCrop: [1.25, "0% 61%"],
      sources: "SRTM, Natural Earth, © учасники OpenStreetMap",
      mobile: false,
      added: "2026-09-01"
    },
    {
      id: "atlas-9-economy",
      title: "Україна у світовій економіці",
      subject: "geography",
      grades: [9],
      topic: "Економічна географія України",
      type: "atlas",
      summary: "Первинний, вторинний і третинний сектори на одній основі: 30 шарів — від родовищ до ІТ-хабів і ВВП областей.",
      features: [
        "Електростанції за потужністю",
        "Промисловість за галузями",
        "Порти й ворота торгівлі",
        "Воєнний стан об'єктів позначено штриховкою — видно й у чорно-білому друку",
        "Контурна карта для завдань"
      ],
      open: "apps/geography/ATLAS-9-ECONOMY/ATLAS-9-ECONOMY.html",
      download: "archives/ATLAS-9-ECONOMY.zip",
      size: "173 КБ",
      thumb: "assets/thumbs/atlas-9-economy.png",
      thumbCrop: [1.4, "50% 71%"],
      sources: "Natural Earth, © учасники OpenStreetMap, Держстат",
      mobile: false,
      added: "2026-10-15"
    },
    {
      id: "internet-safety-5",
      title: "Кіберпатруль: безпечний Інтернет",
      subject: "informatics",
      grades: [5],
      topic: "Безпека в Інтернеті",
      type: "game",
      summary: "Чотири місії до уроку «Безпечне використання Інтернету. Спілкування в Інтернеті»: особисті дані, підступні повідомлення, надійний пароль і нетикет.",
      features: [
        "Месенджер-симулятор: незнайомці, фішинг, кібербулінг, «ланцюжки»",
        "«Червоні прапорці» й пояснення до кожної відповіді",
        "Перевірка пароля з оцінкою часу злому",
        "Зірки за місії й посвідчення в PDF разом із правилами",
        "Нічого не надсилає: паролі й імена лишаються на комп'ютері"
      ],
      open: "apps/informatics/INTERNET-SAFETY-5/INTERNET-SAFETY-5.html",
      download: "archives/INTERNET-SAFETY-5.zip",
      size: "35 КБ",
      thumb: "assets/thumbs/internet-safety-5.png",
      thumbCrop: [1.3, "50% 20%"],
      mobile: true,
      added: "2026-11-22"
    },
    {
      id: "internet-how-it-works-5",
      title: "Як працює глобальна мережа",
      subject: "informatics",
      grades: [5],
      topic: "Комп'ютерні мережі",
      type: "simulation",
      summary: "Що відбувається, коли вводиш адресу сайту: запит мандрує від комп'ютера до сервера й назад, пакет за пакетом.",
      features: [
        "Анімований шлях запиту й відповіді через роутер, провайдера, DNS і сервер",
        "Покроково або автоматично",
        "Клік на пристрій пояснює, що він робить",
        "Світла й темна теми"
      ],
      open: "apps/informatics/INTERNET-HOW-IT-WORKS-5/INTERNET-HOW-IT-WORKS-5.html",
      download: "archives/INTERNET-HOW-IT-WORKS-5.zip",
      size: "8 КБ",
      thumb: "assets/thumbs/internet-how-it-works-5.png",
      mobile: true,
      added: "2026-11-30"
    },
    {
      id: "network-ping-tracert-5",
      title: "Як працює глобальна мережа: ping і tracert",
      subject: "informatics",
      grades: [5],
      topic: "Комп'ютерні мережі",
      type: "simulation",
      summary: "Модель команд ping і tracert: учень обирає сервер у Києві, Німеччині чи США й бачить, яким шляхом іде пакет і скільки це триває.",
      features: [
        "Карта маршруту з роутерами, IP-адресами й затримками",
        "ping: перевірка зв'язку й час туди й назад",
        "tracert: кожен «стрибок» окремим рядком, як у консолі",
        "Пояснення пакета й TTL, регулятор швидкості"
      ],
      open: "apps/informatics/NETWORK-PING-TRACERT-5/NETWORK-PING-TRACERT-5.html",
      download: "archives/NETWORK-PING-TRACERT-5.zip",
      size: "5 КБ",
      thumb: "assets/thumbs/network-ping-tracert-5.png",
      mobile: true,
      added: "2026-11-30"
    },
    {
      id: "ip-address-8",
      title: "IP-адреса: що означають цифри",
      subject: "informatics",
      grades: [8, 9, 10, 11],
      topic: "Комп'ютерні мережі",
      type: "simulation",
      summary: "Від пристрою до Інтернету: що означає кожне число IP-адреси, чим приватна адреса відрізняється від публічної і як роутер підміняє адреси в пакеті (NAT). Простий режим для 8–9 класів і поглиблений — для 10–11.",
      features: [
        "Схема школи, дому, провайдера й Інтернету з чотирма рівнями мережі",
        "Анімація пакета: як змінюються адреси відправника й отримувача, покроково",
        "Розбір будь-якої адреси: номер мережі й пристрою, двійковий запис, маска, IPv6",
        "Тренажер із поясненнями: «чи в одній мережі», «знайди помилку в налаштуваннях»",
        "Простий і поглиблений режими, світла й темна теми"
      ],
      open: "apps/informatics/IP-ADDRESS-8/IP-ADDRESS-8.html",
      download: "archives/IP-ADDRESS-8.zip",
      size: "29 КБ",
      thumb: "assets/thumbs/ip-address-8.png",
      mobile: true,
      added: "2026-12-14"
    },
    {
      id: "slide-objects-6",
      title: "Об'єкти комп'ютерної презентації: конструктор слайда",
      subject: "informatics",
      grades: [6],
      topic: "Комп'ютер і програми",
      type: "builder",
      summary: "Учень збирає слайд з об'єктів: обирає макет, додає написи й фігури, змінює їхні властивості й виконує місії.",
      features: [
        "П'ять макетів і шість типів об'єктів: текст, зображення, фігура, таблиця, аудіо, відео",
        "Перетягування, зміна розміру й панель властивостей: розміри, положення, заливка, межа",
        "Випадкові місії для закріплення",
        "Працює з мишею та на сенсорному екрані"
      ],
      open: "apps/informatics/SLIDE-OBJECTS-6/SLIDE-OBJECTS-6.html",
      download: "archives/SLIDE-OBJECTS-6.zip",
      size: "7 КБ",
      thumb: "assets/thumbs/slide-objects-6.png",
      mobile: true,
      added: "2026-11-30"
    },
    {
      id: "heat-transfer-8",
      title: "Передача теплоти",
      subject: "physics",
      grades: [8],
      topic: "Теплові явища",
      type: "simulation",
      summary: "Три способи теплопередачі в трьох дослідах: стрижні з різних матеріалів, потоки в посудині й кімнаті, чорна й біла пластини під лампою.",
      features: [
        "Мідь, алюміній, залізо й скло: хто швидше прогріється, видно на графіку T(x)",
        "Природна й примусова конвекція з датчиками температури",
        "Випромінювання: чорна пластина поглинає, біла відбиває",
        "Картка «Що бачимо · Чому · Правило» до кожного досліду",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/HEAT-TRANSFER-8/HEAT-TRANSFER-8.html",
      download: "archives/HEAT-TRANSFER-8.zip",
      size: "20 КБ",
      thumb: "assets/thumbs/heat-transfer-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "scales-lab-7",
      title: "Вимірювання маси тіл",
      subject: "physics",
      grades: [7],
      topic: "Фізичні величини",
      type: "lab",
      summary: "Важільні терези й набір важків: перетягуйте тіло на одну шальку, важки на іншу, доки терези не врівноважаться.",
      features: [
        "Перетягування тіл і важків на шальки",
        "Коромисло нахиляється пропорційно різниці мас",
        "Сигнал рівноваги з точністю до 0,5 г",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/SCALES-LAB-7/SCALES-LAB-7.html",
      download: "archives/SCALES-LAB-7.zip",
      size: "12 КБ",
      thumb: "assets/thumbs/scales-lab-7.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "inertial-mass-7",
      title: "Маса: гравітаційна та інерційна",
      subject: "physics",
      grades: [7, 10],
      topic: "Взаємодія тіл. Сили",
      type: "simulation",
      summary: "Масу одного тіла вимірюють терезами, безменом, обертанням, візками й пружиною. На Землі, Місяці й у невагомості: безмен на Місяці «бреше», терези потребують тяжіння, а інерційні способи працюють усюди.",
      features: [
        "Гравітаційна маса: терези з гирями й безмен (побутові ваги), який на Місяці «бреше», і пояснення чому",
        "Інерційна маса: обертання на стрижні (m₁r₁ = m₀r₂) і роз'їзд візків (m₁ = m₀·s₂/s₁)",
        "10 клас: інерційні терези з пружиною, як на МКС (m = m₀·(T/T₀)²)",
        "Земля, Місяць, невагомість; три тіла з невідомою масою, перевірка відповіді й журнал",
        "Демонстраційний режим: застосунок сам показує розрахунок із підставленими числами",
        "Код варіанту (1–99): однакові тіла для всього класу; журнал зберігається в браузері",
        "Висновок про принцип еквівалентності; світла й темна теми"
      ],
      open: "apps/physics/INERTIAL-MASS-7/INERTIAL-MASS-7.html",
      download: "archives/INERTIAL-MASS-7.zip",
      size: "20 КБ",
      thumb: "assets/thumbs/inertial-mass-7.png",
      mobile: true,
      added: "2026-12-16"
    },
    {
      id: "circular-motion-7",
      title: "Рівномірний рух по колу",
      subject: "physics",
      grades: [7, 9],
      topic: "Механічний рух",
      type: "simulation",
      summary: "Точка рухається по колу: учень змінює період, частоту й радіус і бачить, як змінюються швидкість, а в 9 класі ще й доцентрове прискорення.",
      features: [
        "Повзунки періоду, частоти й радіуса; лічильник часу й обертів",
        "Вектори швидкості й прискорення, траєкторія, радіус",
        "Режими 7 і 9 класу: у 9 додано ω та a = v²/R",
        "Формули з підставленими числами, калькулятор і поле розрахунків",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/CIRCULAR-MOTION-7/CIRCULAR-MOTION-7.html",
      download: "archives/CIRCULAR-MOTION-7.zip",
      size: "10 КБ",
      thumb: "assets/thumbs/circular-motion-7.png",
      mobile: true,
      added: "2026-11-30"
    },
    {
      id: "lunolet-9",
      title: "Лунолёт: посадка на Місяць",
      subject: "physics",
      grades: [9],
      topic: "Взаємодія тіл. Сили",
      type: "simulation",
      summary: "Гра за мотивами програми для МК-61 (1985): учень покроково задає витрату палива й м'яко садить місячний модуль, порівнюючи тягу з вагою.",
      features: [
        "Три режими: вертикальний спуск, економія палива з ККД сопла, посадка на майданчик у 2D",
        "Покроковий розрахунок, як на калькуляторі: задати dm і натиснути С/П",
        "Тяга й вага модуля поруч — видно, коли він гальмує",
        "Стрічка обчислень копіюється в Excel для графіків H(t) і Vy(t)",
        "Векторний або піксельний екран, три кольори; українська й англійська"
      ],
      open: "apps/physics/LUNOLET-9/LUNOLET-9.html",
      download: "archives/LUNOLET-9.zip",
      size: "27 КБ",
      thumb: "assets/thumbs/lunolet-9.png",
      mobile: false,
      added: "2026-12-16"
    },
    {
      id: "motion-lab-7",
      title: "Лабораторія руху",
      subject: "physics",
      grades: [7],
      topic: "Механічний рух",
      type: "simulation",
      summary: "П'ять модулів з кінематики: шлях і переміщення, середня швидкість, види руху, відносність руху й графіки.",
      features: [
        "Тягніть ровер — малюється траєкторія, лічильники шляху й переміщення",
        "Середня швидкість на ділянках маршруту",
        "Відносність руху: пасажир у потязі, v = v₁ + v₂",
        "Графіки x(t) і v(t) малюються синхронно з рухом"
      ],
      open: "apps/physics/MOTION-LAB-7/MOTION-LAB-7.html",
      download: "archives/MOTION-LAB-7.zip",
      size: "24 КБ",
      thumb: "assets/thumbs/motion-lab-7.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "liquid-layers-7",
      title: "Змішування рідин різної густини",
      subject: "physics",
      grades: [7],
      topic: "Взаємодія тіл. Сили",
      type: "simulation",
      summary: "Оберіть дві рідини з двадцяти — і подивіться, чи розшаруються вони, чи змішаються, і яка опиниться зверху.",
      features: [
        "20 рідин: від бензину й олії до меду й ртуті",
        "Анімація розшарування або змішування",
        "Густини й різниця густин на панелі",
        "Таблиця густин із прикладами з життя"
      ],
      open: "apps/physics/LIQUID-LAYERS-7/LIQUID-LAYERS-7.html",
      download: "archives/LIQUID-LAYERS-7.zip",
      size: "214 КБ",
      thumb: "assets/thumbs/liquid-layers-7.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "hydrostatic-weighing-7",
      title: "Гідростатичне зважування",
      subject: "physics",
      grades: [7],
      topic: "Тиск",
      type: "lab",
      summary: "Визначення густини твердого тіла методом гідростатичного зважування за законом Архімеда.",
      features: [
        "Режим «Лабораторна робота»: учень вводить власні виміри",
        "Режим «Симуляція»: обираєте тіло й рідину — застосунок показує результат",
        "Обчислення виштовхувальної сили, об'єму й густини",
        "Порівняння з табличними густинами: з чого виготовлене тіло"
      ],
      open: "apps/physics/HYDROSTATIC-WEIGHING-7/HYDROSTATIC-WEIGHING-7.html",
      download: "archives/HYDROSTATIC-WEIGHING-7.zip",
      size: "18 КБ",
      thumb: "assets/thumbs/hydrostatic-weighing-7.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "ship-archimedes-7",
      title: "Закон Архімеда: корабель і повітряна куля",
      subject: "physics",
      grades: [7],
      topic: "Тиск",
      type: "simulation",
      summary: "Чому плаває судно і піднімається повітряна куля: змінюйте розміри, масу й вантаж і стежте за силами.",
      features: [
        "Судно у воді: довжина, висота борту, маса, вантаж",
        "Повітряна куля: підіймальна сила",
        "Сили на схемі й формула закону Архімеда",
        "Українська й англійська"
      ],
      open: "apps/physics/SHIP-ARCHIMEDES-7/SHIP-ARCHIMEDES-7.html",
      download: "archives/SHIP-ARCHIMEDES-7.zip",
      size: "204 КБ",
      thumb: "assets/thumbs/ship-archimedes-7.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "metre-cube-5",
      title: "Від сантиметра до метра кубічного",
      subject: "physics",
      grades: [5, 6, 7, 8, 9],
      topic: "Фізичні величини",
      type: "simulation",
      summary: "3D-демонстрація: кубики по 1 см шикуються в ряд, ряди — у квадрат, квадрати — у куб. Чому 1 м = 100 см, але 1 м² = 10 000 см², а 1 м³ = 1 000 000 см³.",
      features: [
        "Три етапи: довжина (1D), площа (2D), об'єм (3D) з лічильником і розмірними лініями",
        "Пауза наприкінці кожного етапу, відповідь з'являється після нього — можна спершу вгадати",
        "Кубик 1 дм: 1 м³ = 1000 дм³ = 1000 л",
        "Сцену можна обертати й наближати до кожного кубика",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/METRE-CUBE-5/METRE-CUBE-5.html",
      download: "archives/METRE-CUBE-5.zip",
      size: "17 КБ",
      thumb: "assets/thumbs/metre-cube-5.png",
      mobile: true,
      added: "2026-12-11"
    },
    {
      id: "floating-bodies-7",
      title: "Умови плавання тіл",
      subject: "physics",
      grades: [7],
      topic: "Тиск",
      type: "simulation",
      summary: "Тоне, плаває всередині чи спливає? Учень передбачає, відпускає кубик у рідину і порівнює густину тіла з густиною рідини.",
      features: [
        "12 тіл (від корка до золота) і 8 рідин (від бензину до ртуті)",
        "Спершу передбачення, потім перевірка з поясненням",
        "Сили Fт, FA і N на кубику, частка зануреного об'єму Vзан / V = ρт / ρр",
        "Кубик можна тягнути мишею чи пальцем",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/FLOATING-BODIES-7/FLOATING-BODIES-7.html",
      download: "archives/FLOATING-BODIES-7.zip",
      size: "18 КБ",
      thumb: "assets/thumbs/floating-bodies-7.png",
      mobile: true,
      added: "2026-12-10"
    },
    {
      id: "gas-buoyancy-7",
      title: "Плавучість газів",
      subject: "physics",
      grades: [7],
      topic: "Тиск",
      type: "simulation",
      summary: "Закон Архімеда для газів: бульбашка з одного газу спливає, опускається чи зависає в іншому.",
      features: [
        "8 газів — від водню до вуглекислого газу",
        "Бульбашка рухається залежно від різниці густин",
        "Таблиця густин газів",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/GAS-BUOYANCY-7/GAS-BUOYANCY-7.html",
      download: "archives/GAS-BUOYANCY-7.zip",
      size: "208 КБ",
      thumb: "assets/thumbs/gas-buoyancy-7.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "barometer-aneroid-7",
      title: "Барометр-анероїд: будова",
      subject: "physics",
      grades: [7],
      topic: "Тиск",
      type: "model3d",
      summary: "Розбірна 3D-модель барометра-анероїда: повзунок розносить прилад на 10 вузлів, а зміна атмосферного тиску стискає коробку Віді й повертає стрілку.",
      features: [
        "Рознесений вигляд: повзунок від зібраного приладу до окремих деталей",
        "Виносні підписи; клік по деталі — пояснення її ролі у вимірюванні тиску",
        "Повзунок атмосферного тиску: стрілка показує мм рт. ст. і гПа",
        "Модель обертається й масштабується мишею або пальцем",
        "Українська й англійська (перемикач UA / EN)"
      ],
      open: "apps/physics/BAROMETER-ANEROID-7/BAROMETER-ANEROID-7.html",
      download: "archives/BAROMETER-ANEROID-7.zip",
      size: "197 КБ",
      thumb: "assets/thumbs/barometer-aneroid-7.png",
      mobile: false,
      added: "2026-12-17"
    },
    {
      id: "thermal-expansion-8",
      title: "Теплове розширення речовин",
      subject: "physics",
      grades: [8],
      topic: "Теплові явища",
      type: "simulation",
      summary: "Як розширюються під час нагрівання тверді тіла, рідини й гази — три наочні досліди.",
      features: [
        "Тверді тіла: кулі, що стуляються, і латунний стрижень зі стрілкою",
        "Рідини: стовпчик у капілярі, як у термометрі",
        "Нагрівання й охолодження одним повзунком",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/THERMAL-EXPANSION-8/THERMAL-EXPANSION-8.html",
      download: "archives/THERMAL-EXPANSION-8.zip",
      size: "20 КБ",
      thumb: "assets/thumbs/thermal-expansion-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "temperature-scales-8",
      title: "Конвертер температур",
      subject: "physics",
      grades: [8],
      topic: "Теплові явища",
      type: "tool",
      summary: "Цельсій, Фаренгейт, Кельвін і Ранкін одночасно: змініть одне значення — решта перерахуються.",
      features: [
        "Чотири шкали з полями й повзунками",
        "Цілі або дробові значення",
        "Довідка з історією кожної шкали",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/TEMPERATURE-SCALES-8/TEMPERATURE-SCALES-8.html",
      download: "archives/TEMPERATURE-SCALES-8.zip",
      size: "13 КБ",
      thumb: "assets/thumbs/temperature-scales-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "ice-melting-8",
      title: "Питома теплота плавлення льоду",
      subject: "physics",
      grades: [8],
      topic: "Теплові явища",
      type: "lab",
      summary: "Віртуальна лабораторна робота: від підготовки й вимірювань до обчислення λ за рівнянням теплового балансу.",
      features: [
        "Два режими: віртуальний експеримент і лабораторна робота з власними даними",
        "П'ять етапів: підготовка, експеримент, обчислення, результати, рефлексія",
        "Інструктаж з техніки безпеки",
        "Порівняння з табличним значенням і похибка"
      ],
      open: "apps/physics/ICE-MELTING-8/ICE-MELTING-8.html",
      download: "archives/ICE-MELTING-8.zip",
      size: "14 КБ",
      thumb: "assets/thumbs/ice-melting-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "tribo-charge-8",
      title: "Електризація тертям",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Що натираємо і чим натираємо: учень потирає ебоніт хутром чи скло шовком і бачить, як електрони переходять з тіла на тіло, а сума зарядів лишається нульовою.",
      features: [
        "11 намальованих речовин із трибоелектричного ряду: скло, ебоніт, бурштин, гребінець, хутро, шовк, волосся…",
        "Тертя кнопкою або мишею, електрони перелітають з тіла на тіло",
        "Заряди q₁ і q₂ у нКл, число електронів і закон збереження q₁ + q₂ = 0",
        "Повний трибоелектричний ряд з підручника (рис. 27.2) у довідці",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/TRIBO-CHARGE-8/TRIBO-CHARGE-8.html",
      download: "archives/TRIBO-CHARGE-8.zip",
      size: "25 КБ",
      thumb: "assets/thumbs/tribo-charge-8.png",
      mobile: true,
      added: "2026-11-29"
    },
    {
      id: "electroscope-8",
      title: "Електроскоп. Провідники і заземлення",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Електроскоп у розрізі: учень підносить скляну й ебонітову палички, торкається, заземлює пальцем і бачить, як вільні електрони рухаються в металі й не рухаються в діелектрику.",
      features: [
        "Електризація через вплив, дотиком і заземлення; пари «+ −» і вільні електрони",
        "Покроково: заряджання через вплив і пояснення, чому важливий порядок дій",
        "Визначення знаку заряду: «кут ↑» або «кут ↓»; електроскоп або електрометр",
        "Металевий і пластмасовий стрижень; два електроскопи з дротом, лінійкою, деревом, рукою",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/ELECTROSCOPE-8/ELECTROSCOPE-8.html",
      download: "archives/ELECTROSCOPE-8.zip",
      size: "29 КБ",
      thumb: "assets/thumbs/electroscope-8.png",
      mobile: true,
      added: "2026-12-16"
    },
    {
      id: "conductors-8",
      title: "Провідник чи діелектрик?",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Готове коло з батарейкою, лампочкою й затискачами: учень кладе між ними скріпку, монету, олівець, витирачку чи купюру й дивиться, чи світиться лампочка, а лупа показує вільні електрони всередині.",
      features: [
        "10 предметів: метали, графіт і діелектрики; лампочка яскраво, слабко або не світиться",
        "Режим «Спершу припущення» з позначками ✓ / ✗",
        "Лупа: хаотичний рух електронів і повільне зміщення від «−» до «+», шлях одного електрона",
        "Таблиця результатів і підсумок «Провідники / Діелектрики»",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/CONDUCTORS-8/CONDUCTORS-8.html",
      download: "archives/CONDUCTORS-8.zip",
      size: "21 КБ",
      thumb: "assets/thumbs/conductors-8.png",
      mobile: true,
      added: "2026-12-16"
    },
    {
      id: "field-lines-8",
      title: "Силові лінії електричного поля",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Учень кладе на поле заряди й пересуває їх, а силові лінії одразу перемальовуються: виходять із «+», закінчуються на «−», густішають там, де поле сильніше.",
      features: [
        "Заряди «+1», «+2», «−1», «−2» перетягують на поле, 8 ліній на одиницю заряду",
        "Готові картини з підручника: одна «+», одна «−», «+» і «−», «+» і «+», дві пластини",
        "Стрілки в сітці і пробний заряд зі стрілкою сили та шкалою «слабке — сильне поле»",
        "Порошинка між пластинами рухається до пластини з протилежним зарядом",
        "Без чисел і одиниць поля; українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/FIELD-LINES-8/FIELD-LINES-8.html",
      download: "archives/FIELD-LINES-8.zip",
      size: "19 КБ",
      thumb: "assets/thumbs/field-lines-8.png",
      mobile: true,
      added: "2026-12-16"
    },
    {
      id: "coulomb-law-8",
      title: "Закон Кулона",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Дві заряджені кульки на лінійці: учень змінює заряди й відстань і бачить, як змінюється сила взаємодії. Рахує в нКл, см і мкН, як у задачах.",
      features: [
        "Заряди від −50 до +50 нКл, відстань від 1 до 60 см, кульку можна перетягувати пальцем",
        "Сила в мкН, мН або Н, стрілки однакової довжини, масштаб ×1 / ×10 / ×100",
        "Кнопка «Торкнутися»: електрони перебігають, заряд ділиться порівну, закон збереження",
        "Дотик незарядженою кулькою, таблиця вимірів, формула з поточними числами",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/COULOMB-LAW-8/COULOMB-LAW-8.html",
      download: "archives/COULOMB-LAW-8.zip",
      size: "19 КБ",
      thumb: "assets/thumbs/coulomb-law-8.png",
      mobile: true,
      added: "2026-12-16"
    },
    {
      id: "current-sources-8",
      title: "Джерела струму",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "ГЕС, вітряк, сонячна панель, термопара чи батарейка: учень регулює воду, вітер, сонце або полум'я й бачить, яка енергія перетворюється на електричну і як світиться лампочка.",
      features: [
        "5 джерел струму з анімацією: турбіна, лопаті, фотони, полум'я, хімічна реакція",
        "Ланцюжок перетворень енергії: механічна, світлова, теплова чи хімічна → електрична → світло й тепло",
        "Лампа, вольтметр, амперметр і ключ: U, I та P = U·I змінюються від повзунка",
        "Одна термопара дає мілівольти, батарея зі 100 — запалює лампу; батарейки розряджаються",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/CURRENT-SOURCES-8/CURRENT-SOURCES-8.html",
      download: "archives/CURRENT-SOURCES-8.zip",
      size: "27 КБ",
      thumb: "assets/thumbs/current-sources-8.png",
      mobile: true,
      added: "2026-12-15"
    },
    {
      id: "electron-counter-8",
      title: "Лічильник електронів",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Електрони проходять крізь переріз проводу, лічильник рахує їх за секунду. Звідси q = N·e і сила струму — і порівняння з амперметром.",
      features: [
        "Збільшений провід: електрони рухаються, атоми металу стоять, лічильник і секундомір на перерізі",
        "1–4 батарейки: що більше батарейок, то частіше проходять електрони й більша сила струму",
        "Обчислення крок за кроком: N → q = N·e → I = q/t і покази амперметра",
        "Режим «Порахуй сам»: учень 5 секунд рахує електрони, обчислює q та I, застосунок перевіряє",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/ELECTRON-COUNTER-8/ELECTRON-COUNTER-8.html",
      download: "archives/ELECTRON-COUNTER-8.zip",
      size: "15 КБ",
      thumb: "assets/thumbs/electron-counter-8.png",
      mobile: true,
      added: "2026-12-15"
    },
    {
      id: "circuit-reading-8",
      title: "Читаю схему",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "drill",
      summary: "10 коротких завдань з автоперевіркою: за малюнком кола скласти схему з умовних знаків і за схемою знайти правильний малюнок.",
      features: [
        "Перетягування знаків на схему (на телефоні — дотик до знака, потім до місця)",
        "Вибір малюнка з чотирьох із поясненням кожної помилки",
        "Елемент, батарея, лампа, ключ, дзвоник, резистор, амперметр, вольтметр; наприкінці — паралельні вітки",
        "Підсумок «N з 10» з ім'ям і датою — для знімка екрана вчителеві",
        "Завдання для конкретного заняття: ?tasks=1, ?tasks=1-5 тощо",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/CIRCUIT-READING-8/CIRCUIT-READING-8.html",
      download: "archives/CIRCUIT-READING-8.zip",
      size: "18 КБ",
      thumb: "assets/thumbs/circuit-reading-8.png",
      mobile: true,
      added: "2026-12-15"
    },
    {
      id: "flashlight-circuit-8",
      title: "Ліхтарик: коло і схема",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Ліхтарик у розрізі й поруч його схема: натискаєш кнопку — лампа світиться, а той самий шлях струму підсвічується і в ліхтарику, і на схемі.",
      features: [
        "Однакові позначки A, B, C у ліхтарику й на схемі; наведи на деталь — підсвітиться її умовний знак",
        "Перемикач «рух електронів / напрям струму»",
        "Батарейку можна вставити навпаки, контакт чи провідник — роз'єднати",
        "Лампа розжарювання або світлодіод, який світить лише в один бік",
        "Умовні позначення з підручника; українська й англійська, світла й темна теми"
      ],
      open: "apps/physics/FLASHLIGHT-CIRCUIT-8/FLASHLIGHT-CIRCUIT-8.html",
      download: "archives/FLASHLIGHT-CIRCUIT-8.zip",
      size: "19 КБ",
      thumb: "assets/thumbs/flashlight-circuit-8.png",
      mobile: true,
      added: "2026-12-15"
    },
    {
      id: "galvanic-cell-8",
      title: "Гальванічний елемент",
      subject: "physics",
      grades: [8],
      topic: "Електричні явища",
      type: "simulation",
      summary: "Два метали в електроліті й лампочка: звідки береться струм і від чого залежить напруга батареї.",
      features: [
        "12 металів з електрохімічного ряду й кілька електролітів",
        "Напруга, сила струму й яскравість лампи в реальному часі",
        "Навчальний режим із покроковим поясненням",
        "5 задач на кшталт «отримай напругу понад 1 В»"
      ],
      open: "apps/physics/GALVANIC-CELL-8/GALVANIC-CELL-8.html",
      download: "archives/GALVANIC-CELL-8.zip",
      size: "20 КБ",
      thumb: "assets/thumbs/galvanic-cell-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "electric-circuit-7",
      title: "Тренажер «Електричне коло»",
      subject: "physics",
      grades: [7],
      topic: "Електричні явища",
      type: "builder",
      summary: "Зберіть коло з резисторів, ламп, ключів і приладів — застосунок розрахує струми й напруги або перевірить ваші відповіді.",
      features: [
        "8 елементів: резистор, батарея, лампа, ключ, амперметр, вольтметр, реостат, запобіжник",
        "Послідовне, паралельне й мішане з'єднання",
        "Режим задач: учень вводить I, U, R — помилки підсвічуються",
        "Анімація струму, коротке замикання, перегоряння запобіжника"
      ],
      open: "apps/physics/ELECTRIC-CIRCUIT-7/ELECTRIC-CIRCUIT-7.html",
      download: "archives/ELECTRIC-CIRCUIT-7.zip",
      size: "46 КБ",
      thumb: "assets/thumbs/electric-circuit-7.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "optics-lab-9",
      title: "Оптична лабораторія",
      subject: "physics",
      grades: [9],
      topic: "Світлові явища",
      type: "simulation",
      summary: "Лінзи, окуляри, мікроскоп і телескоп: тягніть предмет і дивіться, як будується зображення.",
      features: [
        "Збиральна й розсіювальна лінзи, хід променів",
        "Короткозорість і далекозорість та їх корекція",
        "Мікроскоп і телескоп Кеплера й Галілея",
        "Конструктор: скільки завгодно лінз"
      ],
      open: "apps/physics/OPTICS-LAB-9/OPTICS-LAB-9.html",
      download: "archives/OPTICS-LAB-9.zip",
      size: "32 КБ",
      thumb: "assets/thumbs/optics-lab-9.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "gas-laws-10",
      title: "Лабораторія газових законів",
      subject: "physics",
      grades: [10],
      topic: "Молекулярна фізика",
      type: "simulation",
      summary: "Тиск газу виникає з ударів частинок у симуляції — і з них же «самі» з'являються закони Бойля–Маріотта, Гей-Люссака й Шарля.",
      features: [
        "Модель газу: манометр рахує реальні зіткнення частинок",
        "Ізотермічний, ізобарний та ізохорний процеси з графіками",
        "Пісочниця з рівнянням Менделєєва–Клапейрона",
        "Різні гази: H₂, He, N₂, O₂, CO₂"
      ],
      open: "apps/physics/GAS-LAWS-10/GAS-LAWS-10.html",
      download: "archives/GAS-LAWS-10.zip",
      size: "19 КБ",
      thumb: "assets/thumbs/gas-laws-10.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "clipboard-5",
      title: "Буфер обміну",
      subject: "informatics",
      grades: [5, 6],
      topic: "Комп'ютер і програми",
      type: "simulation",
      summary: "Що відбувається, коли натискаєте Копіювати, Вирізати й Вставити: два документи й «комірка пам'яті» між ними.",
      features: [
        "Простий режим: одна комірка буфера",
        "Розширений режим: журнал скопійованого, як у Windows",
        "Працюють Ctrl+C, Ctrl+X, Ctrl+V",
        "Підказки до кожного кроку"
      ],
      open: "apps/informatics/CLIPBOARD-5/CLIPBOARD-5.html",
      download: "archives/CLIPBOARD-5.zip",
      size: "13 КБ",
      thumb: "assets/thumbs/clipboard-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "pc-system-unit-5",
      title: "Будова системного блоку ПК",
      subject: "informatics",
      grades: [5],
      topic: "Комп'ютер і програми",
      type: "model3d",
      summary: "Розбірна 3D-модель системного блоку: корпус розходиться на 13 вузлів — материнська плата, процесор, пам'ять, відеокарта, накопичувачі, блок живлення й охолодження.",
      features: [
        "Рознесений вигляд: кнопки «Зібрати», «Розібрати» й автопоказ",
        "Виносні підписи до кожного вузла",
        "Клік по деталі — призначення й характеристики",
        "Модель обертається й масштабується мишею",
        "Українська й англійська (перемикач UA / EN)"
      ],
      open: "apps/informatics/PC-SYSTEM-UNIT-5/PC-SYSTEM-UNIT-5.html",
      download: "archives/PC-SYSTEM-UNIT-5.zip",
      size: "196 КБ",
      thumb: "assets/thumbs/pc-system-unit-5.png",
      mobile: false,
      added: "2026-12-17"
    },
    {
      id: "two-roads-5",
      title: "Дві дороги",
      subject: "informatics",
      grades: [5, 6, 7, 8],
      topic: "Алгоритми",
      type: "simulation",
      summary: "Підручникова блок-схема проти того, як рішення приймають насправді: обираємо дорогу з урахуванням собаки, спеки, дощу й часу доби.",
      features: [
        "Блок-схема, що розростається з кожною новою умовою",
        "Оцінка балами: кожна умова має свою вагу",
        "Автоматичний сценарій для показу на уроці",
        "Перша частина серії «Алгоритми прийняття рішень»"
      ],
      open: "apps/informatics/TWO-ROADS-5/TWO-ROADS-5.html",
      download: "archives/TWO-ROADS-5.zip",
      size: "13 КБ",
      thumb: "assets/thumbs/two-roads-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "robot-road-5",
      title: "Робот переходить дорогу",
      subject: "informatics",
      grades: [5, 6, 7, 8],
      topic: "Алгоритми",
      type: "simulation",
      summary: "Друга частина серії: робот кілька разів на секунду вирішує, чи переходити дорогу, а його камера в туман бачить погано.",
      features: [
        "Дерево рішень росте від 2 до 32 гілок",
        "Зважені бали замість «якщо–то»",
        "Сенсори помиляються: туман, вантажівка закриває огляд",
        "Автоматичний сценарій для показу на уроці"
      ],
      open: "apps/informatics/ROBOT-ROAD-5/ROBOT-ROAD-5.html",
      download: "archives/ROBOT-ROAD-5.zip",
      size: "21 КБ",
      thumb: "assets/thumbs/robot-road-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "color-models-7",
      title: "Кольорові моделі",
      subject: "informatics",
      grades: [7],
      topic: "Комп'ютерна графіка",
      type: "simulation",
      summary: "RGB, HSL і CMYK на одному екрані: змішуйте кольори повзунками й порівнюйте, як колір утворюється на екрані й на папері.",
      features: [
        "Змішувач у моделях RGB, HSL і CMYK",
        "Адитивне й субтрактивне змішування",
        "Колірне коло й конвертер між моделями",
        "Екран проти друку"
      ],
      open: "apps/informatics/COLOR-MODELS-7/COLOR-MODELS-7.html",
      download: "archives/COLOR-MODELS-7.zip",
      size: "18 КБ",
      thumb: "assets/thumbs/color-models-7.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "color-on-screen-7",
      title: "Колір на екрані",
      subject: "informatics",
      grades: [7],
      topic: "Комп'ютерна графіка",
      type: "simulation",
      summary: "Скільки бітів потрібно на колір: від 1-бітного зображення до True Color, а також які кольори екран узагалі не може показати.",
      features: [
        "Глибина кольору: та сама картинка з різною кількістю бітів",
        "Діаграма охвату CIE 1931",
        "Палітри інтерфейсу на макеті застосунку"
      ],
      open: "apps/informatics/COLOR-ON-SCREEN-7/COLOR-ON-SCREEN-7.html",
      download: "archives/COLOR-ON-SCREEN-7.zip",
      size: "26 КБ",
      thumb: "assets/thumbs/color-on-screen-7.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "rle-compression-8",
      title: "Стиснення RLE",
      subject: "informatics",
      grades: [8],
      topic: "Кодування даних",
      type: "simulation",
      summary: "Стиснення без втрат методом довжин серій: малюйте чорно-білу картинку й дивіться, на скільки зменшився її розмір.",
      features: [
        "Малювання по клітинках або пензлем",
        "Ручне введення рядка й завантаження зображення",
        "Розмір до й після, коефіцієнт стиснення",
        "Порівняння з нестиснутим зображенням"
      ],
      open: "apps/informatics/RLE-COMPRESSION-8/RLE-COMPRESSION-8.html",
      download: "archives/RLE-COMPRESSION-8.zip",
      size: "16 КБ",
      thumb: "assets/thumbs/rle-compression-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "lz77-compression-8",
      title: "Словникове стиснення LZ77",
      subject: "informatics",
      grades: [8],
      topic: "Кодування даних",
      type: "simulation",
      summary: "Як архіватори замінюють повтори в тексті посиланнями назад: текст перетворюється на кортежі (відстань, довжина, символ).",
      features: [
        "Готові приклади: abracadabra, banananabread, абракадабра",
        "Покрокове стиснення",
        "Розбір кожного кортежу",
        "Декодування назад і перевірка з оригіналом"
      ],
      open: "apps/informatics/LZ77-COMPRESSION-8/LZ77-COMPRESSION-8.html",
      download: "archives/LZ77-COMPRESSION-8.zip",
      size: "9 КБ",
      thumb: "assets/thumbs/lz77-compression-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "quadratic-algorithm-8",
      title: "Алгоритм квадратного рівняння",
      subject: "informatics",
      grades: [8],
      topic: "Алгоритми",
      type: "simulation",
      summary: "Чотири рівні одного алгоритму: від наївної формули до повного розв'язання з дискримінантом, лінійним випадком і комплексними коренями.",
      features: [
        "Блок-схема, псевдокод і пояснення для кожного рівня",
        "Свої коефіцієнти a, b, c і покрокове виконання",
        "Видно, як кожна умова додає гілки"
      ],
      open: "apps/informatics/QUADRATIC-ALGORITHM-8/QUADRATIC-ALGORITHM-8.html",
      download: "archives/QUADRATIC-ALGORITHM-8.zip",
      size: "19 КБ",
      thumb: "assets/thumbs/quadratic-algorithm-8.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "wolf-goat-cabbage-5",
      title: "Вовк, коза і капуста",
      subject: "logic",
      grades: [5, 6, 7],
      topic: "Логічні задачі",
      type: "game",
      summary: "Стара задача про перевезення: як переправити всіх на інший берег, щоб ніхто нікого не з'їв.",
      features: [
        "Лічильник ходів",
        "Підказка, якщо застрягли",
        "Можна грати на телефоні"
      ],
      open: "apps/logic/WOLF-GOAT-CABBAGE-5/WOLF-GOAT-CABBAGE-5.html",
      download: "archives/WOLF-GOAT-CABBAGE-5.zip",
      size: "6 КБ",
      thumb: "assets/thumbs/wolf-goat-cabbage-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "water-jugs-5",
      title: "Задача про глечики",
      subject: "logic",
      grades: [5, 6, 7],
      topic: "Логічні задачі",
      type: "game",
      summary: "Як відміряти рівно 4 л, маючи лише глечики на 5 і 3 літри? Наповнюйте, виливайте, переливайте.",
      features: [
        "Три задачі: 5 + 3 → 4 л, 10 + 7 → 4 л, 8 + 5 + 3 → 4 л",
        "Лічильник ходів і підказка",
        "Керування клацанням: наповнити, вилити, перелити"
      ],
      open: "apps/logic/WATER-JUGS-5/WATER-JUGS-5.html",
      download: "archives/WATER-JUGS-5.zip",
      size: "8 КБ",
      thumb: "assets/thumbs/water-jugs-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "paper-race-5",
      title: "Перегони на папері",
      subject: "logic",
      grades: [5],
      topic: "Логічні задачі",
      type: "game",
      summary: "Гра в клітинку для двох або проти комп'ютера: розганяйся й гальмуй по одній клітинці за хід і не вилітай із траси.",
      features: [
        "Свою трасу можна намалювати або взяти готовий приклад",
        "Суперник: друг за тим самим комп'ютером або комп'ютер",
        "Підказки зі швидкістю й можливими ходами, їх можна вимкнути",
        "Гумка й очищення поля",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/logic/PAPER-RACE-5/PAPER-RACE-5.html",
      download: "archives/PAPER-RACE-5.zip",
      size: "7 КБ",
      thumb: "assets/thumbs/paper-race-5.png",
      mobile: true,
      added: "2026-11-30"
    },
    {
      id: "hanoi-tower-5",
      title: "Ханойська вежа",
      subject: "logic",
      grades: [5, 6, 7],
      topic: "Логічні задачі",
      type: "game",
      summary: "Перенесіть піраміду дисків на інший стовп, не кладучи більший диск на менший.",
      features: [
        "Від 3 до 7 дисків, мінімальна кількість ходів на екрані",
        "Авторозв'язання з регульованою швидкістю",
        "Лічильник ходів і секундомір"
      ],
      open: "apps/logic/HANOI-TOWER-5/HANOI-TOWER-5.html",
      download: "archives/HANOI-TOWER-5.zip",
      size: "8 КБ",
      thumb: "assets/thumbs/hanoi-tower-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "fifteen-puzzle-5",
      title: "П'ятнашки",
      subject: "logic",
      grades: [5, 6, 7],
      topic: "Логічні задачі",
      type: "game",
      summary: "Класична головоломка: розставте плитки від 1 до 15 по порядку, пересуваючи їх у порожню клітинку.",
      features: [
        "Лічильник ходів і секундомір",
        "Підказка наступного ходу",
        "Авторозв'язання"
      ],
      open: "apps/logic/FIFTEEN-PUZZLE-5/FIFTEEN-PUZZLE-5.html",
      download: "archives/FIFTEEN-PUZZLE-5.zip",
      size: "7 КБ",
      thumb: "assets/thumbs/fifteen-puzzle-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "coin-puzzle-5",
      title: "Монетна головоломка",
      subject: "logic",
      grades: [5, 6, 7],
      topic: "Логічні задачі",
      type: "game",
      summary: "Усі монети лежать орлом догори. Перевертаючи рівно 3 за хід, зробіть усі решкою — і за найменшу кількість ходів.",
      features: [
        "Від 3 до 17 монет або своє число",
        "Оптимальна кількість ходів для кожного випадку",
        "Пояснення, чому деякі варіанти здаються «неможливими»"
      ],
      open: "apps/logic/COIN-PUZZLE-5/COIN-PUZZLE-5.html",
      download: "archives/COIN-PUZZLE-5.zip",
      size: "12 КБ",
      thumb: "assets/thumbs/coin-puzzle-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "bashe-game-5",
      title: "Гра Баше",
      subject: "logic",
      grades: [5, 6, 7],
      topic: "Логічні задачі",
      type: "game",
      summary: "Гравці по черзі беруть палички, хто забере останню — програє. Чи є виграшна стратегія?",
      features: [
        "Від 2 до 21 палички, від 2 до 4 за хід",
        "Хто починає: гравець, комп'ютер чи випадково",
        "Комп'ютер грає за стратегією або навмання",
        "Рахунок ігор"
      ],
      open: "apps/logic/BASHE-GAME-5/BASHE-GAME-5.html",
      download: "archives/BASHE-GAME-5.zip",
      size: "11 КБ",
      thumb: "assets/thumbs/bashe-game-5.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "mastermind-5",
      title: "Майстер кольорів",
      subject: "logic",
      grades: [5, 6, 7],
      topic: "Логічні задачі",
      type: "game",
      summary: "«Бики й корови» з кольоровими кульками: вгадайте приховану комбінацію за підказками після кожної спроби.",
      features: [
        "Чотири рівні складності",
        "Бик — колір і місце правильні, корова — лише колір",
        "На легких рівнях — повні пояснення кожної спроби"
      ],
      open: "apps/logic/MASTERMIND-5/MASTERMIND-5.html",
      download: "archives/MASTERMIND-5.zip",
      size: "9 КБ",
      thumb: "assets/thumbs/mastermind-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "clock-trainer-5",
      title: "Годинник: тренажер визначення часу",
      subject: "misc",
      grades: [5],
      topic: "Час і годинник",
      type: "drill",
      summary: "Аналоговий і цифровий годинник поруч: учні ставлять стрілки, вписують час цифрами й виконують вправи.",
      features: [
        "Вільний режим, «Постав на аналоговому», «Впиши цифрами»",
        "Вправи: вибери годинник, вибери час, розстав за порядком, з'єднай пари",
        "12- і 24-годинний формат",
        "Складність: від цілих годин до кроку в 1 хвилину"
      ],
      open: "apps/misc/CLOCK-TRAINER-5/CLOCK-TRAINER-5.html",
      download: "archives/CLOCK-TRAINER-5.zip",
      size: "10 КБ",
      thumb: "assets/thumbs/clock-trainer-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "time-zones-6",
      title: "24 часові пояси Землі",
      subject: "geography",
      grades: [6, 8],
      topic: "Час і часові пояси",
      type: "simulation",
      summary: "Усі пояси від UTC−11 до UTC+12 в одному ряду з годинниками, що йдуть наживо. Лондон (UTC±0) — точка відліку.",
      features: [
        "Поясний час (модель) і реальний місцевий час",
        "Порівняння двох міст",
        "Вікторина «Вгадай час»",
        "Посилання на вебкамери в різних поясах"
      ],
      open: "apps/geography/TIME-ZONES-6/TIME-ZONES-6.html",
      download: "archives/TIME-ZONES-6.zip",
      size: "10 КБ",
      thumb: "assets/thumbs/time-zones-6.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "ukraine-map-8",
      title: "Векторна карта України",
      subject: "geography",
      grades: [8, 9],
      topic: "Населення й адміністративний устрій",
      type: "atlas",
      summary: "Області України на векторній карті: населення, площа й густота населення, порівняння регіонів і власні позначки.",
      features: [
        "Чотири режими: регіони, населення, площа, густота",
        "Картка області: центр, населення, площа, густота",
        "Порівняння двох регіонів",
        "Шари для написів, точок і ліній, збереження в PNG"
      ],
      open: "apps/geography/UKRAINE-MAP-8/UKRAINE-MAP-8.html",
      download: "archives/UKRAINE-MAP-8.zip",
      size: "63 КБ",
      thumb: "assets/thumbs/ukraine-map-8.png",
      sources: "MapSVG, Держстат (на 1 січня 2022 року)",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "map-projections-8",
      title: "Картографічні проєкції",
      subject: "geography",
      grades: [6, 7, 8],
      topic: "Географія світу",
      type: "simulation",
      summary: "Як поверхня кулі стає плоскою картою: циліндрична, конічна, азимутальна й умовні проєкції крок за кроком. Чому карта завжди має спотворення.",
      features: [
        "Покроково: глобус → фігура → перенесення точок → розгортка → карта",
        "Лінія або точка дотику, де спотворень немає",
        "Кола спотворень і порівняння розмірів (Гренландія й Африка)",
        "Рівень «докладніше»: рівнокутна, рівновелика, рівнопроміжна проєкції, Меркатор, Мольвейде, Вінкель",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/geography/MAP-PROJECTIONS-8/MAP-PROJECTIONS-8.html",
      download: "archives/MAP-PROJECTIONS-8.zip",
      size: "47 КБ",
      thumb: "assets/thumbs/map-projections-8.png",
      sources: "Natural Earth 1:50 млн (суспільне надбання)",
      mobile: true,
      added: "2026-12-16"
    },
    {
      id: "optical-illusions-5",
      title: "Оптичні ілюзії",
      subject: "misc",
      grades: [5, 6, 7, 8, 9],
      topic: "Сприйняття й ілюзії",
      type: "simulation",
      summary: "Дев'ятнадцять класичних ілюзій з регулятором, що прибирає обман: перевірте самі, що очі помиляються, і дізнайтеся чому.",
      features: [
        "Розмір і довжина, лінії та форма, колір і яскравість, контури, рух",
        "Регулятор знімає ілюзію просто на фігурі",
        "Автор і рік кожної ілюзії",
        "Українська й англійська, світла й темна теми"
      ],
      open: "apps/misc/OPTICAL-ILLUSIONS-5/OPTICAL-ILLUSIONS-5.html",
      download: "archives/OPTICAL-ILLUSIONS-5.zip",
      size: "34 КБ",
      thumb: "assets/thumbs/optical-illusions-5.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "entropy-rng-8",
      title: "Генератор випадкових чисел ENTROPY",
      subject: "misc",
      grades: [8, 9],
      topic: "Випадковість",
      type: "simulation",
      summary: "Випадкові числа не з Math.random(), а з рухів мишки: видно, як накопичується ентропія і звідки береться випадковість.",
      features: [
        "Цілі, дробові й HEX-числа в будь-якому діапазоні",
        "Від 1 до 1000 чисел за раз",
        "Індикатор накопиченої ентропії",
        "Копіювання послідовності у форматі Python, Java та інших мов"
      ],
      open: "apps/misc/ENTROPY-RNG-8/ENTROPY-RNG-8.html",
      download: "archives/ENTROPY-RNG-8.zip",
      size: "17 КБ",
      thumb: "assets/thumbs/entropy-rng-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "digital-evolution-8",
      title: "Цифрова еволюція",
      subject: "misc",
      grades: [8, 9],
      topic: "Моделювання",
      type: "simulation",
      summary: "Цифрові організми змагаються за їжу: швидкі витрачають більше енергії, ощадливі виживають довше. Природний відбір на екрані.",
      features: [
        "Геном із двох ознак: швидкість і ефективність",
        "Мутації під час поділу",
        "Регулятори мутацій і кількості їжі",
        "Середні значення популяції наживо"
      ],
      open: "apps/misc/DIGITAL-EVOLUTION-8/DIGITAL-EVOLUTION-8.html",
      download: "archives/DIGITAL-EVOLUTION-8.zip",
      size: "8 КБ",
      thumb: "assets/thumbs/digital-evolution-8.png",
      mobile: false,
      added: "2026-11-27"
    },
    {
      id: "internal-energy-8",
      title: "Внутрішня енергія та способи її зміни",
      subject: "physics",
      grades: [8],
      topic: "Теплові явища",
      type: "lesson",
      summary: "Урок-презентація до § 12: від загадки гальмівного колеса до двох способів змінити внутрішню енергію тіла — роботи й теплопередачі.",
      features: [
        "15 слайдів з живими моделями частинок: наведіть курсор — тіло нагрівається",
        "Досліди: повітряне огниво й охолодження під час розширення",
        "Ситуаційні задачі «мислимо як фізики»",
        "Гортання стрілками й повноекранний режим для проєктора"
      ],
      open: "apps/physics/INTERNAL-ENERGY-8/INTERNAL-ENERGY-8.html",
      download: "archives/INTERNAL-ENERGY-8.zip",
      size: "33 КБ",
      thumb: "assets/thumbs/internal-energy-8.png",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-ukraine-8",
      title: "Контурна карта України",
      subject: "geography",
      grades: [8],
      topic: "Фізична географія України",
      type: "contour",
      summary: "Цифровий зошит контурних карт: учень наносить знаки, підписи й заливки за завданнями, а вчитель отримує готову роботу.",
      features: [
        "Аркуші за темами 8 класу: положення, адмінустрій, рельєф, корисні копалини, води, природні зони",
        "Знаки, текст, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом",
        "Свої аркуші вчителя — посиланням, без сервера"
      ],
      open: "apps/geography/CONTOUR-UKRAINE/CONTOUR-UKRAINE.html",
      download: "archives/CONTOUR-UKRAINE.zip",
      size: "111 КБ",
      thumb: "assets/thumbs/contour-ukraine-8.png",
      sources: "© учасники OpenStreetMap, Natural Earth",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-world-6",
      title: "Контурна карта світу",
      subject: "geography",
      grades: [6, 10],
      topic: "Географія світу",
      type: "contour",
      summary: "Цифровий зошит контурних карт світу: материки, океани, градусна сітка, рельєф, води, держави й столиці — учень наносить, учитель перевіряє.",
      features: [
        "Аркуші для 6 класу (материки, сітка, рельєф, води) і 10 класу (політична карта, регіони)",
        "Фарба зафарбовує державу або, коли кордони сховано, цілий материк",
        "Наближення до ×24 — видно навіть дрібні держави Європи",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-WORLD/CONTOUR-WORLD.html",
      download: "archives/CONTOUR-WORLD.zip",
      size: "177 КБ",
      thumb: "assets/thumbs/contour-world-6.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-africa-7",
      title: "Контурна карта: Африка",
      subject: "geography",
      grades: [7],
      topic: "Материки й океани",
      type: "contour",
      summary: "Географічне положення, рельєф і корисні копалини, клімат, внутрішні води, природні зони, держави Африки.",
      features: [
        "Сім аркушів за темами 7 класу — від крайніх точок до держав",
        "Своя проєкція з центром на материку: форма Африки без спотворень",
        "Знаки, підписи, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-AFRICA/CONTOUR-AFRICA.html",
      download: "archives/CONTOUR-AFRICA.zip",
      size: "90 КБ",
      thumb: "assets/thumbs/contour-africa-7.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-australia-7",
      title: "Контурна карта: Австралія та Океанія",
      subject: "geography",
      grades: [7],
      topic: "Материки й океани",
      type: "contour",
      summary: "Географічне положення, рельєф, клімат і води, природні зони Австралії, а також Океанія й держави регіону.",
      features: [
        "Шість аркушів за темами 7 класу",
        "На карті — Нова Гвінея, Нова Зеландія й острови Меланезії",
        "Знаки, підписи, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-AUSTRALIA/CONTOUR-AUSTRALIA.html",
      download: "archives/CONTOUR-AUSTRALIA.zip",
      size: "55 КБ",
      thumb: "assets/thumbs/contour-australia-7.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-antarctica-7",
      title: "Контурна карта: Антарктида",
      subject: "geography",
      grades: [7],
      topic: "Материки й океани",
      type: "contour",
      summary: "Полярна карта: географічне положення, льодовий щит і рельєф, дослідження — від маршрутів Амундсена й Скотта до станції «Академік Вернадський».",
      features: [
        "Чотири аркуші за темами 7 класу",
        "Полярна проєкція: Південний полюс у центрі",
        "Знаки, підписи, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-ANTARCTICA/CONTOUR-ANTARCTICA.html",
      download: "archives/CONTOUR-ANTARCTICA.zip",
      size: "52 КБ",
      thumb: "assets/thumbs/contour-antarctica-7.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-south-america-7",
      title: "Контурна карта: Південна Америка",
      subject: "geography",
      grades: [7],
      topic: "Материки й океани",
      type: "contour",
      summary: "Географічне положення, рельєф і корисні копалини, клімат, внутрішні води, держави Південної Америки.",
      features: [
        "Шість аркушів за темами 7 класу",
        "Підказки вчителю: Анди, низовини, течії, водоспади, крайні точки",
        "Знаки, підписи, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-SOUTH-AMERICA/CONTOUR-SOUTH-AMERICA.html",
      download: "archives/CONTOUR-SOUTH-AMERICA.zip",
      size: "65 КБ",
      thumb: "assets/thumbs/contour-south-america-7.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-north-america-7",
      title: "Контурна карта: Північна Америка",
      subject: "geography",
      grades: [7],
      topic: "Материки й океани",
      type: "contour",
      summary: "Географічне положення, рельєф і корисні копалини, клімат, внутрішні води, природні зони, держави Північної Америки.",
      features: [
        "Сім аркушів за темами 7 класу",
        "Від Гренландії й Аляски до Панамського каналу",
        "Знаки, підписи, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-NORTH-AMERICA/CONTOUR-NORTH-AMERICA.html",
      download: "archives/CONTOUR-NORTH-AMERICA.zip",
      size: "118 КБ",
      thumb: "assets/thumbs/contour-north-america-7.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-eurasia-7",
      title: "Контурна карта: Євразія",
      subject: "geography",
      grades: [7],
      topic: "Материки й океани",
      type: "contour",
      summary: "Найбільший материк на одній карті: положення, рельєф, клімат, внутрішні води, природні зони, держави Євразії.",
      features: [
        "Сім аркушів за темами 7 класу",
        "Від мису Рока до мису Дежньова — без розриву на 180-му меридіані",
        "Знаки, підписи, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-EURASIA/CONTOUR-EURASIA.html",
      download: "archives/CONTOUR-EURASIA.zip",
      size: "147 КБ",
      thumb: "assets/thumbs/contour-eurasia-7.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "contour-europe-7",
      title: "Контурна карта: Європа",
      subject: "geography",
      grades: [7, 10],
      topic: "Материки й океани",
      type: "contour",
      summary: "Фізична й політична карта Європи крупніше: півострови, гори, річки, держави й столиці, ЄС і НАТО, субрегіони.",
      features: [
        "Аркуші для 7 класу (фізична карта, води) і 10 класу (політична карта, ЄС і НАТО, субрегіони)",
        "Видно навіть держави-карлики: Ватикан, Монако, Сан-Марино",
        "Знаки, підписи, фарба й лінії; умовні позначення складаються самі",
        "Здача роботи картинкою PNG або файлом; свої аркуші вчителя — посиланням"
      ],
      open: "apps/geography/CONTOUR-EUROPE/CONTOUR-EUROPE.html",
      download: "archives/CONTOUR-EUROPE.zip",
      size: "92 КБ",
      thumb: "assets/thumbs/contour-europe-7.png",
      sources: "Natural Earth (суспільне надбання); Крим — у складі України",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "computing-timeline-5",
      title: "Історія обчислювальних технологій",
      subject: "informatics",
      grades: [5, 6],
      topic: "Комп'ютер і програми",
      type: "timeline",
      summary: "Вісім кроків від абака до штучного інтелекту: Паскаліна, машина Беббіджа, ENIAC, Apple I, IBM PC, iPhone — зі світлинами й короткими поясненнями.",
      features: [
        "Стрічка часу від 3000 р. до н. е. до наших днів",
        "Справжні фото з Вікісховища з підписами авторів",
        "Картки з'являються під час прокручування — зручно на проєкторі",
        "Працює без інтернету: фото вбудовані у файл"
      ],
      open: "apps/informatics/COMPUTING-TIMELINE-5/COMPUTING-TIMELINE-5.html",
      download: "archives/COMPUTING-TIMELINE-5.zip",
      size: "371 КБ",
      thumb: "assets/thumbs/computing-timeline-5.png",
      sources: "Фото: Wikimedia Commons (CC0, CC BY-SA, суспільне надбання)",
      mobile: true,
      added: "2026-11-27"
    },
    {
      id: "card-networks-8",
      title: "Як працюють VISA та Mastercard",
      subject: "finance",
      grades: [8, 9],
      topic: "Банківські платежі й розрахунки",
      type: "lesson",
      summary: "Що відбувається за 1–2 секунди оплати карткою і ще кілька днів після неї: авторизація, кліринг і розрахунок, хто скільки заробляє з покупки і як захищено платіж.",
      features: [
        "Покроковий шлях платежу: покупець, термінал, банк магазину, платіжна система, банк покупця",
        "Сума покупки на вибір: видно, скільки залишає собі кожен учасник і скільки отримує магазин",
        "Калькулятор комісій: interchange, збір мережі й націнка еквайра на одній діаграмі",
        "Будова картки з поясненням кожної частини й перевірка номера за алгоритмом Луна",
        "Захист платежу, типові шахрайські схеми, види карток, порівняння VISA і Mastercard",
        "Українська й англійська мови, світла й темна теми"
      ],
      open: "apps/finance/CARD-NETWORKS-8/CARD-NETWORKS-8.html",
      download: "archives/CARD-NETWORKS-8.zip",
      size: "23 КБ",
      thumb: "assets/thumbs/card-networks-8.png",
      thumbCrop: [1.08, "50% 30%"],
      mobile: true,
      added: "2026-12-01"
    }
  ]
};
