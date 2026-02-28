/* global window */
(function () {
  'use strict';

  const MAJORS = [
    {
      code: 'it',
      name: 'IT и программирование',
      subjects: ['inf', 'math', 'phys'],
      why: 'Логика, алгоритмы, математика и практика — основа для разработчика, data‑аналитика, инженера.',
      careers: ['Software Engineer', 'Data Analyst', 'Cybersecurity', 'DevOps', 'ML Engineer'],
    },
    {
      code: 'eng',
      name: 'Инженерия и тех.науки',
      subjects: ['phys', 'math', 'chem'],
      why: 'Физика + математика → инженерное мышление, проектирование, тех.университеты.',
      careers: ['Mechanical Engineer', 'Civil Engineer', 'Energy Engineer', 'Robotics'],
    },
    {
      code: 'med',
      name: 'Медицина и бионауки',
      subjects: ['bio', 'chem'],
      why: 'Биология и химия — базовые профильные для медицины, фармацевтики, биотеха.',
      careers: ['Doctor', 'Pharmacist', 'Biotechnologist', 'Lab Specialist'],
    },
    {
      code: 'eco',
      name: 'Экономика и бизнес',
      subjects: ['mgram', 'rgram', 'eng'],
      why: 'Аналитика + чтение/коммуникация + английский дают сильную базу для экономики и менеджмента.',
      careers: ['Economist', 'Business Analyst', 'Marketing', 'Finance'],
    },
    {
      code: 'law',
      name: 'Право и госуправление',
      subjects: ['kzhist', 'rgram', 'rus', 'kaz'],
      why: 'История, язык и умение читать/аргументировать — ключ к праву и госслужбе.',
      careers: ['Lawyer', 'Public Administration', 'Policy Specialist'],
    },
    {
      code: 'edu',
      name: 'Педагогика',
      subjects: ['rgram', 'kaz', 'rus', 'eng'],
      why: 'Языки + коммуникация + структура объяснения — база для преподавателя и тьютора.',
      careers: ['Teacher', 'Tutor', 'Methodologist'],
    },
    {
      code: 'geo',
      name: 'География/экология/урбанистика',
      subjects: ['geo', 'bio', 'chem'],
      why: 'Экология, ресурсы, городская среда и устойчивое развитие — перспективные направления.',
      careers: ['Ecologist', 'Urban Planner', 'GIS Specialist'],
    },
  ];

  const UNIS = [
    {
      name: 'Astana IT University',
      city: 'Астана',
      fields: ['it'],
      minScore: 105,
      grantChance: 'Высокий',
      note: 'Фокус на разработке, data, кибербезопасности. Хорошо заходит связка инф+матем.',
    },
    {
      name: 'Назарбаев Университет (NU)',
      city: 'Астана',
      fields: ['it', 'eng', 'med', 'eco'],
      minScore: 125,
      grantChance: 'Средний',
      note: 'Высокая конкуренция. Нужны сильные профильные и английский.',
    },
    {
      name: 'КазНУ им. Аль‑Фараби',
      city: 'Алматы',
      fields: ['it', 'eco', 'law', 'edu', 'geo'],
      minScore: 120,
      grantChance: 'Средний',
      note: 'Большой выбор направлений. Хорошая база по гуманитарным и естественным.',
    },
    {
      name: 'Satbayev University',
      city: 'Алматы',
      fields: ['eng', 'it'],
      minScore: 95,
      grantChance: 'Высокий',
      note: 'Технический университет: инженерия, IT, энергетика.',
    },
    {
      name: 'ENU им. Л.Н. Гумилёва',
      city: 'Астана',
      fields: ['eco', 'law', 'edu', 'it'],
      minScore: 100,
      grantChance: 'Средний',
      note: 'Сильные программы по гуманитарным и соц.наукам, есть IT‑направления.',
    },
    {
      name: 'КазНТУ / Технические направления (региональные)',
      city: 'Караганда',
      fields: ['eng', 'it'],
      minScore: 85,
      grantChance: 'Высокий',
      note: 'Хороший вариант при уверенной физике/математике.',
    },
    {
      name: 'Медицинский университет (обобщённо)',
      city: 'Алматы',
      fields: ['med'],
      minScore: 115,
      grantChance: 'Средний',
      note: 'Профильные: биология + химия. Рекомендуется практика “ошибки” и “слабые темы”.',
    },
    {
      name: 'KIMEP (частный)',
      city: 'Алматы',
      fields: ['eco', 'law'],
      minScore: 110,
      grantChance: 'Низкий (частный)',
      note: 'Частный вуз, упор на бизнес/право, может требовать сильный английский.',
    },
    {
      name: 'SDU University',
      city: 'Алматы',
      fields: ['it', 'eco'],
      minScore: 105,
      grantChance: 'Средний',
      note: 'Сильные IT‑программы, также бизнес‑направления.',
    },
    {
      name: 'AITU филиалы/колледжи (обобщённо)',
      city: 'Шымкент',
      fields: ['it'],
      minScore: 90,
      grantChance: 'Высокий',
      note: 'Для старта в IT и перехода на бакалавриат.',
    },
  ];

  const cities = Array.from(new Set(UNIS.map((u) => u.city))).sort((a, b) => a.localeCompare(b, 'ru'));

  window.ENT_CAREER_DATA = { MAJORS, UNIS, CITIES: cities };
})();

