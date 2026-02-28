/* global window, document */
(function () {
  'use strict';

  const UI = window.ENT_UI;
  const DATA = window.ENT_DATA;
  const Storage = window.ENT_STORAGE;
  const QI18N = window.ENT_QI18N;

  const AI = {};
  let app = null;

  function ensureChat(state) {
    state.ui ||= {};
    state.ui.chat ||= [];
    if (!state.ui.chat.length) {
      state.ui.chat.push({
        role: 'ai',
        at: new Date().toISOString(),
        text:
          'Привет! Я локальный ИИ‑тьютор (демо). Я могу:\n' +
          '1) подсказать, что повторить по ошибкам,\n' +
          '2) объяснить базовые темы (дискриминант, проценты, даты),\n' +
          '3) сформировать план на сегодня.',
      });
    }
    // limit history
    state.ui.chat = state.ui.chat.slice(-40);
  }

  function renderChat(state) {
    ensureChat(state);
    const el = UI.$('#chat');
    if (!el) return;
    el.innerHTML = state.ui.chat
      .map((m) => {
        const cls = m.role === 'user' ? 'bubble user' : 'bubble ai';
        return `<div class="${cls}">${UI.escapeHTML(m.text).split('\n').join('<br>')}</div>`;
      })
      .join('');
    el.scrollTop = el.scrollHeight;
  }

  function pushChat(role, text) {
    ensureChat(app.state);
    app.state.ui.chat.push({ role, text: String(text || '').slice(0, 1200), at: new Date().toISOString() });
    app.persistAndRefresh();
    renderChat(app.state);
  }

  function subjectAcc(state) {
    const out = [];
    for (const s of DATA.SUBJECTS) {
      let seen = 0;
      let right = 0;
      for (const [qid, st] of Object.entries(state.qStats || {})) {
        const q = DATA.QUESTIONS_BY_ID[qid];
        if (!q || q.subject !== s.code) continue;
        const se = Number(st.seen || 0);
        const ri = Number(st.right || 0);
        seen += se;
        right += ri;
      }
      if (seen > 0) out.push({ code: s.code, name: s.name, icon: s.icon, acc: right / seen, seen });
    }
    out.sort((a, b) => a.acc - b.acc);
    return out;
  }

  function buildPlanText(state) {
    const today = Storage.getToday(state);
    const plan = state.profile.plan || 50;
    const remain = Math.max(0, plan - (today.solved || 0));
    const mistakes = (state.mistakes || []).length;

    const accList = subjectAcc(state);
    const weak = accList[0];
    const strong = accList.slice().sort((a, b) => b.acc - a.acc)[0];

    const lines = [];
    lines.push(`План на сегодня: осталось ${remain} вопросов до цели (${plan}).`);
    if (weak) lines.push(`Слабее всего: ${weak.icon} ${weak.name} (${Math.round(weak.acc * 100)}%).`);
    if (strong) lines.push(`Сильнее всего: ${strong.icon} ${strong.name} (${Math.round(strong.acc * 100)}%).`);
    lines.push(`Ошибок в разборе: ${mistakes}.`);
    lines.push('Рекомендация: 60% времени — слабый предмет, 40% — обязательные предметы (Мат.грам/Чтение/История РК).');
    return lines.join('\n');
  }

  function answerLocally(state, userText) {
    const t = String(userText || '').trim().toLowerCase();
    if (!t) return 'Напиши вопрос — и я отвечу.';

    // Direct question id
    const idMatch = t.match(/\b([a-z]+-\d{3})\b/i);
    if (idMatch) {
      const q = DATA.QUESTIONS_BY_ID[idMatch[1].toLowerCase()];
      if (q) return `Вопрос ${q.id} (${q.topic}):\n${q.explanation || 'Объяснение пока не добавлено.'}`;
    }

    if (t.includes('план') || t.includes('что делать') || t.includes('сегодня')) {
      return buildPlanText(state);
    }

    if (t.includes('ошибк') || t.includes('неправильн')) {
      const m = state.mistakes || [];
      if (!m.length) return 'Сейчас список ошибок пуст. Сделай 10–15 вопросов в тренажёре — и ошибки появятся для разбора.';
      const sample = m.slice(0, 5).map((id) => {
        const q = DATA.QUESTIONS_BY_ID[id];
        return q ? `${q.id}: ${q.topic} (${DATA.SUBJECTS.find((s) => s.code === q.subject)?.short || q.subject})` : id;
      });
      return `У тебя ${m.length} ошибок. Начни с этих:\n- ${sample.join('\n- ')}\n\nНажми “Открыть ошибки” — и пройдём их в режиме тренажёра.`;
    }

    if (t.includes('дискриминант') || t.includes('дискриминанта')) {
      return 'Дискриминант: D = b² − 4ac.\n- D > 0 → 2 корня\n- D = 0 → 1 корень\n- D < 0 → нет действительных корней';
    }
    if (t.includes('процент')) {
      return 'Проценты: x% = x/100.\nПример: 15% от 300 = 0.15×300 = 45.\nСкидка 20%: новая цена = 0.8×старая цена.';
    }
    if (t.includes('1465') || t.includes('ханство') || t.includes('казахск')) {
      return 'Казахское ханство традиционно датируют 1465 годом (Керей и Жанибек). Для ЕНТ важно помнить причины: политическая нестабильность и стремление к самостоятельности.';
    }
    if (t.includes('логарифм') || t.includes('log')) {
      return 'Логарифм: logₐ(b) = x означает aˣ = b.\nПример: log₂(32)=5, потому что 2⁵=32.';
    }

    return 'Я могу помочь точнее, если ты добавишь предмет или тему (например: “Физика: закон Ома” или “История РК: Жеты Жаргы”).';
  }

  function renderMistakes(state) {
    const box = UI.$('#ai-mistakes');
    const list = UI.$('#ai-mistakes');
    const box2 = UI.$('#ai-mistakes');
    void box2;
    if (!box || !list) return;
    const ids = (state.mistakes || []).slice(0, 8);
    if (!ids.length) {
      const lang = QI18N?.getLangFromState ? QI18N.getLangFromState(state) : 'ru';
      box.innerHTML =
        lang === 'kk'
          ? `<div class="muted xs">Қате сұрақтар әзірге жоқ. Тренажёрды баста — мен қайталауға арналған тізімді жинаймын.</div>`
          : `<div class="muted xs">Ошибок пока нет. Начни тренажёр — и я соберу список задач для повторения.</div>`;
      return;
    }
    const lang = QI18N?.getLangFromState ? QI18N.getLangFromState(state) : 'ru';
    box.innerHTML = ids
      .map((id) => {
        const base = DATA.QUESTIONS_BY_ID[id];
        const q = QI18N?.localizeQuestion ? QI18N.localizeQuestion(base, lang) : base;
        if (!q) return '';
        const subjBase = DATA.SUBJECTS.find((s) => s.code === q.subject);
        const subj = QI18N?.localizeSubject ? QI18N.localizeSubject(subjBase, lang) : subjBase;
        return `
          <div class="mistake">
            <div class="mistake-top">
              <div class="chip">${UI.escapeHTML(subj?.icon || '📘')} ${UI.escapeHTML(subj?.short || q.subject)} • ${UI.escapeHTML(q.topic)}</div>
              <button class="btn tiny ghost" data-retry="${UI.escapeHTML(q.id)}">${lang === 'kk' ? 'Қайталау' : 'Повторить'}</button>
            </div>
            <div class="mistake-q">${UI.escapeHTML(q.text)}</div>
            <div class="muted xs" style="margin-top:6px">ID: ${UI.escapeHTML(q.id)} • ${lang === 'kk' ? 'Қиындық' : 'Сложность'}: ${q.difficulty}</div>
          </div>
        `;
      })
      .join('');

    UI.$$('#ai-mistakes [data-retry]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-retry');
        if (!id) return;
        app.navigate('trainer');
        // Start mistakes mode and keep current subject selection flexible.
        window.setTimeout(() => {
          UI.toast('Работа над ошибками', 'Открыл режим ошибок в тренажёре.', 'success');
          const btn = UI.$('#trainer-open-mistakes');
          if (btn) btn.click();
        }, 60);
      });
    });
  }

  AI.init = (appApi) => {
    app = appApi;

    // buttons
    UI.on(UI.$('#ai-open-mistakes'), 'click', () => {
      app.navigate('trainer');
      window.setTimeout(() => UI.$('#trainer-open-mistakes')?.click(), 80);
    });
    UI.on(UI.$('#ai-clear-chat'), 'click', () => {
      app.state.ui ||= {};
      app.state.ui.chat = [];
      app.persistAndRefresh();
      renderChat(app.state);
      UI.toast('Чат очищен', 'История сообщений удалена.', 'success');
    });

    UI.on(UI.$('#chat-send'), 'click', () => {
      const inp = UI.$('#chat-text');
      const v = String(inp?.value || '').trim();
      if (!v) return;
      if (inp) inp.value = '';
      pushChat('user', v);
      const ans = answerLocally(app.state, v);
      window.setTimeout(() => pushChat('ai', ans), 250);
    });
    UI.on(UI.$('#chat-text'), 'keydown', (e) => {
      if (e.key === 'Enter') UI.$('#chat-send')?.click();
    });
  };

  AI.render = (state) => {
    renderMistakes(state);
    renderChat(state);
  };

  window.ENT_AI = AI;
})();

