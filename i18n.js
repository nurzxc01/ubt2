/* global window, document */
(function () {
  'use strict';

  const UI = window.ENT_UI;

  const STRINGS = {
    ru: {
      // nav / top
      'nav.dashboard': 'Личный кабинет',
      'nav.trainer': 'Тренажёр',
      'nav.ai': 'ИИ и ошибки',
      'nav.career': 'Профориентация',
      'btn.profile': 'Профиль',
      'top.switchLang': 'Переключить язык',

      // view subtitles
      'subtitle.dashboard': 'Сводка • Прогресс • Рекомендации',
      'subtitle.trainer': 'Предметы • Режимы • Экзамен • Ошибки',
      'subtitle.ai': 'Разбор • План • Локальный чат',
      'subtitle.career': 'Направления • Профессии • ВУЗы',

      // dashboard
      'dash.aiRefresh': 'Обновить анализ',
      'dash.toTrainer': 'Перейти в тренажёр',

      // trainer
      'trainer.title': '✍️ Тренажёр ЕНТ',
      'trainer.subtitle': 'Выбери предмет и режим: практика, экзамен, ошибки, слабые темы',
      'trainer.myMistakes': 'Мои ошибки',
      'trainer.dailyPlan': 'Дневной план',
      'trainer.subject': 'Предмет',
      'trainer.mode': 'Режим',
      'trainer.mode.practice': 'Практика',
      'trainer.mode.practice.sub': '10–25 вопросов, случайно',
      'trainer.mode.exam': 'Экзамен',
      'trainer.mode.exam.sub': '50 вопросов, таймер',
      'trainer.mode.mistakes': 'Работа над ошибками',
      'trainer.mode.mistakes.sub': 'Только неправильные',
      'trainer.mode.weak': 'Слабые темы',
      'trainer.mode.weak.sub': 'Где точность ниже',
      'trainer.count': 'Количество вопросов',
      'trainer.diff': 'Сложность',
      'trainer.diff.any': 'Любая',
      'trainer.diff.easy': 'Лёгкая',
      'trainer.diff.mid': 'Средняя',
      'trainer.diff.hard': 'Сложная',
      'trainer.explain': 'Показывать объяснение',
      'trainer.explain.on': 'Да',
      'trainer.explain.off': 'Нет',
      'trainer.start': 'Начать',

      // ai
      'ai.title': '🧠 ИИ‑разбор ошибок',
      'ai.subtitle': 'Список слабых вопросов + персональный план',
      'ai.openMistakes': 'Открыть ошибки',
      'ai.chatTitle': '💬 ИИ‑чат (демо)',
      'ai.chatSubtitle': 'Объясняет темы и подсказывает, что повторить',
      'ai.clear': 'Очистить',
      'ai.send': 'Отправить',
      'ai.placeholder': 'Например: Объясни дискриминант или 1465 год...',

      // career
      'career.title': '🚀 Профориентация',
      'career.subtitle': 'Интересы + сильные предметы → направления, профессии, ВУЗы',
      'career.miniTest': 'Мини‑опрос',
      'career.recommend': 'Рекомендации',

      // modal setup
      'setup.title': 'Быстрая настройка',
      'setup.desc': 'Это локальная демо‑версия: прогресс сохраняется на этом устройстве (в браузере).',
      'setup.name': 'Имя',
      'setup.namePH': 'Например: Адлет',
      'setup.grade': 'Класс',
      'setup.city': 'Город (необязательно)',
      'setup.cityPH': 'Например: Алматы',
      'setup.plan': 'Дневной план',
      'setup.reset': 'Сбросить данные',
      'setup.save': 'Начать подготовку',
      'setup.plan.20': 'Лайт — 20 вопросов',
      'setup.plan.50': 'Норма — 50 вопросов',
      'setup.plan.100': 'Hardcore — 100 вопросов',
    },
    kk: {
      // nav / top
      'nav.dashboard': 'Жеке кабинет',
      'nav.trainer': 'Тренажёр',
      'nav.ai': 'AI және қателер',
      'nav.career': 'Кәсіп таңдауы',
      'btn.profile': 'Профиль',
      'top.switchLang': 'Тілді ауыстыру',

      // view subtitles
      'subtitle.dashboard': 'Шолу • Прогресс • Ұсыныстар',
      'subtitle.trainer': 'Пәндер • Режимдер • Емтихан • Қателер',
      'subtitle.ai': 'Талдау • Жоспар • Чат (демо)',
      'subtitle.career': 'Бағыттар • Мамандықтар • ЖОО',

      // dashboard
      'dash.aiRefresh': 'Талдауды жаңарту',
      'dash.toTrainer': 'Тренажёрға өту',

      // trainer
      'trainer.title': '✍️ ҰБТ тренажёры',
      'trainer.subtitle': 'Пән мен режимді таңда: практика, емтихан, қателер, әлсіз тақырыптар',
      'trainer.myMistakes': 'Менің қателерім',
      'trainer.dailyPlan': 'Күндік жоспар',
      'trainer.subject': 'Пән',
      'trainer.mode': 'Режим',
      'trainer.mode.practice': 'Практика',
      'trainer.mode.practice.sub': '10–25 сұрақ, кездейсоқ',
      'trainer.mode.exam': 'Емтихан',
      'trainer.mode.exam.sub': '50 сұрақ, таймер',
      'trainer.mode.mistakes': 'Қателермен жұмыс',
      'trainer.mode.mistakes.sub': 'Тек қате жауаптар',
      'trainer.mode.weak': 'Әлсіз тақырыптар',
      'trainer.mode.weak.sub': 'Дәлдік төмен жерлер',
      'trainer.count': 'Сұрақ саны',
      'trainer.diff': 'Қиындық',
      'trainer.diff.any': 'Кез келген',
      'trainer.diff.easy': 'Оңай',
      'trainer.diff.mid': 'Орташа',
      'trainer.diff.hard': 'Қиын',
      'trainer.explain': 'Түсіндірме көрсету',
      'trainer.explain.on': 'Иә',
      'trainer.explain.off': 'Жоқ',
      'trainer.start': 'Бастау',

      // ai
      'ai.title': '🧠 AI қателер талдауы',
      'ai.subtitle': 'Әлсіз сұрақтар тізімі + жеке жоспар',
      'ai.openMistakes': 'Қателерді ашу',
      'ai.chatTitle': '💬 AI чат (демо)',
      'ai.chatSubtitle': 'Тақырыпты түсіндіреді және нені қайталау керегін айтады',
      'ai.clear': 'Тазарту',
      'ai.send': 'Жіберу',
      'ai.placeholder': 'Мысалы: Дискриминантты түсіндір немесе 1465 жыл...',

      // career
      'career.title': '🚀 Кәсіп таңдауы',
      'career.subtitle': 'Қызығушылық + күшті пәндер → бағыт, мамандық, ЖОО',
      'career.miniTest': 'Мини‑сауалнама',
      'career.recommend': 'Ұсыныстар',

      // modal setup
      'setup.title': 'Жылдам баптау',
      'setup.desc': 'Бұл демо-нұсқа: прогресс осы құрылғыда (браузерде) сақталады.',
      'setup.name': 'Аты',
      'setup.namePH': 'Мысалы: Адлет',
      'setup.grade': 'Сынып',
      'setup.city': 'Қала (міндетті емес)',
      'setup.cityPH': 'Мысалы: Алматы',
      'setup.plan': 'Күндік жоспар',
      'setup.reset': 'Деректерді өшіру',
      'setup.save': 'Дайындықты бастау',
      'setup.plan.20': 'Light — 20 сұрақ',
      'setup.plan.50': 'Норма — 50 сұрақ',
      'setup.plan.100': 'Hardcore — 100 сұрақ',
    },
  };

  function getLang(state) {
    const l = state?.profile?.lang || state?.ui?.lang;
    return l === 'kk' ? 'kk' : 'ru';
  }

  function setLang(state, lang) {
    state.profile ||= {};
    state.profile.lang = lang === 'kk' ? 'kk' : 'ru';
    state.ui ||= {};
    state.ui.lang = state.profile.lang;
    document.documentElement.setAttribute('lang', state.profile.lang === 'kk' ? 'kk' : 'ru');
  }

  function t(state, key) {
    const lang = typeof state === 'string' ? state : getLang(state);
    return STRINGS[lang]?.[key] || STRINGS.ru[key] || key;
  }

  function apply(state) {
    const lang = getLang(state);
    document.documentElement.setAttribute('lang', lang);

    // Language toggle label
    const toggle = UI.$('#lang-toggle');
    if (toggle) {
      toggle.textContent = lang === 'kk' ? 'ҚАЗ' : 'RU';
      toggle.title = t(lang, 'top.switchLang');
    }

    // Sidebar profile button
    const prof = UI.$('#open-setup');
    if (prof) prof.textContent = t(lang, 'btn.profile');

    // Nav labels (second span in each button)
    const setNav = (view, key) => {
      const b = UI.$(`#nav .nav-link[data-view="${view}"]`);
      const spans = b ? b.querySelectorAll('span') : null;
      if (spans && spans[1]) spans[1].textContent = t(lang, key);
    };
    setNav('dashboard', 'nav.dashboard');
    setNav('trainer', 'nav.trainer');
    setNav('ai', 'nav.ai');
    setNav('career', 'nav.career');

    // Modal setup text only when not in interest mode
    const modalMode = state?.ui?.modalMode || 'setup';
    if (modalMode !== 'interest') {
      const mt = UI.$('#modal-title');
      if (mt) mt.textContent = t(lang, 'setup.title');
      const desc = UI.$('#modal-overlay .modal-body .muted');
      if (desc) desc.textContent = t(lang, 'setup.desc');

      const lbls = UI.$$('#modal-overlay .modal-body .label');
      if (lbls[0]) lbls[0].textContent = t(lang, 'setup.name');
      if (lbls[1]) lbls[1].textContent = t(lang, 'setup.grade');
      if (lbls[2]) lbls[2].textContent = t(lang, 'setup.city');
      if (lbls[3]) lbls[3].textContent = t(lang, 'setup.plan');

      const nameInp = UI.$('#setup-name');
      if (nameInp) nameInp.placeholder = t(lang, 'setup.namePH');
      const cityInp = UI.$('#setup-city');
      if (cityInp) cityInp.placeholder = t(lang, 'setup.cityPH');

      const planSel = UI.$('#setup-plan');
      if (planSel && planSel.options?.length >= 3) {
        planSel.options[0].textContent = t(lang, 'setup.plan.20');
        planSel.options[1].textContent = t(lang, 'setup.plan.50');
        planSel.options[2].textContent = t(lang, 'setup.plan.100');
      }

      const reset = UI.$('#setup-reset');
      if (reset) reset.textContent = t(lang, 'setup.reset');
      const save = UI.$('#setup-save');
      if (save) save.textContent = t(lang, 'setup.save');

      // Pills (keep brand words but translate common ones)
      const pills = UI.$$('.pill-row .pill');
      if (pills[0]) pills[0].textContent = lang === 'kk' ? 'Light' : 'Лайт';
      if (pills[1]) pills[1].textContent = lang === 'kk' ? 'Норма' : 'Норма';
      if (pills[2]) pills[2].textContent = 'Hardcore';
    }

    // Trainer section labels (by selectors)
    const trainerTitle = UI.$('#view-trainer .card-title');
    if (trainerTitle) trainerTitle.textContent = t(lang, 'trainer.title');
    const trainerSub = UI.$('#view-trainer .card-head .muted.xs');
    if (trainerSub) trainerSub.textContent = t(lang, 'trainer.subtitle');
    const myMist = UI.$('#trainer-open-mistakes');
    if (myMist) myMist.textContent = t(lang, 'trainer.myMistakes');
    const daily = UI.$('#trainer-start-daily');
    if (daily) daily.textContent = t(lang, 'trainer.dailyPlan');
    const trainerLabels = UI.$$('#view-trainer .trainer-grid .muted.xs');
    if (trainerLabels[0]) trainerLabels[0].textContent = t(lang, 'trainer.subject');
    if (trainerLabels[1]) trainerLabels[1].textContent = t(lang, 'trainer.mode');

    const modes = UI.$$('#mode-grid .mode');
    if (modes[0]) {
      modes[0].querySelector('.mode-title').textContent = t(lang, 'trainer.mode.practice');
      modes[0].querySelector('.muted.xs').textContent = t(lang, 'trainer.mode.practice.sub');
    }
    if (modes[1]) {
      modes[1].querySelector('.mode-title').textContent = t(lang, 'trainer.mode.exam');
      modes[1].querySelector('.muted.xs').textContent = t(lang, 'trainer.mode.exam.sub');
    }
    if (modes[2]) {
      modes[2].querySelector('.mode-title').textContent = t(lang, 'trainer.mode.mistakes');
      modes[2].querySelector('.muted.xs').textContent = t(lang, 'trainer.mode.mistakes.sub');
    }
    if (modes[3]) {
      modes[3].querySelector('.mode-title').textContent = t(lang, 'trainer.mode.weak');
      modes[3].querySelector('.muted.xs').textContent = t(lang, 'trainer.mode.weak.sub');
    }

    const setFieldLabel = (index, key) => {
      const f = UI.$$('#view-trainer .trainer-settings .label')[index];
      if (f) f.textContent = t(lang, key);
    };
    setFieldLabel(0, 'trainer.count');
    setFieldLabel(1, 'trainer.diff');
    setFieldLabel(2, 'trainer.explain');

    const diffSel = UI.$('#trainer-difficulty');
    if (diffSel && diffSel.options?.length >= 4) {
      diffSel.options[0].textContent = t(lang, 'trainer.diff.any');
      diffSel.options[1].textContent = t(lang, 'trainer.diff.easy');
      diffSel.options[2].textContent = t(lang, 'trainer.diff.mid');
      diffSel.options[3].textContent = t(lang, 'trainer.diff.hard');
    }
    const expSel = UI.$('#trainer-explain');
    if (expSel && expSel.options?.length >= 2) {
      expSel.options[0].textContent = t(lang, 'trainer.explain.on');
      expSel.options[1].textContent = t(lang, 'trainer.explain.off');
    }
    const startBtn = UI.$('#trainer-start');
    if (startBtn) startBtn.textContent = t(lang, 'trainer.start');

    // AI view headings + buttons
    const aiTitle = UI.$('#view-ai .grid.two .card .card-title');
    // There are multiple .card-title in view-ai; set via more specific selectors:
    const aiTitle1 = UI.$('#view-ai .grid.two > .card:first-child .card-title');
    const aiSub1 = UI.$('#view-ai .grid.two > .card:first-child .muted.xs');
    if (aiTitle1) aiTitle1.textContent = t(lang, 'ai.title');
    if (aiSub1) aiSub1.textContent = t(lang, 'ai.subtitle');
    const openMist = UI.$('#ai-open-mistakes');
    if (openMist) openMist.textContent = t(lang, 'ai.openMistakes');

    const chatTitle = UI.$('#view-ai .grid.two > .card:last-child .card-title');
    const chatSub = UI.$('#view-ai .grid.two > .card:last-child .muted.xs');
    if (chatTitle) chatTitle.textContent = t(lang, 'ai.chatTitle');
    if (chatSub) chatSub.textContent = t(lang, 'ai.chatSubtitle');
    const clear = UI.$('#ai-clear-chat');
    if (clear) clear.textContent = t(lang, 'ai.clear');
    const send = UI.$('#chat-send');
    if (send) send.textContent = t(lang, 'ai.send');
    const ph = UI.$('#chat-text');
    if (ph) ph.placeholder = t(lang, 'ai.placeholder');

    // Career view buttons
    const careerTitle = UI.$('#view-career .card-title');
    const careerSub = UI.$('#view-career .card-head .muted.xs');
    if (careerTitle) careerTitle.textContent = t(lang, 'career.title');
    if (careerSub) careerSub.textContent = t(lang, 'career.subtitle');
    const mini = UI.$('#career-take-test');
    if (mini) mini.textContent = t(lang, 'career.miniTest');
    const rec = UI.$('#career-recommend');
    if (rec) rec.textContent = t(lang, 'career.recommend');

    void aiTitle; // keep lints quiet if unused in some tooling
  }

  function toggle(state) {
    const cur = getLang(state);
    const next = cur === 'ru' ? 'kk' : 'ru';
    setLang(state, next);
    return next;
  }

  window.ENT_I18N = { t, apply, toggle, getLang, setLang };
})();

