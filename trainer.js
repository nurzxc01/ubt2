/* global window, document */
(function () {
  'use strict';

  const UI = window.ENT_UI;
  const Storage = window.ENT_STORAGE;
  const DATA = window.ENT_DATA;
  const QI18N = window.ENT_QI18N;

  function bySubject(code) {
    return DATA.QUESTIONS.filter((q) => q.subject === code);
  }

  function pickQuestions(state, subject, mode, count, difficulty) {
    const diff = difficulty === 'any' ? null : Number(difficulty);
    const all = DATA.QUESTIONS.filter((q) => (subject ? q.subject === subject : true));
    const filtered = diff ? all.filter((q) => q.difficulty === diff) : all;

    if (mode === 'mistakes') {
      const ids = (state.mistakes || []).filter((id) => {
        const q = DATA.QUESTIONS_BY_ID[id];
        if (!q) return false;
        if (subject && q.subject !== subject) return false;
        if (diff && q.difficulty !== diff) return false;
        return true;
      });
      return ids.slice(0, Math.max(5, Math.min(count, 60)));
    }

    if (mode === 'weak') {
      // weak topics: where wrong > right for subject
      const topicScore = Object.create(null);
      for (const [qid, st] of Object.entries(state.qStats || {})) {
        const q = DATA.QUESTIONS_BY_ID[qid];
        if (!q) continue;
        if (subject && q.subject !== subject) continue;
        const seen = Number(st.seen || 0);
        if (seen <= 0) continue;
        const w = Number(st.wrong || 0);
        const r = Number(st.right || 0);
        const t = q.topic || 'Общее';
        topicScore[t] ||= { wrong: 0, right: 0, seen: 0 };
        topicScore[t].wrong += w;
        topicScore[t].right += r;
        topicScore[t].seen += seen;
      }
      const weakTopics = Object.entries(topicScore)
        .filter(([, v]) => v.seen >= 5)
        .map(([t, v]) => ({ t, ratio: (v.right + 1) / (v.seen + 2), seen: v.seen }))
        .sort((a, b) => a.ratio - b.ratio)
        .slice(0, 4)
        .map((x) => x.t);

      const pool = weakTopics.length
        ? filtered.filter((q) => weakTopics.includes(q.topic || 'Общее'))
        : filtered;

      return UI.shuffle(pool).slice(0, count).map((q) => q.id);
    }

    // practice/exam/daily: random weighted by "less seen"
    const scored = filtered.map((q) => {
      const st = state.qStats?.[q.id];
      const seen = st ? Number(st.seen || 0) : 0;
      const wrong = st ? Number(st.wrong || 0) : 0;
      // higher score => more likely picked
      const score = 100 - Math.min(60, seen * 6) + Math.min(30, wrong * 4) + UI.randInt(0, 8);
      return { id: q.id, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, count).map((x) => x.id);
  }

  function subjectName(code) {
    const s = DATA.SUBJECTS.find((x) => x.code === code);
    const lang = QI18N?.getLangFromState ? QI18N.getLangFromState(app?.state) : 'ru';
    const ls = QI18N?.localizeSubject ? QI18N.localizeSubject(s, lang) : s;
    return ls?.name || s?.name || code;
  }

  function subjectIcon(code) {
    return DATA.SUBJECTS.find((s) => s.code === code)?.icon || '📘';
  }

  function setActiveButtons(container, selector, activeEl) {
    UI.$$(selector, container).forEach((b) => b.classList.remove('active'));
    if (activeEl) activeEl.classList.add('active');
  }

  const Trainer = {};

  let app = null; // injected via init
  let session = null;
  let timerInt = null;
  let startTs = 0;
  let limitSec = 0;

  function stopTimer() {
    if (timerInt) window.clearInterval(timerInt);
    timerInt = null;
  }

  function startTimerIfNeeded() {
    stopTimer();
    const chip = UI.$('#quiz-timer');
    if (!chip) return;
    if (!limitSec) {
      chip.textContent = '⏱ 00:00';
      return;
    }
    const tick = () => {
      const passed = Math.floor((Date.now() - startTs) / 1000);
      const left = Math.max(0, limitSec - passed);
      chip.textContent = `⏱ ${UI.formatTime(left)}`;
      if (left <= 0) {
        UI.toast('Время вышло', 'Экзамен завершён. Смотри результат в кабинете.', 'warn');
        finish('time');
      }
    };
    tick();
    timerInt = window.setInterval(tick, 300);
  }

  function showQuiz(show) {
    const el = UI.$('#quiz');
    if (!el) return;
    el.classList.toggle('hidden', !show);
  }

  function setControlsLocked(locked) {
    UI.$$('#quiz-options .opt').forEach((b) => (b.disabled = locked));
  }

  function renderQuestion() {
    if (!session) return;
    const qid = session.ids[session.i];
    const base = DATA.QUESTIONS_BY_ID[qid];
    const lang = QI18N?.getLangFromState ? QI18N.getLangFromState(app?.state) : 'ru';
    const q = QI18N?.localizeQuestion ? QI18N.localizeQuestion(base, lang) : base;
    if (!q) {
      UI.toast('Вопрос не найден', 'Похоже, банк вопросов повреждён.', 'danger');
      finish('error');
      return;
    }

    const meta = UI.$('#quiz-meta');
    const question = UI.$('#quiz-question');
    const options = UI.$('#quiz-options');
    const progress = UI.$('#quiz-progress');
    const next = UI.$('#quiz-next');
    const explainBox = UI.$('#quiz-explain');

    meta.textContent = `${subjectIcon(q.subject)} ${subjectName(q.subject)} • ${q.topic} • ${lang === 'kk' ? 'Қиындық' : 'Сложность'} ${q.difficulty}`;
    question.textContent = q.text;
    progress.textContent =
      lang === 'kk'
        ? `Сұрақ ${session.i + 1} / ${session.ids.length} • Дұрыс: ${session.correct}`
        : `Вопрос ${session.i + 1} из ${session.ids.length} • Правильно: ${session.correct}`;

    options.innerHTML = '';
    explainBox.classList.add('hidden');
    next.disabled = true;

    const shuffled = q.options.map((t, idx) => ({ t, idx }));
    // keep options order stable for now (exam style). You can shuffle if you want.
    for (const opt of shuffled) {
      const btn = document.createElement('button');
      btn.className = 'opt';
      btn.textContent = opt.t;
      btn.addEventListener('click', () => answer(opt.idx, btn));
      options.appendChild(btn);
    }

    // bookmark state
    const bm = UI.$('#quiz-bookmark');
    if (bm) bm.textContent = (app.state.bookmarks || []).includes(q.id) ? 'Убрать из закладок' : 'В закладки';
  }

  function revealExplanation(q) {
    const explainOn = UI.$('#trainer-explain')?.value !== 'off';
    if (!explainOn) return;
    const box = UI.$('#quiz-explain');
    const txt = UI.$('#quiz-explain-text');
    if (!box || !txt) return;
    txt.textContent = q.explanation || 'Объяснение пока не добавлено для этого вопроса.';
    box.classList.remove('hidden');
  }

  function answer(chosenIndex, btn) {
    if (!session) return;
    const qid = session.ids[session.i];
    const base = DATA.QUESTIONS_BY_ID[qid];
    const lang = QI18N?.getLangFromState ? QI18N.getLangFromState(app?.state) : 'ru';
    const q = QI18N?.localizeQuestion ? QI18N.localizeQuestion(base, lang) : base;
    if (!q) return;

    setControlsLocked(true);

    const correct = q.correctIndex;
    const ok = chosenIndex === correct;

    // mark UI
    const all = UI.$$('#quiz-options .opt');
    if (ok) {
      btn.classList.add('correct');
    } else {
      btn.classList.add('wrong');
      if (all[correct]) all[correct].classList.add('correct');
    }

    // update stats
    // store attempt topic in RU (stable analytics). keep base topic for stats.
    Storage.recordAttempt(app.state, { qid, subject: base.subject, topic: base.topic, ok });
    Storage.addXP(app.state, ok ? 50 : 10, ok ? 'Правильный ответ' : 'Попытка');
    Storage.evaluateStreak(app.state);

    session.correct += ok ? 1 : 0;
    session.answered += 1;

    // show explanation + allow bookmark
    revealExplanation(q);

    // enable next
    const next = UI.$('#quiz-next');
    if (next) next.disabled = false;

    // persist + rerender side stats
    app.persistAndRefresh();
  }

  function next() {
    if (!session) return;
    session.i += 1;
    if (session.i >= session.ids.length) {
      finish('done');
      return;
    }
    setControlsLocked(false);
    renderQuestion();
  }

  function finish(reason) {
    stopTimer();
    showQuiz(false);
    if (!session) return;
    const total = session.ids.length;
    const correct = session.correct;
    const pct = Math.round((correct / Math.max(1, total)) * 100);
    if (reason === 'time') {
      UI.toast('Экзамен завершён', `Результат: ${correct}/${total} (${pct}%)`, 'warn');
    } else if (reason === 'done') {
      UI.toast('Сессия завершена', `Результат: ${correct}/${total} (${pct}%)`, 'success');
    }
    session = null;
    limitSec = 0;
    startTs = 0;
    app.persistAndRefresh();
  }

  function start(modeOverride) {
    const subjectEl = UI.$('.subject.active');
    const subject = subjectEl?.getAttribute('data-subject') || 'mgram';
    const modeEl = UI.$('#mode-grid .mode.active');
    const mode = modeOverride || modeEl?.getAttribute('data-mode') || 'practice';

    const count = UI.clamp(Number(UI.$('#trainer-count')?.value || 15), 5, 60);
    const difficulty = UI.$('#trainer-difficulty')?.value || 'any';

    // daily plan: take remaining for today up to count
    const today = Storage.getToday(app.state);
    const plan = app.state.profile.plan || 50;
    const remain = Math.max(0, plan - (today.solved || 0));
    if (mode === 'daily' && remain <= 0) {
      UI.toast('План уже выполнен', 'Сегодняшняя цель закрыта. Можешь пройти “Экзамен” или “Слабые темы”.', 'success');
      return;
    }
    const finalCount = mode === 'daily' ? UI.clamp(remain, 5, 60) : count;

    const ids = pickQuestions(app.state, subject, mode === 'daily' ? 'practice' : mode, finalCount, difficulty);
    if (!ids.length) {
      UI.toast('Нет вопросов', mode === 'mistakes' ? 'Ошибок по выбранным фильтрам пока нет.' : 'Попробуй другой предмет/сложность.', 'warn');
      return;
    }

    session = {
      subject,
      mode,
      ids,
      i: 0,
      correct: 0,
      answered: 0,
      startedAt: new Date().toISOString(),
    };

    // timer for exam
    if (mode === 'exam') {
      limitSec = 60 * 60; // 60 minutes
      startTs = Date.now();
    } else {
      limitSec = 0;
      startTs = Date.now();
    }
    startTimerIfNeeded();

    showQuiz(true);
    setControlsLocked(false);
    UI.$('#quiz-next').disabled = true;
    renderQuestion();
  }

  function renderSubjects(state) {
    const grid = UI.$('#subject-grid');
    if (!grid) return;
    const active = grid.getAttribute('data-active') || 'mgram';
    const lang = QI18N?.getLangFromState ? QI18N.getLangFromState(state) : 'ru';

    grid.innerHTML = DATA.SUBJECTS.map((s) => {
      const mandatory = s.mandatory ? (lang === 'kk' ? ' • міндетті' : ' • обязательный') : '';
      const ls = QI18N?.localizeSubject ? QI18N.localizeSubject(s, lang) : s;
      const displayName = ls?.name || s.name;
      const qCount = bySubject(s.code).length;
      const countLabel = lang === 'kk' ? 'сұрақ' : 'вопросов';
      return `
        <button class="subject ${s.code === active ? 'active' : ''}" data-subject="${UI.escapeHTML(s.code)}">
          <div class="subject-title">${UI.escapeHTML(s.icon)} ${UI.escapeHTML(displayName)}</div>
          <div class="muted xs subject-sub">${qCount} ${countLabel}${mandatory}</div>
        </button>
      `;
    }).join('');

    UI.$$('#subject-grid .subject').forEach((btn) => {
      btn.addEventListener('click', () => {
        grid.setAttribute('data-active', btn.getAttribute('data-subject'));
        setActiveButtons(grid, '.subject', btn);
      });
    });
  }

  Trainer.init = (appApi) => {
    app = appApi;

    // subject list
    renderSubjects(app.state);

    // modes
    const mg = UI.$('#mode-grid');
    UI.$$('#mode-grid .mode').forEach((m) => {
      m.addEventListener('click', () => setActiveButtons(mg, '.mode', m));
    });

    // start
    UI.on(UI.$('#trainer-start'), 'click', () => start());
    UI.on(UI.$('#trainer-start-daily'), 'click', () => start('daily'));
    UI.on(UI.$('#trainer-open-mistakes'), 'click', () => start('mistakes'));

    // quiz controls
    UI.on(UI.$('#quiz-next'), 'click', () => next());
    UI.on(UI.$('#quiz-skip'), 'click', () => {
      // skip: no attempt recorded, just move on
      if (!session) return;
      session.i += 1;
      if (session.i >= session.ids.length) finish('done');
      else renderQuestion();
    });
    UI.on(UI.$('#quiz-exit'), 'click', () => finish('done'));

    UI.on(UI.$('#quiz-bookmark'), 'click', () => {
      if (!session) return;
      const qid = session.ids[session.i];
      const bms = app.state.bookmarks || (app.state.bookmarks = []);
      const idx = bms.indexOf(qid);
      if (idx >= 0) {
        bms.splice(idx, 1);
        UI.toast('Убрано из закладок', 'Вопрос больше не в сохранённых.', 'success');
      } else {
        bms.unshift(qid);
        app.state.bookmarks = bms.slice(0, 500);
        UI.toast('Добавлено в закладки', 'Сохранил вопрос для повторения.', 'success');
      }
      app.persistAndRefresh();
      renderQuestion();
    });
  };

  Trainer.render = (state) => {
    renderSubjects(state);
  };

  window.ENT_TRAINER = Trainer;
})();

