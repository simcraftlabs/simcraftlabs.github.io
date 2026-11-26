/*
  Каталог SimCraft Labs — єдине джерело даних для сайту.

  Щоб додати матеріал, допишіть один запис у MATERIALS.
  Після змін оновіть дату в catalog.js?v=... в index.html і material.html,
  інакше браузери ще до 10 хвилин показуватимуть старий каталог.
  Поля:
    id        — коротка латинська назва (для адреси material.html?id=...)
    title     — назва українською
    subject   — physics | geography | informatics | logic | misc
    grades    — масив класів, наприклад [8] або [8, 9]
    topic     — тема програми (має збігатися з однією з SUBJECTS[...].topics)
    type      — simulation | lab | atlas | drill | game | builder | handout | tool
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
      topics: ["Час і часові пояси", "Фізична географія України", "Населення й адміністративний устрій", "Економічна географія України"]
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
    tool: "Інструмент"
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
      size: "5 КБ",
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
      size: "11 КБ",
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
      size: "10 КБ",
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
      size: "11 КБ",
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
      size: "15 КБ",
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
      size: "8 КБ",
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

    /* ───── ПРИКЛАДИ (sample: true) — замініть справжніми матеріалами ───── */
    { id: "uniform-motion", sample: true, title: "Рівномірний рух", subject: "physics", grades: [7], topic: "Механічний рух", type: "simulation", motif: "motion", mobile: true, added: "2026-11-01",
      summary: "Два тіла на одній прямій: змінюйте швидкості й дивіться, як будуються графіки шляху й швидкості.",
      features: ["Графіки s(t) і v(t) будуються в реальному часі", "Задача про зустріч двох тіл", "Режим «без чисел» для пояснення"] },
    { id: "si-units", sample: true, title: "Одиниці СІ", subject: "physics", grades: [7], topic: "Фізичні величини", type: "drill", motif: "units", mobile: true, added: "2026-10-20",
      summary: "Тренажер переведення одиниць: кілометри, грами, хвилини й кратні префікси.",
      features: ["Три рівні складності", "Пояснення кожної помилки", "Друк варіантів для класу"] },
    { id: "forces-sum", sample: true, title: "Додавання сил", subject: "physics", grades: [7], topic: "Взаємодія тіл. Сили", type: "simulation", motif: "forces", mobile: true, added: "2026-10-12",
      summary: "Перетягуйте стрілки сил і дивіться, куди рушить візок і як змінюється рівнодійна.",
      features: ["Сили вздовж однієї прямої й під кутом", "Рівнодійна підсвічується", "Режим перевірки відповіді"] },
    { id: "friction-lab", sample: true, title: "Сила тертя", subject: "physics", grades: [7], topic: "Взаємодія тіл. Сили", type: "lab", motif: "friction", mobile: false, added: "2026-09-28",
      summary: "Віртуальна лабораторна з динамометром: від чого залежить сила тертя ковзання.",
      features: ["Покрокова інструкція як у зошиті", "Таблиця результатів заповнюється сама", "Бланк звіту для друку"] },
    { id: "archimedes", sample: true, title: "Закон Архімеда", subject: "physics", grades: [7], topic: "Тиск", type: "lab", motif: "archimedes", mobile: true, added: "2026-11-10",
      summary: "Занурюйте тіла різного об'єму в різні рідини й вимірюйте виштовхувальну силу.",
      features: ["Вода, олія, солона вода", "Динамометр і мензурка", "Висновок формулюють учні"] },
    { id: "lever", sample: true, title: "Важіль і блоки", subject: "physics", grades: [7], topic: "Робота й енергія", type: "builder", motif: "lever", mobile: true, added: "2026-09-14",
      summary: "Зберіть важіль або систему блоків і знайдіть, де отримуєте виграш у силі.",
      features: ["Конструктор із вантажами й опорами", "Правило моментів на екрані", "Задачі з підказками"] },
    { id: "heat-exchange", sample: true, title: "Теплообмін", subject: "physics", grades: [8], topic: "Теплові явища", type: "simulation", motif: "heat", mobile: true, added: "2026-10-05",
      summary: "Змішуйте воду різної температури й перевіряйте рівняння теплового балансу.",
      features: ["Термометри й графік температури", "Різні речовини й маси", "Втрати тепла можна вимкнути"] },
    { id: "ohms-law", sample: true, title: "Закон Ома", subject: "physics", grades: [8], topic: "Електричні явища", type: "simulation", motif: "circuit", mobile: true, added: "2026-11-15",
      summary: "Змінюйте напругу й опір і дивіться, як змінюється сила струму та яскравість лампи.",
      features: ["Амперметр і вольтметр підключаються вручну", "Графік I(U) будується за точками", "Режим проєктора"] },
    { id: "circuit-builder", sample: true, title: "Збери електричне коло", subject: "physics", grades: [8], topic: "Електричні явища", type: "builder", motif: "parts", mobile: false, added: "2026-11-02",
      summary: "Конструктор схем: джерела, лампи, ключі, послідовне й паралельне з'єднання.",
      features: ["Умовні позначення як у підручнику", "Коротке замикання показано безпечно", "Збереження схеми у файл"] },
    { id: "lab-forms-8", sample: true, title: "Бланки лабораторних, 8 клас", subject: "physics", grades: [8], topic: "Електричні явища", type: "handout", motif: "sheet", mobile: false, added: "2026-09-02",
      summary: "Друковані бланки звітів до лабораторних робіт з електрики.",
      features: ["Формат A4, чорно-білий друк", "Таблиці для вимірювань", "Місце для висновків"] },
    { id: "pendulum", sample: true, title: "Математичний маятник", subject: "physics", grades: [9], topic: "Механічні коливання й хвилі", type: "simulation", motif: "pendulum", mobile: true, added: "2026-10-28",
      summary: "Від чого залежить період коливань: довжина нитки, маса, амплітуда.",
      features: ["Секундомір і лічильник коливань", "Порівняння двох маятників", "Графік x(t)"] },
    { id: "sound-waves", sample: true, title: "Звукові хвилі", subject: "physics", grades: [9], topic: "Механічні коливання й хвилі", type: "simulation", motif: "wave", mobile: true, added: "2026-10-01",
      summary: "Частота, амплітуда й висота звуку: хвилю видно й чути.",
      features: ["Звук через динаміки комп'ютера", "Порівняння двох хвиль", "Без звуку — лише графік"] },
    { id: "electromagnet", sample: true, title: "Магнітне поле струму", subject: "physics", grades: [9], topic: "Магнітні явища", type: "simulation", motif: "magnet", mobile: false, added: "2026-09-20",
      summary: "Котушка зі струмом, стрілки компаса й лінії магнітного поля.",
      features: ["Правило правої руки на екрані", "Кількість витків і сила струму", "Залізне осердя"] },
    { id: "refraction", sample: true, title: "Заломлення світла", subject: "physics", grades: [9], topic: "Світлові явища", type: "simulation", motif: "refraction", mobile: true, added: "2026-11-18",
      summary: "Промінь на межі двох середовищ: кути падіння й заломлення, повне відбиття.",
      features: ["Транспортир на екрані", "Скло, вода, алмаз", "Таблиця для лабораторної"] },
    { id: "thin-lens", sample: true, title: "Тонка лінза", subject: "physics", grades: [9], topic: "Світлові явища", type: "lab", motif: "lens", mobile: false, added: "2026-11-08",
      summary: "Будуйте зображення в збиральній і розсіювальній лінзах, вимірюйте фокусну відстань.",
      features: ["Предмет і екран переміщуються", "Хід променів можна вимкнути", "Бланк звіту"] },
    { id: "turtle", sample: true, title: "Алгоритми з черепашкою", subject: "informatics", grades: [5, 6], topic: "Алгоритми", type: "builder", motif: "code", mobile: true, added: "2026-10-10",
      summary: "Складайте програму з блоків і ведіть черепашку лабіринтом.",
      features: ["Блоки: крок, поворот, повтор", "30 рівнів", "Без клавіатури — лише перетягування"] },
    { id: "binary", sample: true, title: "Двійкова система", subject: "informatics", grades: [7], topic: "Кодування даних", type: "drill", motif: "binary", mobile: true, added: "2026-09-25",
      summary: "Перемикайте біти й переводьте числа між десятковою і двійковою системами.",
      features: ["Лампочки-біти", "Таймер для змагання", "Пояснення розрядів"] },
    { id: "sorting", sample: true, title: "Алгоритми сортування", subject: "informatics", grades: [8, 9], topic: "Алгоритми", type: "simulation", motif: "sort", mobile: true, added: "2026-11-12",
      summary: "Бульбашкою, вибором і вставками: порівнюйте кроки й кількість обмінів.",
      features: ["Покроковий режим", "Лічильник порівнянь", "Свої дані"] },
    { id: "network", sample: true, title: "Як мандрують пакети", subject: "informatics", grades: [9], topic: "Комп'ютерні мережі", type: "simulation", motif: "network", mobile: false, added: "2026-09-08",
      summary: "Маршрутизатори, адреси й пакети: що відбувається, коли відкриваєте сайт.",
      features: ["Обрив лінії й обхідний маршрут", "IP-адреси на схемі", "Режим квесту"] },
    { id: "logic-gates", sample: true, title: "Логічні вентилі", subject: "logic", grades: [8, 9], topic: "Логічні операції", type: "builder", motif: "gates", mobile: false, added: "2026-10-22",
      summary: "Збирайте схеми з І, АБО, НЕ й перевіряйте їх таблицями істинності.",
      features: ["Таблиця істинності будується сама", "Завдання «зроби напівсуматор»", "Друк схеми"] },
    { id: "truth-tables", sample: true, title: "Таблиці істинності", subject: "logic", grades: [8], topic: "Логічні операції", type: "drill", motif: "truth", mobile: true, added: "2026-09-30",
      summary: "Заповнюйте таблиці для складних висловлювань і перевіряйте себе.",
      features: ["Від двох до чотирьох змінних", "Підказка по кроках", "Варіанти для контрольної"] },
    { id: "knights-island", sample: true, title: "Острів лицарів і брехунів", subject: "logic", grades: [5, 6, 7], topic: "Логічні задачі", type: "game", motif: "knights", mobile: true, added: "2026-11-05",
      summary: "Логічний квест: розпитуйте жителів острова й з'ясовуйте, хто каже правду.",
      features: ["12 рівнів зростаючої складності", "Можна грати командами", "Розбір кожної задачі"] }
  ]
};
