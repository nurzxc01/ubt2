/* global window */
(function () {
  'use strict';

  // Subject codes are used everywhere in stats/storage.
  const SUBJECTS = [
    { code: 'mgram', name: 'Математическая грамотность', name_kk: 'Математикалық сауаттылық', short: 'Мат.грам', short_kk: 'Мат.сауат', icon: '🔢', mandatory: true },
    { code: 'rgram', name: 'Грамотность чтения', name_kk: 'Оқу сауаттылығы', short: 'Чтение', short_kk: 'Оқу', icon: '📚', mandatory: true },
    { code: 'kzhist', name: 'История Казахстана', name_kk: 'Қазақстан тарихы', short: 'Ист.РК', short_kk: 'Қаз.тарих', icon: '🇰🇿', mandatory: true },

    { code: 'math', name: 'Математика', name_kk: 'Математика', short: 'Матем', short_kk: 'Матем', icon: '📐', mandatory: false },
    { code: 'phys', name: 'Физика', name_kk: 'Физика', short: 'Физ', short_kk: 'Физ', icon: '⚛️', mandatory: false },
    { code: 'chem', name: 'Химия', name_kk: 'Химия', short: 'Хим', short_kk: 'Хим', icon: '🧪', mandatory: false },
    { code: 'bio', name: 'Биология', name_kk: 'Биология', short: 'Био', short_kk: 'Био', icon: '🧬', mandatory: false },
    { code: 'geo', name: 'География', name_kk: 'География', short: 'Гео', short_kk: 'Гео', icon: '🗺️', mandatory: false },
    { code: 'inf', name: 'Информатика', name_kk: 'Информатика', short: 'Инф', short_kk: 'Инф', icon: '💻', mandatory: false },
    { code: 'eng', name: 'Английский язык', name_kk: 'Ағылшын тілі', short: 'Eng', short_kk: 'Eng', icon: '🇬🇧', mandatory: false },
    { code: 'kaz', name: 'Казахский язык', name_kk: 'Қазақ тілі', short: 'Қаз', short_kk: 'Қаз', icon: '🗣️', mandatory: false },
    { code: 'rus', name: 'Русский язык', name_kk: 'Орыс тілі', short: 'Рус', short_kk: 'Орыс', icon: '✍️', mandatory: false },
    { code: 'whist', name: 'Всемирная история', name_kk: 'Дүниежүзі тарихы', short: 'Всемирн', short_kk: 'Дүниеж.', icon: '🌍', mandatory: false },
  ];

  // Question schema:
  // { id, subject, topic, difficulty:1|2|3, text, options:[...], correctIndex, explanation }
  // Note: this is a demo bank (can be expanded/imported from server later).
  const QUESTIONS = [
    // ----------------- Математическая грамотность (mgram) -----------------
    {
      id: 'mgram-001',
      subject: 'mgram',
      topic: 'Проценты',
      difficulty: 1,
      text: 'Найдите 15% от 300.',
      options: ['30', '45', '50', '60'],
      correctIndex: 1,
      explanation: '15% = 0.15. 0.15 × 300 = 45.',
    },
    {
      id: 'mgram-002',
      subject: 'mgram',
      topic: 'Среднее значение',
      difficulty: 1,
      text: 'Среднее арифметическое чисел 15, 25, 35, 45 равно:',
      options: ['25', '30', '35', '40'],
      correctIndex: 1,
      explanation: '(15+25+35+45)/4 = 120/4 = 30.',
    },
    {
      id: 'mgram-003',
      subject: 'mgram',
      topic: 'Пропорции',
      difficulty: 1,
      text: 'Если 4 тетради стоят 600 тг, то сколько стоят 7 таких тетрадей?',
      options: ['900', '1000', '1050', '1200'],
      correctIndex: 2,
      explanation: 'Цена одной = 600/4 = 150 тг. Тогда 7 × 150 = 1050 тг.',
    },
    {
      id: 'mgram-004',
      subject: 'mgram',
      topic: 'Площадь',
      difficulty: 1,
      text: 'Площадь квадрата со стороной 1.2 равна:',
      options: ['1.44', '2.4', '1.2', '4.8'],
      correctIndex: 0,
      explanation: 'S = a² = 1.2² = 1.44.',
    },
    {
      id: 'mgram-005',
      subject: 'mgram',
      topic: 'Линейные уравнения',
      difficulty: 1,
      text: 'Если 2x + 5 = 15, то x равен:',
      options: ['10', '5', '7.5', '2'],
      correctIndex: 1,
      explanation: '2x = 10 → x = 5.',
    },
    {
      id: 'mgram-006',
      subject: 'mgram',
      topic: 'Объём',
      difficulty: 2,
      text: 'Объём прямоугольного параллелепипеда: 6×4×2. Чему равен объём?',
      options: ['24', '48', '12', '64'],
      correctIndex: 1,
      explanation: 'V = abc = 6×4×2 = 48.',
    },
    {
      id: 'mgram-007',
      subject: 'mgram',
      topic: 'Скорость',
      difficulty: 2,
      text: 'Авто проехало 150 км за 3 часа. Средняя скорость:',
      options: ['45 км/ч', '50 км/ч', '55 км/ч', '60 км/ч'],
      correctIndex: 1,
      explanation: 'v = s/t = 150/3 = 50 км/ч.',
    },
    {
      id: 'mgram-008',
      subject: 'mgram',
      topic: 'Вероятность',
      difficulty: 2,
      text: 'В мешке 3 красных и 2 синих шара. Вероятность вытащить красный:',
      options: ['2/5', '3/5', '1/2', '3/2'],
      correctIndex: 1,
      explanation: 'Всего 5 шаров, красных 3 → 3/5.',
    },
    {
      id: 'mgram-009',
      subject: 'mgram',
      topic: 'Дроби',
      difficulty: 2,
      text: 'Упростите дробь 18/24.',
      options: ['3/4', '2/3', '4/3', '5/6'],
      correctIndex: 0,
      explanation: 'НОД(18,24)=6 → 18/24 = 3/4.',
    },
    {
      id: 'mgram-010',
      subject: 'mgram',
      topic: 'Геометрия',
      difficulty: 2,
      text: 'Длина окружности радиуса 3 равна (в виде π):',
      options: ['6π', '9π', '3π', '12π'],
      correctIndex: 0,
      explanation: 'L = 2πr = 2π×3 = 6π.',
    },
    {
      id: 'mgram-011',
      subject: 'mgram',
      topic: 'Степени',
      difficulty: 1,
      text: 'Чему равно 2⁶?',
      options: ['32', '64', '128', '16'],
      correctIndex: 1,
      explanation: '2⁶ = 64.',
    },
    {
      id: 'mgram-012',
      subject: 'mgram',
      topic: 'Логика',
      difficulty: 2,
      text: 'Скидка 20% на цену 10 000 тг. Новая цена:',
      options: ['8000', '9000', '12000', '7000'],
      correctIndex: 0,
      explanation: '20% от 10 000 = 2000. 10 000 − 2000 = 8000.',
    },
    {
      id: 'mgram-013',
      subject: 'mgram',
      topic: 'Графики',
      difficulty: 2,
      text: 'Функция y = 3x + 2. Значение y при x = 4:',
      options: ['10', '12', '14', '16'],
      correctIndex: 2,
      explanation: 'y = 3·4 + 2 = 14.',
    },
    {
      id: 'mgram-014',
      subject: 'mgram',
      topic: 'Единицы',
      difficulty: 1,
      text: 'Сколько минут в 2.5 часах?',
      options: ['120', '150', '160', '180'],
      correctIndex: 1,
      explanation: '2.5×60 = 150 минут.',
    },
    {
      id: 'mgram-015',
      subject: 'mgram',
      topic: 'Проценты',
      difficulty: 3,
      text: 'Цена товара выросла на 10%, затем снизилась на 10%. Итоговая цена относительно начальной:',
      options: ['Та же', 'Выше', 'Ниже', 'Невозможно определить'],
      correctIndex: 2,
      explanation: 'Пусть 100 → 110 → 99. Итог ниже на 1%.',
    },

    // ----------------- Грамотность чтения (rgram) -----------------
    {
      id: 'rgram-001',
      subject: 'rgram',
      topic: 'Смысл текста',
      difficulty: 1,
      text:
        'Текст: «В спорте важна не только победа, но и дисциплина. Регулярные тренировки формируют характер и учат планировать время.»\n\nВ чём основная мысль?',
      options: [
        'Победа — единственная цель спорта',
        'Спорт развивает дисциплину и характер',
        'Тренировки нужны только профессионалам',
        'Планировать время невозможно',
      ],
      correctIndex: 1,
      explanation: 'Автор подчёркивает роль дисциплины и характера, а не только победы.',
    },
    {
      id: 'rgram-002',
      subject: 'rgram',
      topic: 'Лексика',
      difficulty: 1,
      text:
        'Текст: «Экспедиция оказалась сложнее, чем ожидалось: погода менялась резко, а маршрут требовал осторожности.»\n\nСлово «экспедиция» ближе всего по смыслу к:',
      options: ['Соревнование', 'Поездка с исследовательской целью', 'Праздник', 'Собрание'],
      correctIndex: 1,
      explanation: 'Экспедиция — выезд/поездка для исследования или поисковых работ.',
    },
    {
      id: 'rgram-003',
      subject: 'rgram',
      topic: 'Вывод',
      difficulty: 2,
      text:
        'Текст: «Человек, который читает ежедневно, чаще расширяет словарный запас и лучше формулирует мысли.»\n\nКакой вывод логичнее всего?',
      options: [
        'Чтение бесполезно для речи',
        'Ежедневное чтение помогает развитию речи',
        'Лучше не читать каждый день',
        'Словарный запас не меняется',
      ],
      correctIndex: 1,
      explanation: 'Из текста следует связь чтения и развития словарного запаса/речи.',
    },
    {
      id: 'rgram-004',
      subject: 'rgram',
      topic: 'Факт/мнение',
      difficulty: 2,
      text:
        'Текст: «Алматы расположен у подножия Заилийского Алатау. Это один из самых красивых городов страны.»\n\nКакое утверждение является мнением?',
      options: [
        'Алматы расположен у подножия Заилийского Алатау',
        'Алматы — один из самых красивых городов страны',
        'В тексте два предложения',
        'В слове «Алматы» 6 букв',
      ],
      correctIndex: 1,
      explanation: 'Красота — оценка, значит это мнение.',
    },
    {
      id: 'rgram-005',
      subject: 'rgram',
      topic: 'Причинно-следственная связь',
      difficulty: 2,
      text:
        'Текст: «Погода ухудшилась, поэтому соревнования перенесли на следующий день.»\n\nПричина переноса:',
      options: ['Соревнования уже закончились', 'Ухудшилась погода', 'Не было участников', 'Судья опоздал'],
      correctIndex: 1,
      explanation: 'Перенос сделали из-за ухудшения погоды.',
    },
    {
      id: 'rgram-006',
      subject: 'rgram',
      topic: 'Заголовок',
      difficulty: 2,
      text:
        'Текст: «Волонтёрство помогает людям объединяться. Участие в социальных проектах развивает навыки общения и ответственность.»\n\nЛучший заголовок:',
      options: ['Польза волонтёрства', 'Как выиграть олимпиаду', 'История древнего мира', 'Секреты кулинарии'],
      correctIndex: 0,
      explanation: 'Текст о том, чем полезно волонтёрство.',
    },
    {
      id: 'rgram-007',
      subject: 'rgram',
      topic: 'Синонимы',
      difficulty: 1,
      text: 'Выберите синоним к слову «внимательно».',
      options: ['Поспешно', 'Тщательно', 'Случайно', 'Легко'],
      correctIndex: 1,
      explanation: 'Тщательно ≈ внимательно.',
    },
    {
      id: 'rgram-008',
      subject: 'rgram',
      topic: 'Антонимы',
      difficulty: 1,
      text: 'Выберите антоним к слову «увеличить».',
      options: ['Уменьшить', 'Изменить', 'Сложить', 'Сравнить'],
      correctIndex: 0,
      explanation: 'Антоним: увеличить ↔ уменьшить.',
    },
    {
      id: 'rgram-009',
      subject: 'rgram',
      topic: 'Логика',
      difficulty: 3,
      text:
        'Текст: «Если человек высыпается, он легче концентрируется. Айдана стала лучше учиться после того, как начала ложиться спать раньше.»\n\nЧто подтверждает пример Айданы?',
      options: [
        'Сон не влияет на концентрацию',
        'Высыпание может улучшить концентрацию и учёбу',
        'Учёба зависит только от учителя',
        'Ложиться спать раньше вредно',
      ],
      correctIndex: 1,
      explanation: 'Пример иллюстрирует тезис о пользе сна для концентрации.',
    },
    {
      id: 'rgram-010',
      subject: 'rgram',
      topic: 'Цель автора',
      difficulty: 2,
      text:
        'Текст: «Сортировка мусора снижает нагрузку на полигоны и позволяет перерабатывать часть отходов.»\n\nЦель автора:',
      options: ['Развеселить читателя', 'Проинформировать о пользе сортировки', 'Рассказать сказку', 'Скрыть факты'],
      correctIndex: 1,
      explanation: 'Текст носит информационный характер.',
    },
    {
      id: 'rgram-011',
      subject: 'rgram',
      topic: 'Структура текста',
      difficulty: 2,
      text:
        'Текст: «Сначала мы собрали данные, затем сравнили результаты и сделали вывод.»\n\nКакая последовательность действий описана?',
      options: ['Вывод → данные → сравнение', 'Данные → сравнение → вывод', 'Сравнение → вывод → данные', 'Данные → вывод → сравнение'],
      correctIndex: 1,
      explanation: 'В тексте: собрать данные, сравнить, сделать вывод.',
    },
    {
      id: 'rgram-012',
      subject: 'rgram',
      topic: 'Значение фразы',
      difficulty: 3,
      text:
        'Фраза: «Время — самый ценный ресурс». Что это означает?',
      options: [
        'Время можно купить в магазине',
        'Время не важно',
        'Время нельзя вернуть, поэтому важно его ценить',
        'Ресурсы важнее времени',
      ],
      correctIndex: 2,
      explanation: 'Смысл: время необратимо и ограничено, значит его ценность высока.',
    },
    {
      id: 'rgram-013',
      subject: 'rgram',
      topic: 'Контекст',
      difficulty: 2,
      text:
        'Текст: «Он сдержал обещание, хотя это было непросто.»\n\nСлово «сдержал» в контексте означает:',
      options: ['Спрятал', 'Выполнил', 'Отменил', 'Забыл'],
      correctIndex: 1,
      explanation: '«Сдержать обещание» = выполнить его.',
    },
    {
      id: 'rgram-014',
      subject: 'rgram',
      topic: 'Факт/деталь',
      difficulty: 1,
      text:
        'Текст: «На уроке географии ученики изучали климат и карты.»\n\nЧто именно изучали ученики?',
      options: ['Литературу', 'Климат и карты', 'Музыку', 'Спорт'],
      correctIndex: 1,
      explanation: 'Прямо указано: климат и карты.',
    },
    {
      id: 'rgram-015',
      subject: 'rgram',
      topic: 'Тон текста',
      difficulty: 2,
      text:
        'Текст: «Мы обязаны беречь природу: каждый маленький шаг делает мир чище.»\n\nТон высказывания:',
      options: ['Ироничный', 'Призывный', 'Равнодушный', 'Угрожающий'],
      correctIndex: 1,
      explanation: 'Автор призывает к действию (беречь природу).',
    },

    // ----------------- История Казахстана (kzhist) -----------------
    {
      id: 'kzhist-001',
      subject: 'kzhist',
      topic: 'Казахское ханство',
      difficulty: 1,
      text: 'В каком году образовано Казахское ханство?',
      options: ['1465', '1206', '1723', '1991'],
      correctIndex: 0,
      explanation: 'Традиционно считается 1465 год (Керей и Жанибек).',
    },
    {
      id: 'kzhist-002',
      subject: 'kzhist',
      topic: 'Казахская АССР',
      difficulty: 2,
      text: 'Первая столица Казахской АССР:',
      options: ['Оренбург', 'Кызылорда', 'Алматы', 'Астана'],
      correctIndex: 0,
      explanation: 'В 1920-е годы первой столицей был Оренбург.',
    },
    {
      id: 'kzhist-003',
      subject: 'kzhist',
      topic: 'Восстания',
      difficulty: 2,
      text: 'Кто возглавил восстание 1837–1847 гг.?',
      options: ['Кенесары Касымов', 'Сырым Датов', 'Исатай Тайманов', 'Амангельды Иманов'],
      correctIndex: 0,
      explanation: 'Восстание 1837–1847 возглавил Кенесары Касымов.',
    },
    {
      id: 'kzhist-004',
      subject: 'kzhist',
      topic: 'Золотая Орда',
      difficulty: 2,
      text: 'Золотая Орда достигла расцвета при хане:',
      options: ['Узбеке', 'Джанибеке', 'Батые', 'Берке'],
      correctIndex: 0,
      explanation: 'Расцвет связывают с правлением хана Узбека.',
    },
    {
      id: 'kzhist-005',
      subject: 'kzhist',
      topic: 'Независимость',
      difficulty: 1,
      text: 'В каком году была принята Конституция РК (действующая)?',
      options: ['1995', '1991', '1993', '1998'],
      correctIndex: 0,
      explanation: 'Конституция Республики Казахстан принята в 1995 году.',
    },
    {
      id: 'kzhist-006',
      subject: 'kzhist',
      topic: 'Казахское ханство',
      difficulty: 1,
      text: 'Основатели Казахского ханства:',
      options: ['Керей и Жанибек', 'Касым и Есим', 'Абылай и Кенесары', 'Тауке и Абулхаир'],
      correctIndex: 0,
      explanation: 'Основатели — Керей и Жанибек.',
    },
    {
      id: 'kzhist-007',
      subject: 'kzhist',
      topic: 'Джунгарские войны',
      difficulty: 2,
      text: 'Битва 1729 года, где джунгары были разбиты:',
      options: ['Аныракайская', 'Булантинская', 'Орбулакская', 'Атлахская'],
      correctIndex: 0,
      explanation: 'Аныракайская битва (1729) — крупное поражение джунгар.',
    },
    {
      id: 'kzhist-008',
      subject: 'kzhist',
      topic: 'Культура',
      difficulty: 1,
      text: 'Автор «Слов назидания»:',
      options: ['Абай Кунанбаев', 'Шакарим Кудайбердиев', 'Ыбырай Алтынсарин', 'Магжан Жумабаев'],
      correctIndex: 0,
      explanation: '«Слова назидания» (Қара сөздер) — Абай.',
    },
    {
      id: 'kzhist-009',
      subject: 'kzhist',
      topic: 'Средневековые мыслители',
      difficulty: 2,
      text: 'В каком веке жил аль‑Фараби?',
      options: ['IX–X вв.', 'V–VI вв.', 'XII–XIII вв.', 'XV–XVI вв.'],
      correctIndex: 0,
      explanation: 'Аль‑Фараби жил в IX–X веках.',
    },
    {
      id: 'kzhist-010',
      subject: 'kzhist',
      topic: 'Наука',
      difficulty: 2,
      text: 'Первый президент Академии Наук КазССР:',
      options: ['К. Сатпаев', 'А. Байтурсынов', 'М. Ауэзов', 'Ш. Валиханов'],
      correctIndex: 0,
      explanation: 'Первым президентом Академии наук КазССР был Каныш Сатпаев.',
    },
    {
      id: 'kzhist-011',
      subject: 'kzhist',
      topic: 'Столицы',
      difficulty: 2,
      text: 'В каком году столица была перенесена в Акмолу (с последующим переименованием)?',
      options: ['1995', '1997', '1999', '2001'],
      correctIndex: 1,
      explanation: 'Официальный перенос столицы — 1997 год.',
    },
    {
      id: 'kzhist-012',
      subject: 'kzhist',
      topic: 'Законы',
      difficulty: 2,
      text: 'Свод законов «Жеты Жаргы» связан с именем:',
      options: ['Тауке хана', 'Касыма хана', 'Абылая хана', 'Керея'],
      correctIndex: 0,
      explanation: '«Жеты Жаргы» традиционно связывают с Тауке ханом.',
    },
    {
      id: 'kzhist-013',
      subject: 'kzhist',
      topic: 'Восстания',
      difficulty: 3,
      text: 'Национально‑освободительное восстание 1916 года в Казахстане связано с именем:',
      options: ['Амангельды Иманова', 'Абая', 'Керея', 'Тауке'],
      correctIndex: 0,
      explanation: 'Одним из лидеров восстания 1916 года был Амангельды Иманов.',
    },
    {
      id: 'kzhist-014',
      subject: 'kzhist',
      topic: 'Великий шелковый путь',
      difficulty: 2,
      text: 'Великий Шёлковый путь способствовал прежде всего:',
      options: ['Изоляции регионов', 'Развитию торговли и обмена культурой', 'Отмене городов', 'Исчезновению ремесел'],
      correctIndex: 1,
      explanation: 'Шёлковый путь — торговля и культурный обмен.',
    },
    {
      id: 'kzhist-015',
      subject: 'kzhist',
      topic: 'Современная история',
      difficulty: 1,
      text: 'Независимость Казахстана провозглашена в:',
      options: ['1986', '1991', '1995', '2001'],
      correctIndex: 1,
      explanation: 'Независимость провозглашена 16 декабря 1991 года.',
    },

    // ----------------- Математика (math) -----------------
    {
      id: 'math-001',
      subject: 'math',
      topic: 'Алгебра',
      difficulty: 1,
      text: 'Найдите значение: 5! (факториал).',
      options: ['120', '100', '25', '60'],
      correctIndex: 0,
      explanation: '5! = 5×4×3×2×1 = 120.',
    },
    {
      id: 'math-002',
      subject: 'math',
      topic: 'Тригонометрия',
      difficulty: 1,
      text: 'Производная от cos(x) равна:',
      options: ['sin(x)', '-sin(x)', 'tg(x)', '0'],
      correctIndex: 1,
      explanation: '(cos x)′ = −sin x.',
    },
    {
      id: 'math-003',
      subject: 'math',
      topic: 'Геометрия',
      difficulty: 1,
      text: 'Сумма внутренних углов n‑угольника равна:',
      options: ['180(n−2)', '360', '180n', '90n'],
      correctIndex: 0,
      explanation: 'Формула: S = 180°(n−2).',
    },
    {
      id: 'math-004',
      subject: 'math',
      topic: 'Логарифмы',
      difficulty: 1,
      text: 'log₂(32) равен:',
      options: ['4', '5', '6', '16'],
      correctIndex: 1,
      explanation: '2⁵ = 32 → log₂(32) = 5.',
    },
    {
      id: 'math-005',
      subject: 'math',
      topic: 'Корни',
      difficulty: 1,
      text: 'Чему равен √169?',
      options: ['12', '13', '14', '15'],
      correctIndex: 1,
      explanation: '13² = 169.',
    },
    {
      id: 'math-006',
      subject: 'math',
      topic: 'Тригонометрия',
      difficulty: 1,
      text: 'sin(90°) равен:',
      options: ['0', '1', '0.5', '-1'],
      correctIndex: 1,
      explanation: 'sin(90°)=1.',
    },
    {
      id: 'math-007',
      subject: 'math',
      topic: 'Уравнения',
      difficulty: 2,
      text: 'Решите: x² − 9 = 0.',
      options: ['x=3', 'x=−3', 'x=±3', 'x=9'],
      correctIndex: 2,
      explanation: 'x²=9 → x=±3.',
    },
    {
      id: 'math-008',
      subject: 'math',
      topic: 'Прогрессии',
      difficulty: 2,
      text: 'Арифметическая прогрессия: a₁=2, d=3. Найдите a₅.',
      options: ['11', '14', '17', '20'],
      correctIndex: 1,
      explanation: 'a₅ = a₁ + (5−1)d = 2 + 12 = 14.',
    },
    {
      id: 'math-009',
      subject: 'math',
      topic: 'Вероятность',
      difficulty: 2,
      text: 'Монету подбросили 2 раза. Вероятность получить 2 орла:',
      options: ['1/2', '1/4', '3/4', '2/3'],
      correctIndex: 1,
      explanation: 'P = (1/2)×(1/2) = 1/4.',
    },
    {
      id: 'math-010',
      subject: 'math',
      topic: 'Геометрия',
      difficulty: 2,
      text: 'Площадь прямоугольника со сторонами 6 и 9 равна:',
      options: ['15', '45', '54', '63'],
      correctIndex: 2,
      explanation: 'S=6×9=54.',
    },
    {
      id: 'math-011',
      subject: 'math',
      topic: 'Тождеcтва',
      difficulty: 2,
      text: 'Упростите: (a−b)(a+b).',
      options: ['a²−b²', 'a²+b²', 'a²−2ab+b²', 'a²+2ab+b²'],
      correctIndex: 0,
      explanation: '(a−b)(a+b)=a²−b².',
    },
    {
      id: 'math-012',
      subject: 'math',
      topic: 'Функции',
      difficulty: 2,
      text: 'Если f(x)=2x−1, то f(6)=',
      options: ['11', '12', '13', '10'],
      correctIndex: 0,
      explanation: 'f(6)=2·6−1=11.',
    },
    {
      id: 'math-013',
      subject: 'math',
      topic: 'Неравенства',
      difficulty: 2,
      text: 'Решите: 3x > 12.',
      options: ['x>4', 'x<4', 'x>3', 'x<3'],
      correctIndex: 0,
      explanation: 'Делим на 3: x>4.',
    },
    {
      id: 'math-014',
      subject: 'math',
      topic: 'Геометрия',
      difficulty: 3,
      text: 'В прямоугольном треугольнике катеты 6 и 8. Гипотенуза равна:',
      options: ['12', '10', '14', '16'],
      correctIndex: 1,
      explanation: 'По теореме Пифагора: √(6²+8²)=√(36+64)=√100=10.',
    },
    {
      id: 'math-015',
      subject: 'math',
      topic: 'Квадратные уравнения',
      difficulty: 3,
      text: 'Дискриминант уравнения x² − 6x + 5 = 0 равен:',
      options: ['16', '36', '1', '−16'],
      correctIndex: 0,
      explanation: 'D=b²−4ac=36−20=16.',
    },

    // ----------------- Физика (phys) -----------------
    {
      id: 'phys-001',
      subject: 'phys',
      topic: 'Механика',
      difficulty: 1,
      text: 'Единица силы в СИ:',
      options: ['Джоуль', 'Ньютон', 'Ватт', 'Паскаль'],
      correctIndex: 1,
      explanation: 'Сила измеряется в Ньютонах (Н).',
    },
    {
      id: 'phys-002',
      subject: 'phys',
      topic: 'Механика',
      difficulty: 1,
      text: 'Формула скорости при равномерном движении:',
      options: ['v = s/t', 'v = at', 'v = ma', 'v = pV'],
      correctIndex: 0,
      explanation: 'Скорость: v = s/t.',
    },
    {
      id: 'phys-003',
      subject: 'phys',
      topic: 'Электричество',
      difficulty: 2,
      text: 'Закон Ома для участка цепи:',
      options: ['I=U/R', 'U=IR²', 'R=UI', 'I=UR'],
      correctIndex: 0,
      explanation: 'I = U/R.',
    },
    {
      id: 'phys-004',
      subject: 'phys',
      topic: 'Электричество',
      difficulty: 2,
      text: 'Единица напряжения:',
      options: ['Вольт', 'Ампер', 'Ом', 'Тесла'],
      correctIndex: 0,
      explanation: 'Напряжение измеряется в Вольтах (В).',
    },
    {
      id: 'phys-005',
      subject: 'phys',
      topic: 'Теплота',
      difficulty: 2,
      text: 'Количество теплоты при нагревании: Q =',
      options: ['cmΔt', 'mgh', 'UI', 'ρV'],
      correctIndex: 0,
      explanation: 'Q = c m Δt.',
    },
    {
      id: 'phys-006',
      subject: 'phys',
      topic: 'Оптика',
      difficulty: 1,
      text: 'При отражении света угол падения равен:',
      options: ['Углу преломления', 'Углу отражения', '90°', '0°'],
      correctIndex: 1,
      explanation: 'Закон отражения: угол падения = угол отражения.',
    },
    {
      id: 'phys-007',
      subject: 'phys',
      topic: 'Давление',
      difficulty: 2,
      text: 'Давление вычисляется по формуле:',
      options: ['p=F/S', 'p=FS', 'p=mg', 'p=ρgh'],
      correctIndex: 0,
      explanation: 'p = F/S.',
    },
    {
      id: 'phys-008',
      subject: 'phys',
      topic: 'Кинематика',
      difficulty: 2,
      text: 'Если тело движется равноускоренно с a=2 м/с² и v₀=0, то скорость через 5 с:',
      options: ['2 м/с', '5 м/с', '10 м/с', '25 м/с'],
      correctIndex: 2,
      explanation: 'v = v₀ + at = 0 + 2·5 = 10 м/с.',
    },
    {
      id: 'phys-009',
      subject: 'phys',
      topic: 'Механика',
      difficulty: 2,
      text: 'Импульс тела p равен:',
      options: ['mv', 'ma', 'mgh', 'F/S'],
      correctIndex: 0,
      explanation: 'p = mv.',
    },
    {
      id: 'phys-010',
      subject: 'phys',
      topic: 'Энергия',
      difficulty: 2,
      text: 'Потенциальная энергия в поле тяжести:',
      options: ['E=mv²/2', 'E=mgh', 'E=F/S', 'E=UI'],
      correctIndex: 1,
      explanation: 'Eп = mgh.',
    },
    {
      id: 'phys-011',
      subject: 'phys',
      topic: 'Электричество',
      difficulty: 3,
      text: 'При U=12 В и R=3 Ом сила тока равна:',
      options: ['2 A', '3 A', '4 A', '6 A'],
      correctIndex: 2,
      explanation: 'I=U/R=12/3=4 A.',
    },
    {
      id: 'phys-012',
      subject: 'phys',
      topic: 'Теплота',
      difficulty: 3,
      text: 'Что происходит с внутренней энергией газа при повышении температуры?',
      options: ['Уменьшается', 'Не меняется', 'Увеличивается', 'Становится нулевой'],
      correctIndex: 2,
      explanation: 'При росте температуры средняя кинетическая энергия частиц растёт → внутренняя энергия увеличивается.',
    },
    {
      id: 'phys-013',
      subject: 'phys',
      topic: 'Оптика',
      difficulty: 2,
      text: 'Единица оптической силы линзы:',
      options: ['Герц', 'Диоптрия', 'Ньютон', 'Вольт'],
      correctIndex: 1,
      explanation: 'Оптическая сила измеряется в диоптриях.',
    },
    {
      id: 'phys-014',
      subject: 'phys',
      topic: 'Колебания',
      difficulty: 3,
      text: 'Период колебаний — это:',
      options: [
        'Число колебаний в секунду',
        'Время одного полного колебания',
        'Скорость колебаний',
        'Амплитуда колебаний',
      ],
      correctIndex: 1,
      explanation: 'Период T — время одного полного колебания.',
    },
    {
      id: 'phys-015',
      subject: 'phys',
      topic: 'Электричество',
      difficulty: 2,
      text: 'Единица электрического сопротивления:',
      options: ['Ом', 'Ампер', 'Вольт', 'Кулон'],
      correctIndex: 0,
      explanation: 'Сопротивление измеряется в Омах (Ω).',
    },

    // ----------------- Химия (chem) -----------------
    {
      id: 'chem-001',
      subject: 'chem',
      topic: 'Периодическая система',
      difficulty: 1,
      text: 'Атомный номер элемента показывает:',
      options: [
        'Число нейтронов',
        'Число протонов в ядре',
        'Массу атома в граммах',
        'Число молекул',
      ],
      correctIndex: 1,
      explanation: 'Порядковый номер = число протонов.',
    },
    {
      id: 'chem-002',
      subject: 'chem',
      topic: 'Растворы',
      difficulty: 2,
      text: 'Массовая доля вещества w =',
      options: ['m(в-ва)/m(р-ра)', 'm(р-ра)/m(в-ва)', 'V(в-ва)/V(р-ра)', 'n·M'],
      correctIndex: 0,
      explanation: 'w = m(вещества) / m(раствора).',
    },
    {
      id: 'chem-003',
      subject: 'chem',
      topic: 'Кислоты/основания',
      difficulty: 1,
      text: 'Формула серной кислоты:',
      options: ['HCl', 'H₂SO₄', 'HNO₃', 'H₂CO₃'],
      correctIndex: 1,
      explanation: 'Серная кислота: H₂SO₄.',
    },
    {
      id: 'chem-004',
      subject: 'chem',
      topic: 'Окислительно-восстановительные реакции',
      difficulty: 2,
      text: 'Окисление — это процесс:',
      options: ['Присоединения электронов', 'Отдачи электронов', 'Растворения', 'Кристаллизации'],
      correctIndex: 1,
      explanation: 'Окисление = отдача электронов.',
    },
    {
      id: 'chem-005',
      subject: 'chem',
      topic: 'Стехиометрия',
      difficulty: 2,
      text: 'Молярная масса воды H₂O равна:',
      options: ['16 г/моль', '18 г/моль', '20 г/моль', '2 г/моль'],
      correctIndex: 1,
      explanation: '2·1 + 16 = 18 г/моль.',
    },
    {
      id: 'chem-006',
      subject: 'chem',
      topic: 'Классы веществ',
      difficulty: 1,
      text: 'NaOH — это:',
      options: ['Кислота', 'Основание', 'Соль', 'Оксид'],
      correctIndex: 1,
      explanation: 'NaOH — щёлочь (основание).',
    },
    {
      id: 'chem-007',
      subject: 'chem',
      topic: 'Химическая связь',
      difficulty: 2,
      text: 'Связь в молекуле Cl₂:',
      options: ['Ионная', 'Ковалентная неполярная', 'Ковалентная полярная', 'Металлическая'],
      correctIndex: 1,
      explanation: 'Два одинаковых атома → ковалентная неполярная связь.',
    },
    {
      id: 'chem-008',
      subject: 'chem',
      topic: 'Газовые законы',
      difficulty: 3,
      text: 'При постоянной температуре произведение pV для данного количества газа:',
      options: ['Увеличивается', 'Уменьшается', 'Остаётся постоянным', 'Становится нулём'],
      correctIndex: 2,
      explanation: 'Закон Бойля–Мариотта: pV = const (T=const).',
    },
    {
      id: 'chem-009',
      subject: 'chem',
      topic: 'Уравнения реакций',
      difficulty: 2,
      text: 'Укажите продукт реакции: 2H₂ + O₂ →',
      options: ['H₂O', 'H₂O₂', 'HO', 'H₂'],
      correctIndex: 0,
      explanation: 'Сбалансированное: 2H₂ + O₂ → 2H₂O.',
    },
    {
      id: 'chem-010',
      subject: 'chem',
      topic: 'Периодическая система',
      difficulty: 2,
      text: 'Элемент с атомным номером 6 — это:',
      options: ['Азот', 'Кислород', 'Углерод', 'Кремний'],
      correctIndex: 2,
      explanation: 'Z=6 соответствует углероду (C).',
    },
    {
      id: 'chem-011',
      subject: 'chem',
      topic: 'Растворы',
      difficulty: 3,
      text: 'Сколько граммов соли нужно для приготовления 200 г 10% раствора?',
      options: ['10 г', '15 г', '20 г', '25 г'],
      correctIndex: 2,
      explanation: '10% от 200 г = 20 г.',
    },
    {
      id: 'chem-012',
      subject: 'chem',
      topic: 'Кислоты/основания',
      difficulty: 2,
      text: 'pH кислого раствора обычно:',
      options: ['>7', '=7', '<7', '=14'],
      correctIndex: 2,
      explanation: 'Кислая среда: pH < 7.',
    },
    {
      id: 'chem-013',
      subject: 'chem',
      topic: 'Органическая химия',
      difficulty: 2,
      text: 'Общая формула алканов:',
      options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'],
      correctIndex: 1,
      explanation: 'Алканы: CₙH₂ₙ₊₂.',
    },
    {
      id: 'chem-014',
      subject: 'chem',
      topic: 'Классы веществ',
      difficulty: 1,
      text: 'CO₂ — это:',
      options: ['Основный оксид', 'Кислотный оксид', 'Соль', 'Основание'],
      correctIndex: 1,
      explanation: 'CO₂ — кислотный оксид (ангидрид угольной кислоты).',
    },
    {
      id: 'chem-015',
      subject: 'chem',
      topic: 'ОВР',
      difficulty: 3,
      text: 'В реакции Fe → Fe²⁺ железо:',
      options: ['Восстанавливается', 'Окисляется', 'Не изменяется', 'Растворяется без изменения степени окисления'],
      correctIndex: 1,
      explanation: 'Fe отдаёт 2e⁻ → окисление.',
    },

    // ----------------- Биология (bio) -----------------
    {
      id: 'bio-001',
      subject: 'bio',
      topic: 'Клетка',
      difficulty: 1,
      text: 'Основная структурно‑функциональная единица живого организма:',
      options: ['Ткань', 'Орган', 'Клетка', 'Система органов'],
      correctIndex: 2,
      explanation: 'Клетка — базовая единица жизни.',
    },
    {
      id: 'bio-002',
      subject: 'bio',
      topic: 'Генетика',
      difficulty: 2,
      text: 'ДНК хранит информацию о:',
      options: ['Питании', 'Наследственных признаках', 'Температуре', 'Давлении'],
      correctIndex: 1,
      explanation: 'ДНК содержит наследственную информацию.',
    },
    {
      id: 'bio-003',
      subject: 'bio',
      topic: 'Анатомия',
      difficulty: 1,
      text: 'Кровь относится к типу ткани:',
      options: ['Эпителиальная', 'Мышечная', 'Соединительная', 'Нервная'],
      correctIndex: 2,
      explanation: 'Кровь — разновидность соединительной ткани.',
    },
    {
      id: 'bio-004',
      subject: 'bio',
      topic: 'Физиология',
      difficulty: 2,
      text: 'Орган, где происходит газообмен у человека:',
      options: ['Желудок', 'Лёгкие', 'Печень', 'Почки'],
      correctIndex: 1,
      explanation: 'Газообмен — в альвеолах лёгких.',
    },
    {
      id: 'bio-005',
      subject: 'bio',
      topic: 'Ботаника',
      difficulty: 2,
      text: 'Фотосинтез происходит в:',
      options: ['Митохондриях', 'Рибосомах', 'Хлоропластах', 'Ядре'],
      correctIndex: 2,
      explanation: 'Фотосинтез идёт в хлоропластах.',
    },
    {
      id: 'bio-006',
      subject: 'bio',
      topic: 'Экология',
      difficulty: 2,
      text: 'Цепь питания начинается с:',
      options: ['Хищников', 'Редуцентов', 'Продуцентов', 'Паразитов'],
      correctIndex: 2,
      explanation: 'Продуценты (растения) — начало цепи питания.',
    },
    {
      id: 'bio-007',
      subject: 'bio',
      topic: 'Анатомия',
      difficulty: 2,
      text: 'Сердце человека имеет камер:',
      options: ['2', '3', '4', '5'],
      correctIndex: 2,
      explanation: '2 предсердия + 2 желудочка = 4 камеры.',
    },
    {
      id: 'bio-008',
      subject: 'bio',
      topic: 'Генетика',
      difficulty: 3,
      text: 'Набор хромосом соматических клеток человека:',
      options: ['n=23', '2n=46', '3n=69', '4n=92'],
      correctIndex: 1,
      explanation: 'Соматические клетки диплоидные: 2n=46.',
    },
    {
      id: 'bio-009',
      subject: 'bio',
      topic: 'Микробиология',
      difficulty: 2,
      text: 'Вирусы отличаются от клеточных организмов тем, что:',
      options: [
        'Имеют клеточную стенку',
        'Не имеют клеточного строения',
        'Имеют ядро',
        'Состоят только из воды',
      ],
      correctIndex: 1,
      explanation: 'Вирусы неклеточные формы жизни.',
    },
    {
      id: 'bio-010',
      subject: 'bio',
      topic: 'Физиология',
      difficulty: 2,
      text: 'Функция эритроцитов:',
      options: ['Свертывание крови', 'Транспорт кислорода', 'Иммунная защита', 'Пищеварение'],
      correctIndex: 1,
      explanation: 'Эритроциты переносят O₂ (гемоглобин).',
    },
    {
      id: 'bio-011',
      subject: 'bio',
      topic: 'Зоология',
      difficulty: 2,
      text: 'Класс насекомых относится к типу:',
      options: ['Хордовые', 'Членистоногие', 'Моллюски', 'Кольчатые черви'],
      correctIndex: 1,
      explanation: 'Насекомые — членистоногие.',
    },
    {
      id: 'bio-012',
      subject: 'bio',
      topic: 'Клетка',
      difficulty: 3,
      text: 'Митохондрии называют «энергетическими станциями» клетки, потому что там происходит:',
      options: ['Фотосинтез', 'Синтез белка', 'Клеточное дыхание', 'Хранение ДНК'],
      correctIndex: 2,
      explanation: 'Основной синтез АТФ при дыхании — в митохондриях.',
    },
    {
      id: 'bio-013',
      subject: 'bio',
      topic: 'Эволюция',
      difficulty: 3,
      text: 'Естественный отбор приводит к:',
      options: ['Увеличению мусора', 'Приспособленности организмов', 'Исчезновению наследственности', 'Отсутствию изменений'],
      correctIndex: 1,
      explanation: 'Естественный отбор закрепляет полезные признаки → приспособленность.',
    },
    {
      id: 'bio-014',
      subject: 'bio',
      topic: 'Анатомия',
      difficulty: 1,
      text: 'Кость относится к типу ткани:',
      options: ['Соединительная', 'Нервная', 'Эпителиальная', 'Мышечная'],
      correctIndex: 0,
      explanation: 'Костная ткань — соединительная.',
    },
    {
      id: 'bio-015',
      subject: 'bio',
      topic: 'Физиология',
      difficulty: 2,
      text: 'Ферменты — это в основном:',
      options: ['Жиры', 'Белки', 'Углеводы', 'Вода'],
      correctIndex: 1,
      explanation: 'Большинство ферментов — белки.',
    },

    // ----------------- География (geo) -----------------
    {
      id: 'geo-001',
      subject: 'geo',
      topic: 'Климат',
      difficulty: 1,
      text: 'Климат Казахстана в целом характеризуется как:',
      options: ['Морской', 'Резко континентальный', 'Тропический', 'Экваториальный'],
      correctIndex: 1,
      explanation: 'Большая удалённость от океанов → резко континентальный климат.',
    },
    {
      id: 'geo-002',
      subject: 'geo',
      topic: 'Картография',
      difficulty: 1,
      text: 'Условные знаки на карте нужны для:',
      options: ['Украшения', 'Показа объектов местности', 'Измерения температуры', 'Оценки знаний'],
      correctIndex: 1,
      explanation: 'Условные знаки отображают объекты и явления.',
    },
    {
      id: 'geo-003',
      subject: 'geo',
      topic: 'Материки',
      difficulty: 1,
      text: 'Самый большой материк по площади:',
      options: ['Африка', 'Евразия', 'Антарктида', 'Австралия'],
      correctIndex: 1,
      explanation: 'Евразия — крупнейший материк.',
    },
    {
      id: 'geo-004',
      subject: 'geo',
      topic: 'Океаны',
      difficulty: 1,
      text: 'Самый большой океан:',
      options: ['Индийский', 'Атлантический', 'Тихий', 'Северный Ледовитый'],
      correctIndex: 2,
      explanation: 'Тихий океан крупнейший.',
    },
    {
      id: 'geo-005',
      subject: 'geo',
      topic: 'Атмосфера',
      difficulty: 2,
      text: 'Слой атмосферы, где формируется погода:',
      options: ['Стратосфера', 'Тропосфера', 'Мезосфера', 'Термосфера'],
      correctIndex: 1,
      explanation: 'Погодные явления — в тропосфере.',
    },
    {
      id: 'geo-006',
      subject: 'geo',
      topic: 'Гидросфера',
      difficulty: 2,
      text: 'К крупнейшим внутренним водоёмам Казахстана относится:',
      options: ['Каспийское море', 'Средиземное море', 'Балтийское море', 'Красное море'],
      correctIndex: 0,
      explanation: 'Каспий — крупнейший водоём региона.',
    },
    {
      id: 'geo-007',
      subject: 'geo',
      topic: 'Рельеф',
      difficulty: 2,
      text: 'Горы Тянь-Шань расположены преимущественно на:',
      options: ['Севере Казахстана', 'Юге и юго‑востоке Казахстана', 'Западе Казахстана', 'В центре Казахстана'],
      correctIndex: 1,
      explanation: 'Тянь-Шань — юг/юго‑восток.',
    },
    {
      id: 'geo-008',
      subject: 'geo',
      topic: 'Население',
      difficulty: 2,
      text: 'Урбанизация — это:',
      options: ['Рост сельского населения', 'Рост городов и доли городского населения', 'Снижение миграции', 'Изменение климата'],
      correctIndex: 1,
      explanation: 'Урбанизация — рост роли городов.',
    },
    {
      id: 'geo-009',
      subject: 'geo',
      topic: 'Экология',
      difficulty: 3,
      text: 'Основная причина высыхания Аральского моря связана с:',
      options: ['Землетрясениями', 'Отводом воды рек на орошение', 'Извержением вулкана', 'Падением метеорита'],
      correctIndex: 1,
      explanation: 'Сокращение притока из-за ирригации Амударьи и Сырдарьи.',
    },
    {
      id: 'geo-010',
      subject: 'geo',
      topic: 'Экономическая география',
      difficulty: 2,
      text: 'К полезным ископаемым Казахстана относится:',
      options: ['Нефть', 'Бокситы', 'Уран', 'Все перечисленное'],
      correctIndex: 3,
      explanation: 'Казахстан богат нефтью, бокситами и ураном.',
    },
    {
      id: 'geo-011',
      subject: 'geo',
      topic: 'Климат',
      difficulty: 2,
      text: 'Амплитуда температуры — это разница между:',
      options: ['Давлением и температурой', 'Максимальной и минимальной температурой', 'Высотой и широтой', 'Осадками и ветром'],
      correctIndex: 1,
      explanation: 'Амплитуда = Tmax − Tmin.',
    },
    {
      id: 'geo-012',
      subject: 'geo',
      topic: 'Картография',
      difficulty: 3,
      text: 'Масштаб 1:100 000 означает, что 1 см на карте соответствует:',
      options: ['100 м', '1 км', '10 км', '100 км'],
      correctIndex: 1,
      explanation: '1 см = 100 000 см = 1 000 м = 1 км.',
    },
    {
      id: 'geo-013',
      subject: 'geo',
      topic: 'Рельеф',
      difficulty: 2,
      text: 'Самая высокая точка Казахстана:',
      options: ['Хан-Тенгри', 'Эльбрус', 'Монблан', 'Килиманджаро'],
      correctIndex: 0,
      explanation: 'Пик Хан‑Тенгри — одна из высочайших точек (в пределах РК).',
    },
    {
      id: 'geo-014',
      subject: 'geo',
      topic: 'Гидросфера',
      difficulty: 2,
      text: 'Крупная река, протекающая через Казахстан:',
      options: ['Амазонка', 'Енисей', 'Иртыш', 'Нил'],
      correctIndex: 2,
      explanation: 'Иртыш — крупная река Казахстана.',
    },
    {
      id: 'geo-015',
      subject: 'geo',
      topic: 'Атмосфера',
      difficulty: 1,
      text: 'Основной газ атмосферы Земли:',
      options: ['Кислород', 'Азот', 'Углекислый газ', 'Водород'],
      correctIndex: 1,
      explanation: 'Азот составляет около 78% атмосферы.',
    },

    // ----------------- Информатика (inf) -----------------
    {
      id: 'inf-001',
      subject: 'inf',
      topic: 'Базы',
      difficulty: 1,
      text: 'Бит — это:',
      options: ['8 байт', 'Минимальная единица информации', '1024 байта', 'Скорость интернета'],
      correctIndex: 1,
      explanation: 'Бит — минимальная единица информации (0 или 1).',
    },
    {
      id: 'inf-002',
      subject: 'inf',
      topic: 'Единицы',
      difficulty: 1,
      text: '1 байт равен:',
      options: ['2 бит', '4 бит', '8 бит', '16 бит'],
      correctIndex: 2,
      explanation: '1 байт = 8 бит.',
    },
    {
      id: 'inf-003',
      subject: 'inf',
      topic: 'Алгоритмы',
      difficulty: 2,
      text: 'Алгоритм — это:',
      options: [
        'Случайный набор действий',
        'Чёткая последовательность действий для решения задачи',
        'Только компьютерная программа',
        'Файл с картинками',
      ],
      correctIndex: 1,
      explanation: 'Алгоритм — упорядоченные шаги для решения задачи.',
    },
    {
      id: 'inf-004',
      subject: 'inf',
      topic: 'Логика',
      difficulty: 2,
      text: 'Логическое И (AND) истинно, если:',
      options: ['Оба ложны', 'Оба истинны', 'Хотя бы один истинен', 'Всегда истинно'],
      correctIndex: 1,
      explanation: 'AND = true только когда оба операнда true.',
    },
    {
      id: 'inf-005',
      subject: 'inf',
      topic: 'Сети',
      difficulty: 2,
      text: 'HTTP — это протокол:',
      options: ['Передачи гипертекста', 'Шифрования диска', 'Хранения файлов', 'Работы принтера'],
      correctIndex: 0,
      explanation: 'HTTP — HyperText Transfer Protocol.',
    },
    {
      id: 'inf-006',
      subject: 'inf',
      topic: 'ОС',
      difficulty: 1,
      text: 'Операционная система — это:',
      options: ['Текстовый редактор', 'Устройство вывода', 'Программа управления ресурсами компьютера', 'Антивирус'],
      correctIndex: 2,
      explanation: 'ОС управляет аппаратными ресурсами и программами.',
    },
    {
      id: 'inf-007',
      subject: 'inf',
      topic: 'Программирование',
      difficulty: 2,
      text: 'Переменная в программировании — это:',
      options: ['Фиксированное число', 'Имя для области памяти, где хранится значение', 'Только текст', 'Клавиша на клавиатуре'],
      correctIndex: 1,
      explanation: 'Переменная — контейнер для значения.',
    },
    {
      id: 'inf-008',
      subject: 'inf',
      topic: 'Кодирование',
      difficulty: 2,
      text: 'Двоичная система счисления использует цифры:',
      options: ['0 и 1', '0–7', '0–9', '0–15'],
      correctIndex: 0,
      explanation: 'В двоичной системе только 0 и 1.',
    },
    {
      id: 'inf-009',
      subject: 'inf',
      topic: 'Структуры данных',
      difficulty: 3,
      text: 'Стек (stack) работает по принципу:',
      options: ['FIFO', 'LIFO', 'Случайно', 'По алфавиту'],
      correctIndex: 1,
      explanation: 'Stack: Last In — First Out.',
    },
    {
      id: 'inf-010',
      subject: 'inf',
      topic: 'Сети',
      difficulty: 3,
      text: 'IP‑адрес чаще всего используется для:',
      options: ['Определения устройства в сети', 'Хранения фотографий', 'Ускорения процессора', 'Проверки орфографии'],
      correctIndex: 0,
      explanation: 'IP идентифицирует устройство/узел в сети.',
    },
    {
      id: 'inf-011',
      subject: 'inf',
      topic: 'Кибербезопасность',
      difficulty: 2,
      text: 'Фишинг — это:',
      options: [
        'Метод охлаждения компьютера',
        'Обман для получения данных (паролей/карт)',
        'Сжатие файлов',
        'Сборка ПК',
      ],
      correctIndex: 1,
      explanation: 'Фишинг — мошенничество для кражи данных.',
    },
    {
      id: 'inf-012',
      subject: 'inf',
      topic: 'Логика',
      difficulty: 2,
      text: 'Логическое ИЛИ (OR) ложно, если:',
      options: ['Оба истинны', 'Хотя бы один истинен', 'Оба ложны', 'Всегда ложно'],
      correctIndex: 2,
      explanation: 'OR = false только когда оба операнда false.',
    },
    {
      id: 'inf-013',
      subject: 'inf',
      topic: 'Алгоритмы',
      difficulty: 3,
      text: 'Сложность O(n) означает, что время работы:',
      options: ['Постоянное', 'Линейно зависит от n', 'Квадратично зависит от n', 'Экспоненциально зависит от n'],
      correctIndex: 1,
      explanation: 'O(n) — линейная зависимость.',
    },
    {
      id: 'inf-014',
      subject: 'inf',
      topic: 'Файлы',
      difficulty: 1,
      text: 'Расширение файла обычно показывает:',
      options: ['Размер', 'Тип файла/формат', 'Скорость', 'Цвет'],
      correctIndex: 1,
      explanation: 'Например .png, .docx — тип/формат файла.',
    },
    {
      id: 'inf-015',
      subject: 'inf',
      topic: 'Базы данных',
      difficulty: 3,
      text: 'SQL чаще всего используется для:',
      options: ['Монтажа видео', 'Работы с базами данных', 'Рисования', 'Печати'],
      correctIndex: 1,
      explanation: 'SQL — язык запросов к БД.',
    },

    // ----------------- Английский (eng) -----------------
    {
      id: 'eng-001',
      subject: 'eng',
      topic: 'Grammar',
      difficulty: 1,
      text: 'Choose the correct form: She ___ to school every day.',
      options: ['go', 'goes', 'going', 'gone'],
      correctIndex: 1,
      explanation: 'Present Simple (he/she/it) → goes.',
    },
    {
      id: 'eng-002',
      subject: 'eng',
      topic: 'Vocabulary',
      difficulty: 1,
      text: 'Synonym of “big” is:',
      options: ['small', 'large', 'short', 'late'],
      correctIndex: 1,
      explanation: 'Big = large.',
    },
    {
      id: 'eng-003',
      subject: 'eng',
      topic: 'Grammar',
      difficulty: 2,
      text: 'Choose the correct sentence:',
      options: ['He don’t like tea.', 'He doesn’t like tea.', 'He doesn’t likes tea.', 'He not like tea.'],
      correctIndex: 1,
      explanation: 'He + does not → doesn’t like.',
    },
    {
      id: 'eng-004',
      subject: 'eng',
      topic: 'Tenses',
      difficulty: 2,
      text: 'I ___ my homework yesterday.',
      options: ['do', 'did', 'done', 'doing'],
      correctIndex: 1,
      explanation: 'Yesterday → Past Simple → did.',
    },
    {
      id: 'eng-005',
      subject: 'eng',
      topic: 'Prepositions',
      difficulty: 1,
      text: 'We are interested ___ science.',
      options: ['on', 'in', 'at', 'to'],
      correctIndex: 1,
      explanation: 'Interested in.',
    },
    {
      id: 'eng-006',
      subject: 'eng',
      topic: 'Articles',
      difficulty: 2,
      text: 'He is ___ engineer.',
      options: ['a', 'an', 'the', '—'],
      correctIndex: 1,
      explanation: 'Engineer starts with vowel sound → an.',
    },
    {
      id: 'eng-007',
      subject: 'eng',
      topic: 'Conditionals',
      difficulty: 3,
      text: 'If I ___ time, I will help you.',
      options: ['have', 'will have', 'had', 'having'],
      correctIndex: 0,
      explanation: 'First conditional: If + Present Simple, will + V.',
    },
    {
      id: 'eng-008',
      subject: 'eng',
      topic: 'Vocabulary',
      difficulty: 2,
      text: 'Opposite of “cheap” is:',
      options: ['expensive', 'easy', 'empty', 'early'],
      correctIndex: 0,
      explanation: 'Cheap ↔ expensive.',
    },
    {
      id: 'eng-009',
      subject: 'eng',
      topic: 'Grammar',
      difficulty: 2,
      text: 'Choose correct: There ___ many students in the class.',
      options: ['is', 'are', 'was', 'be'],
      correctIndex: 1,
      explanation: 'Many students → plural → are.',
    },
    {
      id: 'eng-010',
      subject: 'eng',
      topic: 'Tenses',
      difficulty: 3,
      text: 'I have lived here ___ 2019.',
      options: ['for', 'since', 'during', 'from'],
      correctIndex: 1,
      explanation: 'Since + starting point (2019).',
    },
    {
      id: 'eng-011',
      subject: 'eng',
      topic: 'Modals',
      difficulty: 2,
      text: 'You ___ wear a seatbelt. (obligation)',
      options: ['can', 'must', 'might', 'would'],
      correctIndex: 1,
      explanation: 'Obligation → must.',
    },
    {
      id: 'eng-012',
      subject: 'eng',
      topic: 'Pronouns',
      difficulty: 1,
      text: 'This book is ___. (I)',
      options: ['me', 'my', 'mine', 'I'],
      correctIndex: 2,
      explanation: 'Possessive pronoun: mine.',
    },
    {
      id: 'eng-013',
      subject: 'eng',
      topic: 'Grammar',
      difficulty: 2,
      text: 'Choose correct: She is good ___ math.',
      options: ['in', 'on', 'at', 'to'],
      correctIndex: 2,
      explanation: 'Good at.',
    },
    {
      id: 'eng-014',
      subject: 'eng',
      topic: 'Vocabulary',
      difficulty: 2,
      text: '“Improve” means:',
      options: ['get worse', 'make better', 'stop', 'hide'],
      correctIndex: 1,
      explanation: 'Improve = make better.',
    },
    {
      id: 'eng-015',
      subject: 'eng',
      topic: 'Reading',
      difficulty: 3,
      text: 'Choose the best continuation: “Although it was raining, ...”',
      options: [
        'we stayed at home because we were tired.',
        'we went for a walk anyway.',
        'it will rain tomorrow.',
        'rain is water.',
      ],
      correctIndex: 1,
      explanation: 'Although (contrast) → went for a walk anyway.',
    },

    // ----------------- Казахский язык (kaz) -----------------
    {
      id: 'kaz-001',
      subject: 'kaz',
      topic: 'Лексика',
      difficulty: 1,
      text: '«Сәлем» сөзінің мағынасы:',
      options: ['Қоштасу', 'Амандасу', 'Сұрау', 'Тыйым'],
      correctIndex: 1,
      explanation: '«Сәлем» — амандасу.',
    },
    {
      id: 'kaz-002',
      subject: 'kaz',
      topic: 'Емле',
      difficulty: 2,
      text: 'Дұрыс жазылған сөзді табыңыз:',
      options: ['қәзір', 'қазір', 'казір', 'қазыр'],
      correctIndex: 1,
      explanation: 'Дұрысы: қазір.',
    },
    {
      id: 'kaz-003',
      subject: 'kaz',
      topic: 'Грамматика',
      difficulty: 2,
      text: 'Септік жалғауы бар сөзді көрсетіңіз:',
      options: ['Кітап', 'Кітаптар', 'Кітапқа', 'Кітапшы'],
      correctIndex: 2,
      explanation: '«Кітапқа» — барыс септік.',
    },
    {
      id: 'kaz-004',
      subject: 'kaz',
      topic: 'Сөз таптары',
      difficulty: 1,
      text: '«Жүгіру» сөзі қай сөз табына жатады?',
      options: ['Зат есім', 'Етістік', 'Сын есім', 'Үстеу'],
      correctIndex: 1,
      explanation: 'Жүгіру — қимыл/іс‑әрекет → етістік.',
    },
    {
      id: 'kaz-005',
      subject: 'kaz',
      topic: 'Тыныс белгілері',
      difficulty: 2,
      text: 'Қаратпа сөзді ажырататын тыныс белгі:',
      options: ['Нүкте', 'Үтір', 'Сұрақ белгісі', 'Қос нүкте'],
      correctIndex: 1,
      explanation: 'Қаратпа сөз көбіне үтірмен бөлінеді.',
    },
    {
      id: 'kaz-006',
      subject: 'kaz',
      topic: 'Лексика',
      difficulty: 2,
      text: 'Синонимді табыңыз: «батыр»',
      options: ['қайсар', 'қорқақ', 'әлсіз', 'жалқау'],
      correctIndex: 0,
      explanation: 'Батыр — қайсар (жақын мағына).',
    },
    {
      id: 'kaz-007',
      subject: 'kaz',
      topic: 'Сөз құрамы',
      difficulty: 3,
      text: '«Оқушылар» сөзіндегі жұрнақ/жалғау:',
      options: ['-у', '-шы', '-лар', '-лар/ -лер көптік жалғауы'],
      correctIndex: 3,
      explanation: 'Көптік жалғау: -лар/-лер.',
    },
    {
      id: 'kaz-008',
      subject: 'kaz',
      topic: 'Емле',
      difficulty: 1,
      text: 'Дұрыс нұсқаны таңдаңыз:',
      options: ['бір-ақ', 'бірақ', 'бірәқ', 'бір ақ'],
      correctIndex: 1,
      explanation: 'Дұрысы: бірақ.',
    },
    {
      id: 'kaz-009',
      subject: 'kaz',
      topic: 'Грамматика',
      difficulty: 2,
      text: 'Көптік жалғаулы сөзді табыңыз:',
      options: ['бала', 'балалар', 'балалық', 'баланың'],
      correctIndex: 1,
      explanation: 'Балалар — көптік жалғау.',
    },
    {
      id: 'kaz-010',
      subject: 'kaz',
      topic: 'Сөз таптары',
      difficulty: 2,
      text: '«Әдемі» сөзі:',
      options: ['Сын есім', 'Етістік', 'Зат есім', 'Шылау'],
      correctIndex: 0,
      explanation: 'Әдемі — сын есім.',
    },
    {
      id: 'kaz-011',
      subject: 'kaz',
      topic: 'Сөйлем мүшелері',
      difficulty: 3,
      text: '«Мен кітап оқыдым.» сөйлеміндегі баяндауыш:',
      options: ['Мен', 'кітап', 'оқыдым', 'оқу'],
      correctIndex: 2,
      explanation: 'Баяндауыш — «оқыдым».',
    },
    {
      id: 'kaz-012',
      subject: 'kaz',
      topic: 'Тыныс белгілері',
      difficulty: 2,
      text: 'Бірыңғай мүшелерді ажырататын тыныс белгі:',
      options: ['Үтір', 'Тырнақша', 'Жақша', 'Сызықша'],
      correctIndex: 0,
      explanation: 'Бірыңғай мүшелер үтірмен бөлінеді.',
    },
    {
      id: 'kaz-013',
      subject: 'kaz',
      topic: 'Лексика',
      difficulty: 2,
      text: 'Антонимді табыңыз: «жақсы»',
      options: ['керемет', 'жаман', 'тамаша', 'әсем'],
      correctIndex: 1,
      explanation: 'Жақсы ↔ жаман.',
    },
    {
      id: 'kaz-014',
      subject: 'kaz',
      topic: 'Орфография',
      difficulty: 2,
      text: 'Дұрыс жазылған сөз:',
      options: ['тәуелсіздік', 'тәуелсіздікк', 'тәуелсіздікь', 'тәуелсыздык'],
      correctIndex: 0,
      explanation: 'Дұрысы: тәуелсіздік.',
    },
    {
      id: 'kaz-015',
      subject: 'kaz',
      topic: 'Грамматика',
      difficulty: 3,
      text: '«Көрдім» сөзі қай шақта?',
      options: ['Осы шақ', 'Келер шақ', 'Өткен шақ', 'Бұйрық рай'],
      correctIndex: 2,
      explanation: 'Көрдім — өткен шақ.',
    },

    // ----------------- Русский язык (rus) -----------------
    {
      id: 'rus-001',
      subject: 'rus',
      topic: 'Орфография',
      difficulty: 1,
      text: 'Выберите слово с безударной гласной, проверяемой ударением:',
      options: ['молоко', 'гора', 'пальто', 'какао'],
      correctIndex: 1,
      explanation: 'гора → горы (проверка).',
    },
    {
      id: 'rus-002',
      subject: 'rus',
      topic: 'Пунктуация',
      difficulty: 2,
      text: 'В каком предложении нужна запятая?',
      options: [
        'Когда наступила весна мы поехали в горы.',
        'Солнце светило ярко.',
        'Мы читали книгу.',
        'На улице было тепло.',
      ],
      correctIndex: 0,
      explanation: 'После придаточного: «Когда наступила весна, ...».',
    },
    {
      id: 'rus-003',
      subject: 'rus',
      topic: 'Лексика',
      difficulty: 1,
      text: 'Синоним к слову «быстрый»:',
      options: ['медленный', 'скорый', 'тяжёлый', 'тихий'],
      correctIndex: 1,
      explanation: 'Быстрый ≈ скорый.',
    },
    {
      id: 'rus-004',
      subject: 'rus',
      topic: 'Грамматика',
      difficulty: 2,
      text: 'Укажите существительное:',
      options: ['красивый', 'читать', 'дерево', 'быстро'],
      correctIndex: 2,
      explanation: '«дерево» — существительное.',
    },
    {
      id: 'rus-005',
      subject: 'rus',
      topic: 'Орфография',
      difficulty: 2,
      text: 'Выберите правильное написание:',
      options: ['прийти', 'прийтти', 'преити', 'приити'],
      correctIndex: 0,
      explanation: 'Правильно: прийти.',
    },
    {
      id: 'rus-006',
      subject: 'rus',
      topic: 'Пунктуация',
      difficulty: 2,
      text: 'Однородные члены предложения разделяются:',
      options: ['точкой', 'запятой', 'двойной точкой', 'скобками'],
      correctIndex: 1,
      explanation: 'Однородные члены часто разделяются запятыми.',
    },
    {
      id: 'rus-007',
      subject: 'rus',
      topic: 'Грамматика',
      difficulty: 2,
      text: 'Причастие — это:',
      options: [
        'Часть речи, обозначающая предмет',
        'Форма глагола, сочетающая признаки глагола и прилагательного',
        'Часть речи, обозначающая признак предмета',
        'Служебная часть речи',
      ],
      correctIndex: 1,
      explanation: 'Причастие сочетает признаки глагола и прилагательного.',
    },
    {
      id: 'rus-008',
      subject: 'rus',
      topic: 'Орфография',
      difficulty: 3,
      text: 'В каком слове пишется НН?',
      options: ['ветре..ый', 'деревя..ый', 'искусстве..ый', 'глиня..ый'],
      correctIndex: 2,
      explanation: 'Искусственный — суффикс -енн-/-онн- → НН.',
    },
    {
      id: 'rus-009',
      subject: 'rus',
      topic: 'Лексика',
      difficulty: 2,
      text: 'Фразеологизм — это:',
      options: ['Случайное слово', 'Устойчивое выражение', 'Иностранное слово', 'Сокращение'],
      correctIndex: 1,
      explanation: 'Фразеологизм — устойчивый оборот.',
    },
    {
      id: 'rus-010',
      subject: 'rus',
      topic: 'Пунктуация',
      difficulty: 3,
      text: 'Выберите вариант с правильной пунктуацией:',
      options: [
        'Я знаю что ты придёшь.',
        'Я знаю, что ты придёшь.',
        'Я, знаю что ты придёшь.',
        'Я знаю что, ты придёшь.',
      ],
      correctIndex: 1,
      explanation: 'Запятая перед «что» в СПП: «Я знаю, что...»',
    },
    {
      id: 'rus-011',
      subject: 'rus',
      topic: 'Грамматика',
      difficulty: 1,
      text: 'Слово «быстро» — это:',
      options: ['Существительное', 'Наречие', 'Глагол', 'Прилагательное'],
      correctIndex: 1,
      explanation: '«быстро» отвечает на «как?» → наречие.',
    },
    {
      id: 'rus-012',
      subject: 'rus',
      topic: 'Орфография',
      difficulty: 2,
      text: 'Слитно пишется:',
      options: ['не ( )красивый (если есть противопоставление)', 'неинтересный (нет противопоставления)', 'не ( )высокий, а низкий', 'не ( )друг'],
      correctIndex: 1,
      explanation: 'Без противопоставления “неинтересный” пишется слитно.',
    },
    {
      id: 'rus-013',
      subject: 'rus',
      topic: 'Лексика',
      difficulty: 1,
      text: 'Антоним к слову «смелый»:',
      options: ['храбрый', 'трусливый', 'сильный', 'умный'],
      correctIndex: 1,
      explanation: 'Смелый ↔ трусливый.',
    },
    {
      id: 'rus-014',
      subject: 'rus',
      topic: 'Грамматика',
      difficulty: 2,
      text: 'Укажите местоимение:',
      options: ['стол', 'он', 'красный', 'читать'],
      correctIndex: 1,
      explanation: '«он» — местоимение.',
    },
    {
      id: 'rus-015',
      subject: 'rus',
      topic: 'Пунктуация',
      difficulty: 2,
      text: 'Обращение в предложении выделяется:',
      options: ['запятыми', 'двойными кавычками', 'скобками', 'точкой с запятой'],
      correctIndex: 0,
      explanation: 'Обращение выделяется запятыми.',
    },

    // ----------------- Всемирная история (whist) -----------------
    {
      id: 'whist-001',
      subject: 'whist',
      topic: 'Древний мир',
      difficulty: 1,
      text: 'Древняя цивилизация, возникшая в долине Нила:',
      options: ['Рим', 'Египет', 'Китай', 'Вавилон'],
      correctIndex: 1,
      explanation: 'Речь про Древний Египет.',
    },
    {
      id: 'whist-002',
      subject: 'whist',
      topic: 'Средние века',
      difficulty: 2,
      text: 'Ренессанс (Возрождение) начался в:',
      options: ['Италии', 'Казахстане', 'Австралии', 'Северной Америке'],
      correctIndex: 0,
      explanation: 'Раннее Возрождение связано с Италией.',
    },
    {
      id: 'whist-003',
      subject: 'whist',
      topic: 'Новая история',
      difficulty: 2,
      text: 'Великая французская революция началась в:',
      options: ['1492', '1789', '1914', '1945'],
      correctIndex: 1,
      explanation: '1789 год.',
    },
    {
      id: 'whist-004',
      subject: 'whist',
      topic: 'XX век',
      difficulty: 1,
      text: 'Вторая мировая война началась в:',
      options: ['1918', '1939', '1941', '1945'],
      correctIndex: 1,
      explanation: '1939 год.',
    },
    {
      id: 'whist-005',
      subject: 'whist',
      topic: 'Древний мир',
      difficulty: 2,
      text: 'Демократия как форма правления получила развитие в:',
      options: ['Спарте', 'Афинах', 'Персии', 'Египте'],
      correctIndex: 1,
      explanation: 'Афинская демократия.',
    },
    {
      id: 'whist-006',
      subject: 'whist',
      topic: 'Средние века',
      difficulty: 2,
      text: 'Феодализм характерен прежде всего для:',
      options: ['Средневековой Европы', 'Космической эры', 'Каменного века', 'Будущего'],
      correctIndex: 0,
      explanation: 'Феодальные отношения — признак средневековой Европы.',
    },
    {
      id: 'whist-007',
      subject: 'whist',
      topic: 'Новая история',
      difficulty: 3,
      text: 'Колумб открыл Америку в:',
      options: ['1492', '1592', '1392', '1692'],
      correctIndex: 0,
      explanation: '1492 год.',
    },
    {
      id: 'whist-008',
      subject: 'whist',
      topic: 'XX век',
      difficulty: 2,
      text: 'ООН была создана в:',
      options: ['1919', '1945', '1955', '2001'],
      correctIndex: 1,
      explanation: 'ООН создана в 1945 году.',
    },
    {
      id: 'whist-009',
      subject: 'whist',
      topic: 'Античность',
      difficulty: 2,
      text: 'Римская империя делилась на:',
      options: ['Западную и Восточную', 'Северную и Южную', 'Левую и Правую', 'Нет деления'],
      correctIndex: 0,
      explanation: 'Позднее разделение на Западную и Восточную части.',
    },
    {
      id: 'whist-010',
      subject: 'whist',
      topic: 'Средние века',
      difficulty: 3,
      text: 'Крестовые походы были направлены в основном в:',
      options: ['Северную Америку', 'Иерусалим и Ближний Восток', 'Сибирь', 'Австралию'],
      correctIndex: 1,
      explanation: 'Цель — Святую землю (Иерусалим).',
    },
    {
      id: 'whist-011',
      subject: 'whist',
      topic: 'Новая история',
      difficulty: 2,
      text: 'Промышленная революция началась в:',
      options: ['Англии', 'Японии', 'Казахстане', 'Египте'],
      correctIndex: 0,
      explanation: 'Начало промышленной революции — Великобритания.',
    },
    {
      id: 'whist-012',
      subject: 'whist',
      topic: 'XX век',
      difficulty: 3,
      text: 'Холодная война — это противостояние между:',
      options: ['Францией и Италией', 'США и СССР', 'Китаем и Индией', 'Испанией и Португалией'],
      correctIndex: 1,
      explanation: 'Ключевое противостояние: США ↔ СССР.',
    },
    {
      id: 'whist-013',
      subject: 'whist',
      topic: 'Античность',
      difficulty: 2,
      text: 'Олимпийские игры зародились в:',
      options: ['Древнем Риме', 'Древней Греции', 'Древнем Египте', 'Древнем Китае'],
      correctIndex: 1,
      explanation: 'Олимпийские игры — Древняя Греция.',
    },
    {
      id: 'whist-014',
      subject: 'whist',
      topic: 'Средние века',
      difficulty: 2,
      text: 'Магна Карта (Великая хартия вольностей) подписана в:',
      options: ['1215', '1315', '1415', '1515'],
      correctIndex: 0,
      explanation: '1215 год (Англия).',
    },
    {
      id: 'whist-015',
      subject: 'whist',
      topic: 'Новая история',
      difficulty: 2,
      text: 'Реформация связана с именем:',
      options: ['Мартин Лютер', 'Юлий Цезарь', 'Александр Македонский', 'Наполеон'],
      correctIndex: 0,
      explanation: 'Мартин Лютер — ключевая фигура Реформации.',
    },
  ];

  // ----------------- Генератор большого банка вопросов (KK) -----------------
  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function shuffleWithSeed(list, seed) {
    const rand = seededRand(seed);
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function pickDistinct(pool, count, seed) {
    if (pool.length <= count) return pool.slice();
    return shuffleWithSeed(pool, seed).slice(0, count);
  }

  function makeChoiceSet(correct, wrongs, seed) {
    const raw = [correct, ...wrongs];
    const uniq = [];
    for (const v of raw) if (!uniq.includes(v)) uniq.push(v);
    const options = shuffleWithSeed(uniq.slice(0, 4), seed);
    return { options, correctIndex: options.indexOf(correct) };
  }

  function makeNumericChoices(correct, seed, spread) {
    const base = Number(correct);
    const s = spread || Math.max(2, Math.floor(Math.abs(base) * 0.15));
    const wrongs = [base + s, base - s, base + s * 2].map((v) => String(v));
    return makeChoiceSet(String(base), wrongs, seed);
  }

  function genMgram(count, seedBase) {
    const res = [];
    const percents = [5, 10, 15, 20, 25, 30, 40];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 13;
      const t = i % 6;
      let q;
      if (t === 0) {
        const p = percents[seed % percents.length];
        const n = 100 + (seed % 25) * 10 + (diff === 3 ? 200 : 0);
        const ans = Math.round((n * p) / 100);
        const choices = makeNumericChoices(ans, seed, 10 + diff * 5);
        q = {
          topic: 'Пайыздар',
          text: `${n} санының ${p}%-ын табыңыз.`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `${p}% = ${p / 100}. ${p / 100} × ${n} = ${ans}.`,
        };
      } else if (t === 1) {
        const a = 10 + (seed % 12) * 2;
        const d = 2 + (seed % 6) * 2;
        const nums = [a, a + d, a + 2 * d, a + 3 * d];
        const ans = Math.round((nums.reduce((s, v) => s + v, 0) / nums.length));
        const choices = makeNumericChoices(ans, seed + 7, 4 + diff * 3);
        q = {
          topic: 'Орташа мән',
          text: `${nums.join(', ')} сандарының арифметикалық ортасы:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `Орташа = (${nums.join('+')}) / ${nums.length} = ${ans}.`,
        };
      } else if (t === 2) {
        const price = 50 + (seed % 20) * 10;
        const c1 = 3 + (seed % 5);
        const c2 = c1 + 2 + (diff === 3 ? 1 : 0);
        const total = price * c1;
        const ans = price * c2;
        const choices = makeNumericChoices(ans, seed + 9, 50 + diff * 20);
        q = {
          topic: 'Пропорция',
          text: `Егер ${c1} дәптер ${total} тг тұрса, ${c2} дәптер қанша тұрады?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `1 дәптер = ${total} / ${c1} = ${price} тг. ${c2} × ${price} = ${ans} тг.`,
        };
      } else if (t === 3) {
        const a = 4 + (seed % 15);
        const b = 5 + (seed % 12);
        const ans = a * b;
        const choices = makeNumericChoices(ans, seed + 11, 6 + diff * 4);
        q = {
          topic: 'Аудан',
          text: `Қабырғалары ${a} және ${b} болатын тік төртбұрыштың ауданы:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `S = a×b = ${a}×${b} = ${ans}.`,
        };
      } else if (t === 4) {
        const h = 1 + (seed % 5) + (diff === 1 ? 0.5 : diff === 2 ? 1.5 : 2.5);
        const ans = Math.round(h * 60);
        const choices = makeNumericChoices(ans, seed + 21, 30 + diff * 10);
        q = {
          topic: 'Өлшем бірліктері',
          text: `${h} сағатта қанша минут бар?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `${h} × 60 = ${ans} минут.`,
        };
      } else {
        const r = 2 + (seed % 5);
        const b = 1 + (seed % 4);
        const ans = `${r}/${r + b}`;
        const wrongs = [`${b}/${r + b}`, `${r}/${r + b + 1}`, `${r + 1}/${r + b}`];
        const choices = makeChoiceSet(ans, wrongs, seed + 31);
        q = {
          topic: 'Ықтималдық',
          text: `Қапшықта ${r} қызыл және ${b} көк шар бар. Қызыл шар түсу ықтималдығы:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `Барлығы ${r + b}, қызыл ${r} → P = ${r}/${r + b}.`,
        };
      }
      res.push({
        id: `mgram-g-${String(i + 1).padStart(3, '0')}`,
        subject: 'mgram',
        difficulty: diff,
        ...q,
      });
    }
    return res;
  }

  function genMath(count, seedBase) {
    const res = [];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 17;
      const t = i % 6;
      let q;
      if (t === 0) {
        const a = 2 + (seed % 8);
        const b = 3 + (seed % 6);
        const ans = a * b;
        const choices = makeNumericChoices(ans, seed + 1, 2 + diff * 3);
        q = {
          topic: 'Алгебра',
          text: `${a}·${b} көбейтіндісін табыңыз.`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `${a}×${b} = ${ans}.`,
        };
      } else if (t === 1) {
        const b = 2 + (seed % 9);
        const ans = b * b;
        const choices = makeNumericChoices(ans, seed + 2, 5 + diff * 4);
        q = {
          topic: 'Дәрежелер',
          text: `${b}² мәні:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `${b}² = ${ans}.`,
        };
      } else if (t === 2) {
        const a = 3 + (seed % 10);
        const b = 5 + (seed % 8);
        const choices = makeNumericChoices(b, seed + 3, 3 + diff * 3);
        q = {
          topic: 'Теңдеулер',
          text: `x + ${a} = ${a + b} болса, x мәні:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `x = ${a + b} − ${a} = ${b}.`,
        };
      } else if (t === 3) {
        const a = 4 + (seed % 8);
        const b = 5 + (seed % 7);
        const ans = a * b;
        const choices = makeNumericChoices(ans, seed + 5, 6 + diff * 4);
        q = {
          topic: 'Геометрия',
          text: `Қабырғалары ${a} және ${b} болатын тік төртбұрыштың ауданы:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `S = ${a}×${b} = ${ans}.`,
        };
      } else if (t === 4) {
        const a = 2 + (seed % 6);
        const c = 3 + (seed % 5);
        const ans = a * c;
        const choices = makeNumericChoices(ans, seed + 6, 5 + diff * 4);
        q = {
          topic: 'Функциялар',
          text: `f(x)=${a}x болса, f(${c}) = ?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `f(${c}) = ${a}·${c} = ${ans}.`,
        };
      } else {
        const a = 5 + (seed % 6);
        const b = 12 + (seed % 10);
        const ans = Math.round((b / a) * 10) / 10;
        const choices = makeNumericChoices(ans, seed + 7, 2 + diff * 3);
        q = {
          topic: 'Бөлшектер',
          text: `${b}/${a} бөліндісін табыңыз.`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `${b} ÷ ${a} = ${ans}.`,
        };
      }
      res.push({
        id: `math-g-${String(i + 1).padStart(3, '0')}`,
        subject: 'math',
        difficulty: diff,
        ...q,
      });
    }
    return res;
  }

  function genPhys(count, seedBase) {
    const res = [];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 19;
      const t = i % 6;
      let q;
      if (t === 0) {
        const m = 2 + (seed % 8);
        const a = 3 + (seed % 6);
        const ans = m * a;
        const choices = makeNumericChoices(ans, seed + 1, 3 + diff * 4);
        q = {
          topic: 'Механика',
          text: `m=${m} кг, a=${a} м/с². Күш F = ?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `F = ma = ${m}×${a} = ${ans} Н.`,
        };
      } else if (t === 1) {
        const s = 60 + (seed % 10) * 10;
        const tsec = 3 + (seed % 4);
        const ans = Math.round(s / tsec);
        const choices = makeNumericChoices(ans, seed + 2, 4 + diff * 2);
        q = {
          topic: 'Кинематика',
          text: `Дене ${s} м жолды ${tsec} с-та өтті. v = ?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `v = s/t = ${s}/${tsec} = ${ans} м/с.`,
        };
      } else if (t === 2) {
        const u = 6 + (seed % 7) * 2;
        const r = 2 + (seed % 4);
        const ans = Math.round(u / r);
        const choices = makeNumericChoices(ans, seed + 3, 2 + diff * 2);
        q = {
          topic: 'Электр',
          text: `U=${u} В, R=${r} Ом. I = ?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `I = U/R = ${u}/${r} = ${ans} А.`,
        };
      } else if (t === 3) {
        const f = 20 + (seed % 10) * 5;
        const s = 2 + (seed % 6);
        const ans = Math.round(f / s);
        const choices = makeNumericChoices(ans, seed + 4, 3 + diff * 3);
        q = {
          topic: 'Қысым',
          text: `F=${f} Н, S=${s} м². Қысым p = ?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `p = F/S = ${f}/${s} = ${ans} Па.`,
        };
      } else if (t === 4) {
        const c = 420 + (seed % 4) * 50;
        const m = 1 + (seed % 5);
        const dt = 5 + (seed % 6);
        const ans = c * m * dt;
        const choices = makeNumericChoices(ans, seed + 5, 100 + diff * 60);
        q = {
          topic: 'Жылу',
          text: `c=${c} Дж/(кг·°C), m=${m} кг, Δt=${dt}°C. Q = ?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `Q = c·m·Δt = ${c}×${m}×${dt} = ${ans} Дж.`,
        };
      } else {
        const v = 2 + (seed % 6);
        const tsec = 4 + (seed % 5);
        const ans = v * tsec;
        const choices = makeNumericChoices(ans, seed + 6, 4 + diff * 3);
        q = {
          topic: 'Кинематика',
          text: `v=${v} м/с жылдамдықпен ${tsec} с жүрсе, жол:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `s = v·t = ${v}×${tsec} = ${ans} м.`,
        };
      }
      res.push({
        id: `phys-g-${String(i + 1).padStart(3, '0')}`,
        subject: 'phys',
        difficulty: diff,
        ...q,
      });
    }
    return res;
  }

  function genChem(count, seedBase) {
    const res = [];
    const molar = {
      H: 1,
      C: 12,
      O: 16,
      N: 14,
      Na: 23,
      Cl: 35.5,
      S: 32,
      Ca: 40,
    };
    const formulas = [
      { f: 'H2O', m: 2 * molar.H + molar.O },
      { f: 'CO2', m: molar.C + 2 * molar.O },
      { f: 'NaCl', m: molar.Na + molar.Cl },
      { f: 'NH3', m: molar.N + 3 * molar.H },
      { f: 'H2SO4', m: 2 * molar.H + molar.S + 4 * molar.O },
      { f: 'CaCO3', m: molar.Ca + molar.C + 3 * molar.O },
    ];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 23;
      const t = i % 5;
      let q;
      if (t === 0) {
        const item = formulas[seed % formulas.length];
        const ans = Math.round(item.m);
        const choices = makeNumericChoices(ans, seed + 1, 4 + diff * 4);
        q = {
          topic: 'Стехиометрия',
          text: `${item.f} заттың молярлық массасы (г/моль):`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `Атомдық массаларды қосамыз → ${ans} г/моль.`,
        };
      } else if (t === 1) {
        const total = 100 + (seed % 10) * 10;
        const percent = 5 + (seed % 6) * 5;
        const ans = Math.round((total * percent) / 100);
        const choices = makeNumericChoices(ans, seed + 2, 5 + diff * 4);
        q = {
          topic: 'Ерітінділер',
          text: `${total} г ${percent}% ерітіндіде еріген зат массасы:`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `${percent}% · ${total} = ${ans} г.`,
        };
      } else if (t === 2) {
        const ans = diff === 1 ? '<7' : diff === 2 ? '=7' : '>7';
        const choices = makeChoiceSet(ans, ['<7', '=7', '>7'], seed + 3);
        q = {
          topic: 'Қышқылдар-негіздер',
          text: diff === 1 ? 'Қышқыл ерітіндінің pH мәні:' : diff === 2 ? 'Бейтарап ерітіндінің pH мәні:' : 'Сілтілі ерітіндінің pH мәні:',
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: diff === 1 ? 'Қышқыл ортада pH < 7.' : diff === 2 ? 'Бейтарапта pH = 7.' : 'Сілтілі ортада pH > 7.',
        };
      } else if (t === 3) {
        const a = 2 + (seed % 5);
        const b = 1 + (seed % 4);
        const ans = a * b;
        const choices = makeNumericChoices(ans, seed + 4, 2 + diff * 3);
        q = {
          topic: 'Зат мөлшері',
          text: `n=${a} моль, M=${b * 10} г/моль. m = ?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `m = n·M = ${a}×${b * 10} = ${ans * 10} г.`,
        };
        q.options = makeNumericChoices(ans * 10, seed + 5, 5 + diff * 5).options;
        q.correctIndex = q.options.indexOf(String(ans * 10));
      } else {
        const ans = diff === 1 ? 'Иондық' : diff === 2 ? 'Ковалентті полярлы' : 'Ковалентті полярсыз';
        const choices = makeChoiceSet(ans, ['Иондық', 'Ковалентті полярлы', 'Ковалентті полярсыз', 'Металдық'], seed + 6);
        q = {
          topic: 'Химиялық байланыс',
          text: diff === 1 ? 'NaCl қосылысындағы байланыс түрі:' : diff === 2 ? 'HCl молекуласындағы байланыс түрі:' : 'Cl₂ молекуласындағы байланыс түрі:',
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: diff === 1 ? 'NaCl — иондық.' : diff === 2 ? 'HCl — ковалентті полярлы.' : 'Cl₂ — ковалентті полярсыз.',
        };
      }
      res.push({
        id: `chem-g-${String(i + 1).padStart(3, '0')}`,
        subject: 'chem',
        difficulty: diff,
        ...q,
      });
    }
    return res;
  }

  function genPairs(subject, pairs, count, seedBase, topic) {
    const res = [];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 29;
      const pair = pairs[i % pairs.length];
      const useDef = i % 2 === 0;
      if (useDef) {
        const wrongs = pickDistinct(pairs.filter((p) => p.term !== pair.term).map((p) => p.def), 3, seed);
        const choices = makeChoiceSet(pair.def, wrongs, seed + 1);
        res.push({
          id: `${subject}-g-${String(i + 1).padStart(3, '0')}`,
          subject,
          topic,
          difficulty: diff,
          text: `${pair.term} дегеніміз не?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: pair.expl || pair.def,
        });
      } else {
        const wrongs = pickDistinct(pairs.filter((p) => p.term !== pair.term).map((p) => p.term), 3, seed + 2);
        const choices = makeChoiceSet(pair.term, wrongs, seed + 3);
        res.push({
          id: `${subject}-g-${String(i + 1).padStart(3, '0')}`,
          subject,
          topic,
          difficulty: diff,
          text: `Берілген анықтамаға сәйкес терминді таңдаңыз: ${pair.def}`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: pair.expl || pair.def,
        });
      }
    }
    return res;
  }

  function genEng(count, seedBase) {
    const res = [];
    const verbs = ['go', 'play', 'study', 'watch', 'read', 'write', 'make', 'take', 'work', 'live', 'like', 'help', 'visit'];
    const irregular = [
      { base: 'go', past: 'went' },
      { base: 'see', past: 'saw' },
      { base: 'take', past: 'took' },
      { base: 'come', past: 'came' },
      { base: 'make', past: 'made' },
    ];
    const preps = [
      { phrase: 'interested ___ science', correct: 'in', options: ['in', 'on', 'at', 'to'] },
      { phrase: 'good ___ math', correct: 'at', options: ['in', 'on', 'at', 'to'] },
      { phrase: 'afraid ___ dogs', correct: 'of', options: ['of', 'to', 'at', 'on'] },
      { phrase: 'listen ___ music', correct: 'to', options: ['in', 'to', 'on', 'at'] },
    ];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 31;
      const t = i % 3;
      let q;
      if (t === 0) {
        const v = verbs[seed % verbs.length];
        const correct = v.endsWith('y') ? `${v.slice(0, -1)}ies` : `${v}s`;
        const options = shuffleWithSeed([v, correct, `${v}ing`, `${v}ed`], seed + 1);
        q = {
          topic: 'Grammar',
          text: `Дұрыс нұсқаны таңдаңыз: She ___ ${v === 'go' ? 'to school' : 'every day'}.`,
          options,
          correctIndex: options.indexOf(correct),
          explanation: 'Present Simple (she/he/it) → етістікке -s жалғанады.',
        };
      } else if (t === 1) {
        const v = irregular[seed % irregular.length];
        const options = shuffleWithSeed([v.past, v.base, `${v.base}ed`, `${v.base}ing`], seed + 2);
        q = {
          topic: 'Tenses',
          text: `Кеше: I ___ home.`,
          options,
          correctIndex: options.indexOf(v.past),
          explanation: 'Yesterday → Past Simple (irregular verb).',
        };
      } else {
        const item = preps[seed % preps.length];
        const options = shuffleWithSeed(item.options, seed + 3);
        q = {
          topic: 'Prepositions',
          text: `Тиісті шылауды таңдаңыз: ${item.phrase}.`,
          options,
          correctIndex: options.indexOf(item.correct),
          explanation: `Дұрыс тіркес: ${item.correct}.`,
        };
      }
      res.push({
        id: `eng-g-${String(i + 1).padStart(3, '0')}`,
        subject: 'eng',
        difficulty: diff,
        ...q,
      });
    }
    return res;
  }

  function genReading(count, seedBase) {
    const res = [];
    const topics = [
      { s: 'спорт', idea: 'тәртіп пен денсаулықты нығайтады', title: 'Спорттың пайдасы', purpose: 'Ақпараттандыру' },
      { s: 'кітап оқу', idea: 'сөздік қорды байытады', title: 'Оқу мәдениеті', purpose: 'Кеңес беру' },
      { s: 'еріктілік', idea: 'қоғамдық жауапкершілікті арттырады', title: 'Еріктілік құндылығы', purpose: 'Үндеу' },
      { s: 'уақытты жоспарлау', idea: 'мақсатқа жетуді жеңілдетеді', title: 'Уақыт менеджменті', purpose: 'Ақпараттандыру' },
      { s: 'экология', idea: 'табиғатты қорғау — бәріміздің міндетіміз', title: 'Табиғатты сақтау', purpose: 'Үндеу' },
      { s: 'дұрыс тамақтану', idea: 'денсаулықты сақтауға көмектеседі', title: 'Салауатты ас', purpose: 'Кеңес беру' },
      { s: 'ұйқы', idea: 'есте сақтауды жақсартады', title: 'Ұйқының маңызы', purpose: 'Ақпараттандыру' },
      { s: 'командалық жұмыс', idea: 'ортақ нәтижеге жеткізеді', title: 'Команда күші', purpose: 'Ақпараттандыру' },
      { s: 'шығармашылық', idea: 'жаңа идеяларды тудырады', title: 'Идеялар әлемі', purpose: 'Ақпараттандыру' },
      { s: 'төзімділік', idea: 'қиындықты жеңуге үйретеді', title: 'Төзімді бол', purpose: 'Үндеу' },
    ];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 37;
      const item = topics[i % topics.length];
      const text = `Мәтін: «${item.s} адамды дамытады. ${item.idea}.»`;
      const t = i % 3;
      if (t === 0) {
        const options = shuffleWithSeed(
          [
            `${item.s} адамды дамытуға әсер етеді`,
            'Бұл тақырып маңызды емес',
            'Мәтінде нақты ой жоқ',
            'Тек кәсіби мамандарға керек',
          ],
          seed + 1,
        );
        res.push({
          id: `rgram-g-${String(i + 1).padStart(3, '0')}`,
          subject: 'rgram',
          topic: 'Мәтіннің негізгі ойы',
          difficulty: diff,
          text: `${text}\n\nНегізгі ой қандай?`,
          options,
          correctIndex: options.indexOf(`${item.s} адамды дамытуға әсер етеді`),
          explanation: 'Негізгі ой — мәтіндегі басты тұжырым.',
        });
      } else if (t === 1) {
        const options = shuffleWithSeed(
          [item.title, 'Кездейсоқ деректер', 'Ежелгі тарих', 'Ауа райы болжамы'],
          seed + 2,
        );
        res.push({
          id: `rgram-g-${String(i + 1).padStart(3, '0')}`,
          subject: 'rgram',
          topic: 'Тақырып қою',
          difficulty: diff,
          text: `${text}\n\nЕң сәйкес тақырып:`,
          options,
          correctIndex: options.indexOf(item.title),
          explanation: 'Тақырып мәтіннің идеясын көрсетуі керек.',
        });
      } else {
        const options = shuffleWithSeed(
          [item.purpose, 'Ертегі айту', 'Қорқыту', 'Фактілерді жасыру'],
          seed + 3,
        );
        res.push({
          id: `rgram-g-${String(i + 1).padStart(3, '0')}`,
          subject: 'rgram',
          topic: 'Автор мақсаты',
          difficulty: diff,
          text: `${text}\n\nАвтордың мақсаты:`,
          options,
          correctIndex: options.indexOf(item.purpose),
          explanation: 'Мәтіннің мақсаты оның стилі мен мазмұнынан көрінеді.',
        });
      }
    }
    return res;
  }

  function genHistory(subject, count, seedBase, events, persons) {
    const res = [];
    for (let i = 0; i < count; i += 1) {
      const diff = (i % 3) + 1;
      const seed = seedBase + i * 41;
      const t = i % 3;
      if (t === 0) {
        const ev = events[i % events.length];
        const ans = String(ev.year);
        const wrongs = [ev.year - 10, ev.year + 10, ev.year + 5].map(String);
        const choices = makeChoiceSet(ans, wrongs, seed + 1);
        res.push({
          id: `${subject}-g-${String(i + 1).padStart(3, '0')}`,
          subject,
          topic: 'Тарихи оқиғалар',
          difficulty: diff,
          text: `${ev.title} қай жылы болды?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `Дұрыс жауап: ${ev.year}.`,
        });
      } else if (t === 1) {
        const ev = events[i % events.length];
        const century = Math.ceil(ev.year / 100);
        const ans = `${century} ғасыр`;
        const wrongs = [`${century - 1} ғасыр`, `${century + 1} ғасыр`, `${century + 2} ғасыр`];
        const choices = makeChoiceSet(ans, wrongs, seed + 2);
        res.push({
          id: `${subject}-g-${String(i + 1).padStart(3, '0')}`,
          subject,
          topic: 'Ғасыр анықтау',
          difficulty: diff,
          text: `${ev.year} жыл қай ғасырға жатады?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `${ev.year} → ${century} ғасыр.`,
        });
      } else {
        const p = persons[i % persons.length];
        const wrongs = pickDistinct(persons.filter((x) => x.person !== p.person).map((x) => x.person), 3, seed + 3);
        const choices = makeChoiceSet(p.person, wrongs, seed + 4);
        res.push({
          id: `${subject}-g-${String(i + 1).padStart(3, '0')}`,
          subject,
          topic: 'Тұлғалар',
          difficulty: diff,
          text: `Тарихи тұлға: ${p.hint}. Бұл кім?`,
          options: choices.options,
          correctIndex: choices.correctIndex,
          explanation: `Дұрыс жауап: ${p.person}.`,
        });
      }
    }
    return res;
  }

  const BIO_PAIRS = [
    { term: 'Жасуша', def: 'Тірі ағзаның негізгі құрылымдық бірлігі' },
    { term: 'ДНҚ', def: 'Тұқым қуалайтын ақпарат сақтайтын молекула' },
    { term: 'Митохондрия', def: 'Жасушалық тыныс алу жүретін органоид' },
    { term: 'Хлоропласт', def: 'Фотосинтез жүретін органоид' },
    { term: 'Эритроцит', def: 'Оттегін тасымалдайтын қан жасушасы' },
    { term: 'Лейкоцит', def: 'Иммундық қорғаныс жасушасы' },
    { term: 'Нейрон', def: 'Жүйке импульстерін өткізетін жасуша' },
    { term: 'Сүйек тіні', def: 'Дәнекер тіннің қатты түрі' },
    { term: 'Гомеостаз', def: 'Ішкі ортаның тұрақтылығы' },
    { term: 'Ген', def: 'Белгінің тұқым қуалау бірлігі' },
    { term: 'Фотосинтез', def: 'Жарық энергиясымен органикалық зат түзілуі' },
    { term: 'Тыныс алу', def: 'АТФ түзу үшін энергия алу процесі' },
  ];

  const GEO_PAIRS = [
    { term: 'Тропосфера', def: 'Ауа райы құбылыстары жүретін қабат' },
    { term: 'Масштаб', def: 'Картадағы қашықтықтың нақтыға қатынасы' },
    { term: 'Урбанизация', def: 'Қала халқы үлесінің артуы' },
    { term: 'Эрозия', def: 'Жел/су әсерінен жер бедерінің бұзылуы' },
    { term: 'Климат', def: 'Ұзақ уақыттағы ауа райы режимі' },
    { term: 'Материк', def: 'Үлкен құрлық массасы' },
    { term: 'Экосистема', def: 'Тірі ағзалар мен орта байланысқан жүйе' },
    { term: 'Гидросфера', def: 'Жердің су қабығы' },
    { term: 'Биосфера', def: 'Тіршілік таралған қабық' },
    { term: 'Ландшафт', def: 'Табиғи кешендердің жиынтығы' },
    { term: 'Изобара', def: 'Бірдей қысым нүктелерін қосатын сызық' },
    { term: 'Экватор', def: 'Жерді екі жарты шарға бөлетін шеңбер' },
  ];

  const INF_PAIRS = [
    { term: 'Алгоритм', def: 'Мәселені шешудің нақты қадамдар тізбегі' },
    { term: 'Бит', def: 'Ақпараттың ең кіші бірлігі' },
    { term: 'Байт', def: '8 биттен тұратын бірлік' },
    { term: 'ОЖ', def: 'Компьютер ресурстарын басқаратын жүйе' },
    { term: 'Браузер', def: 'Веб‑бет қарауға арналған бағдарлама' },
    { term: 'Файл', def: 'Деректерді сақтайтын атауы бар объект' },
    { term: 'Дерекқор', def: 'Құрылымдалған деректер жиыны' },
    { term: 'Компилятор', def: 'Кодты машина тіліне аударатын бағдарлама' },
    { term: 'Айнымалы', def: 'Мән сақталатын жад аймағы' },
    { term: 'Желі', def: 'Құрылғыларды біріктіретін байланыс' },
    { term: 'Киберқауіп', def: 'Ақпаратқа қауіп төндіретін әрекет' },
    { term: 'Кодтау', def: 'Ақпаратты белгілеу жүйесі' },
  ];

  const KAZ_PAIRS = [
    { term: 'Етістік', def: 'Қимыл-іс әрекетті білдіретін сөз табы' },
    { term: 'Зат есім', def: 'Заттың, құбылыстың атын білдіреді' },
    { term: 'Сын есім', def: 'Заттың белгісін білдіреді' },
    { term: 'Үстеу', def: 'Қимылдың белгісін білдіреді' },
    { term: 'Көптік жалғау', def: 'Заттың көптігін білдіреді (-лар/-лер)' },
    { term: 'Барыс септік', def: 'Бағытты білдіреді (кімге? неге?)' },
    { term: 'Табыс септік', def: 'Тікелей объектіні білдіреді (кімді? нені?)' },
    { term: 'Тәуелдік жалғау', def: 'Иелік қатынасты білдіреді' },
    { term: 'Одағай', def: 'Көңіл-күйді білдіретін сөз' },
    { term: 'Шылау', def: 'Сөздерді байланыстыратын көмекші сөз' },
    { term: 'Қаратпа сөз', def: 'Кімге/неге бағытталған сөйлем бөлігі' },
    { term: 'Бірыңғай мүшелер', def: 'Сөйлемде бірдей қызмет атқаратын мүшелер' },
  ];

  const RUS_PAIRS = [
    { term: 'Существительное', def: 'Заттың атын білдіретін сөз табы' },
    { term: 'Глагол', def: 'Қимыл‑іс әрекетті білдіретін сөз табы' },
    { term: 'Прилагательное', def: 'Заттың белгісін білдіретін сөз табы' },
    { term: 'Наречие', def: 'Қимылдың белгісін білдіретін сөз табы' },
    { term: 'Причастие', def: 'Етістік пен сын есім белгілерін біріктіретін форма' },
    { term: 'Деепричастие', def: 'Қосымша қимылды білдіретін етістік формасы' },
    { term: 'Подлежащее', def: 'Бастауыш: сөйлемнің негізгі мүшесі' },
    { term: 'Сказуемое', def: 'Баяндауыш: қимылды/күйді білдіретін негізгі мүше' },
    { term: 'Однородные члены', def: 'Сөйлемде бірдей қызмет атқаратын мүшелер' },
    { term: 'Обращение', def: 'Сөйлемдегі қаратпа сөз' },
    { term: 'Запятая', def: 'Бөлу үшін қолданылатын тыныс белгісі' },
    { term: 'Точка', def: 'Хабарлы сөйлем соңындағы тыныс белгісі' },
  ];

  const KZ_EVENTS = [
    { title: 'Қазақ хандығының құрылуы', year: 1465 },
    { title: 'Қазақстан тәуелсіздігінің жариялануы', year: 1991 },
    { title: 'Ата заңның қабылдануы', year: 1995 },
    { title: 'Астанаға көшу', year: 1997 },
    { title: 'Аңырақай шайқасы', year: 1729 },
    { title: 'Орынбор астана болды', year: 1920 },
    { title: 'Ұлт‑азаттық көтеріліс', year: 1916 },
    { title: 'Алаш автономиясы жарияланды', year: 1917 },
    { title: 'Қазақ АКСР құрылды', year: 1920 },
    { title: 'Тың игеру басталды', year: 1954 },
  ];
  const KZ_PERSONS = [
    { person: 'Керей', hint: 'Қазақ хандығының негізін қалаушылардың бірі' },
    { person: 'Жәнібек', hint: 'Қазақ хандығының негізін қалаушылардың бірі' },
    { person: 'Абылай хан', hint: 'XVIII ғасырдағы қазақ ханы' },
    { person: 'Кенесары Қасымұлы', hint: '1837–1847 көтеріліс жетекшісі' },
    { person: 'Қаныш Сәтбаев', hint: 'Ғылым академиясының алғашқы президенті' },
    { person: 'Абай Құнанбайұлы', hint: '«Қара сөздер» авторы' },
    { person: 'Әл‑Фараби', hint: 'Ортағасырлық ғұлама' },
    { person: 'Тәуке хан', hint: '«Жеті жарғы» заңдар жинағымен байланысты' },
    { person: 'Амангелді Иманов', hint: '1916 көтеріліс жетекшілерінің бірі' },
    { person: 'Шоқан Уәлиханов', hint: 'Қазақ ғалымы, этнограф' },
  ];

  const W_EVENTS = [
    { title: 'Ұлы Француз революциясы', year: 1789 },
    { title: 'Екінші дүниежүзілік соғыс басталды', year: 1939 },
    { title: 'БҰҰ құрылды', year: 1945 },
    { title: 'Ренессанс басталды', year: 1400 },
    { title: 'Магна Картаға қол қойылды', year: 1215 },
    { title: 'Колумб Американы ашты', year: 1492 },
    { title: 'Салқын соғыс кезеңі басталды', year: 1947 },
    { title: 'Өнеркәсіптік революция басталды', year: 1760 },
    { title: 'Олимпиада ойындары басталды', year: 776 },
    { title: 'Бірінші дүниежүзілік соғыс', year: 1914 },
  ];
  const W_PERSONS = [
    { person: 'Мартин Лютер', hint: 'Реформация қозғалысының жетекшісі' },
    { person: 'Наполеон', hint: 'Францияның әскери-саяси қайраткері' },
    { person: 'Юлий Цезарь', hint: 'Ежелгі Рим қолбасшысы' },
    { person: 'Конфуций', hint: 'Ежелгі Қытай ойшылы' },
    { person: 'Аристотель', hint: 'Ежелгі Грекия философы' },
    { person: 'Ньютон', hint: 'Классикалық механика заңдары' },
    { person: 'Галилео Галилей', hint: 'Ғылыми революция өкілі' },
    { person: 'Шекспир', hint: 'Ағылшын драматургі' },
    { person: 'Кристофор Колумб', hint: 'Америкаға теңіз арқылы жеткен саяхатшы' },
    { person: 'Жорж Вашингтон', hint: 'АҚШ-тың тұңғыш президенті' },
  ];

  const EXTRA = [];
  EXTRA.push(...genMgram(90, 1000));
  EXTRA.push(...genReading(90, 2000));
  EXTRA.push(...genHistory('kzhist', 60, 3000, KZ_EVENTS, KZ_PERSONS));
  EXTRA.push(...genMath(90, 4000));
  EXTRA.push(...genPhys(90, 5000));
  EXTRA.push(...genChem(90, 6000));
  EXTRA.push(...genPairs('bio', BIO_PAIRS, 90, 7000, 'Биология негіздері'));
  EXTRA.push(...genPairs('geo', GEO_PAIRS, 90, 8000, 'География негіздері'));
  EXTRA.push(...genPairs('inf', INF_PAIRS, 90, 9000, 'Информатика негіздері'));
  EXTRA.push(...genEng(90, 10000));
  EXTRA.push(...genPairs('kaz', KAZ_PAIRS, 90, 11000, 'Қазақ тілі'));
  EXTRA.push(...genPairs('rus', RUS_PAIRS, 90, 12000, 'Орыс тілі'));
  EXTRA.push(...genHistory('whist', 60, 13000, W_EVENTS, W_PERSONS));

  QUESTIONS.push(...EXTRA);

  // Build quick index
  const byId = Object.create(null);
  for (const q of QUESTIONS) byId[q.id] = q;

  window.ENT_DATA = { SUBJECTS, QUESTIONS, QUESTIONS_BY_ID: byId };
})();

