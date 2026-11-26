/*
  Каталог SimCraft Labs — єдине джерело даних для сайту.

  Щоб додати матеріал, допишіть один запис у MATERIALS.
  Поля:
    id        — коротка латинська назва (для адреси material.html?id=...)
    title     — назва українською
    subject   — physics | geography | informatics | logic
    grades    — масив класів, наприклад [8] або [8, 9]
    topic     — тема програми (має збігатися з однією з SUBJECTS[...].topics)
    type      — simulation | lab | atlas | drill | game | builder | handout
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
        "Світлові явища"
      ]
    },
    geography: {
      name: "Географія",
      topics: ["Фізична географія України", "Економічна географія України"]
    },
    informatics: {
      name: "Інформатика",
      topics: ["Безпека в Інтернеті", "Алгоритми", "Кодування даних", "Комп'ютерні мережі"]
    },
    logic: {
      name: "Логіка",
      topics: ["Логічні операції", "Логічні задачі"]
    }
  },

  TYPES: {
    simulation: "Симуляція",
    lab: "Лабораторна",
    atlas: "Атлас",
    drill: "Тренажер",
    game: "Гра",
    builder: "Конструктор",
    handout: "Роздатка"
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
