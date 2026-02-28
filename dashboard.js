/* global window, document */
(function () {
  'use strict';

  const UI = window.ENT_UI;
  const Storage = window.ENT_STORAGE;
  const DATA = window.ENT_DATA;
  const QI18N = window.ENT_QI18N;

  function levelFromXP(xp) {
    const x = Math.max(0, Math.floor(Number(xp || 0)));
    return Math.floor(x / 500) + 1;
  }

  const RANKS = [
    'Новичок',
    'Ученик',
    'Уверенный',
    'Сильный',
    'Мастер',
    'Элита',
  ];

  function rankName(level) {
    return RANKS[Math.min(Math.max(level - 1, 0), RANKS.length - 1)] || 'Элита';
  }

  function score140FromAccuracy(acc01) {
    const a = UI.clamp(acc01, 0, 1);
    return Math.round(a * 140);
  }

  function calcLastNAccuracy(state, subjectCode, n) {
    // approximate: use qStats lastAt ordering (not perfect but works offline)
    const entries = Object.entries(state.qStats || {})
      .map(([qid, st]) => ({ qid, st }))
      .filter(({ qid }) => {
        const q = DATA.QUESTIONS_BY_ID[qid];
        if (!q) return false;
        return subjectCode ? q.subject === subjectCode : true;
      })
      .sort((a, b) => String(b.st.lastAt || '').localeCompare(String(a.st.lastAt || '')));

    let seen = 0;
    let right = 0;
    for (const e of entries) {
      const st = e.st;
      const s = Math.max(0, Number(st.seen || 0));
      const r = Math.max(0, Number(st.right || 0));
      if (s <= 0) continue;
      // take attempts as atomic; approximate by taking min(s, remaining)
      const take = Math.min(s, Math.max(0, n - seen));
      if (take <= 0) break;
      // assume ratio for that question
      const ratio = s > 0 ? r / s : 0;
      right += ratio * take;
      seen += take;
    }
    const acc = seen > 0 ? right / seen : 0;
    return { acc, seen };
  }

  function buildMastery(state) {
    const list = UI.$('#mastery-list');
    if (!list) return;
    const lang = QI18N?.getLangFromState ? QI18N.getLangFromState(state) : 'ru';
    const items = DATA.SUBJECTS.map((s) => {
      const ls = QI18N?.localizeSubject ? QI18N.localizeSubject(s, lang) : s;
      const { acc, seen } = calcLastNAccuracy(state, s.code, 50);
      const pct = Math.round(acc * 100);
      const width = UI.clamp(pct, 0, 100);
      return `
        <div class="mastery-item">
          <div class="mastery-top">
            <div><b>${UI.escapeHTML(ls.icon)} ${UI.escapeHTML(ls.name)}</b></div>
            <div class="muted xs">${seen ? `${pct}%` : 'нет данных'}</div>
          </div>
          <div class="bar"><div style="width:${width}%"></div></div>
        </div>
      `;
    }).join('');
    list.innerHTML = items;
  }

  function buildAchievements(state) {
    const el = UI.$('#achievements');
    if (!el) return;
    const today = Storage.getToday(state);
    const solvedToday = today.solved || 0;
    const plan = state.profile.plan || 50;

    const totalSolved = Object.values(state.daily || {}).reduce((sum, d) => sum + (d.solved || 0), 0);
    const totalCorrect = Object.values(state.daily || {}).reduce((sum, d) => sum + (d.correct || 0), 0);
    const acc = totalSolved ? totalCorrect / totalSolved : 0;

    const ach = [
      {
        ico: '🎯',
        title: 'Дневной план',
        sub: solvedToday >= plan ? 'План выполнен — streak растёт!' : `Осталось ${Math.max(0, plan - solvedToday)} вопросов`,
      },
      {
        ico: '🔥',
        title: 'Streak',
        sub: `Текущий: ${state.streak.current} • Лучший: ${state.streak.best}`,
      },
      {
        ico: '⚡',
        title: 'Скорость прогресса',
        sub: totalSolved >= 100 ? 'Уже 100+ ответов — мощно!' : `До 100 ответов осталось ${Math.max(0, 100 - totalSolved)}`,
      },
      {
        ico: '🧠',
        title: 'Точность',
        sub: `${Math.round(acc * 100)}% по всем попыткам`,
      },
      {
        ico: '📌',
        title: 'Закладки',
        sub: `${(state.bookmarks || []).length} вопросов сохранено`,
      },
      {
        ico: '🧩',
        title: 'Ошибки',
        sub: `${(state.mistakes || []).length} вопросов в работе над ошибками`,
      },
    ];

    el.innerHTML = ach.map((a) => `
      <div class="ach">
        <div class="ach-ico">${UI.escapeHTML(a.ico)}</div>
        <div>
          <div class="ach-title">${UI.escapeHTML(a.title)}</div>
          <div class="muted xs">${UI.escapeHTML(a.sub)}</div>
        </div>
      </div>
    `).join('');
  }

  function setDashboardStats(state) {
    const lvl = levelFromXP(state.xp);
    const nextAt = lvl * 500;
    const left = Math.max(0, nextAt - (state.xp || 0));

    const today = Storage.getToday(state);
    const todaySolved = today.solved || 0;
    const plan = state.profile.plan || 50;

    const { acc } = calcLastNAccuracy(state, null, 120);
    const score = score140FromAccuracy(acc);

    UI.$('#dash-level').textContent = String(lvl);
    UI.$('#dash-next').textContent = `До следующего: ${left} XP`;
    UI.$('#dash-score').textContent = String(score);
    UI.$('#dash-today').textContent = String(todaySolved);
    UI.$('#dash-plan').textContent = `План: ${plan}`;

    const totalSolved = Object.values(state.daily || {}).reduce((sum, d) => sum + (d.solved || 0), 0);
    UI.$('#dash-total').textContent = String(totalSolved);

    UI.$('#rank-badge').textContent = `LEVEL ${lvl}`;
    UI.$('#rank-name').textContent = rankName(lvl);
    UI.$('#xp-val').textContent = `${state.xp || 0} XP`;
  }

  function generateAIText(state) {
    const today = Storage.getToday(state);
    const plan = state.profile.plan || 50;

    const totalSolved = Object.values(state.daily || {}).reduce((sum, d) => sum + (d.solved || 0), 0);
    const totalCorrect = Object.values(state.daily || {}).reduce((sum, d) => sum + (d.correct || 0), 0);
    const overallAcc = totalSolved ? totalCorrect / totalSolved : 0;

    const { acc: lastAcc, seen: lastSeen } = calcLastNAccuracy(state, null, 40);
    const score = score140FromAccuracy(lastAcc);

    // find weakest subject (by last 50)
    const subjectStats = DATA.SUBJECTS.map((s) => {
      const r = calcLastNAccuracy(state, s.code, 50);
      return { code: s.code, name: s.name, icon: s.icon, acc: r.acc, seen: r.seen };
    }).filter((x) => x.seen >= 6);
    subjectStats.sort((a, b) => a.acc - b.acc);

    const weak = subjectStats[0];
    const strong = subjectStats.slice().sort((a, b) => b.acc - a.acc)[0];

    const parts = [];
    if (totalSolved < 8) {
      parts.push('Мало данных. Сделай хотя бы 10–15 вопросов — и я построю точный профиль по предметам и темам.');
    } else {
      parts.push(`<b style="color:var(--accent)">Твой профиль:</b>`);
      parts.push(`- Последние ответы: ${lastSeen ? `${Math.round(lastAcc * 100)}% точность` : 'нет данных'} → оценка ~ <b>${score}/140</b>.`);
      parts.push(`- Общая точность: <b>${Math.round(overallAcc * 100)}%</b> по ${totalSolved} ответам.`);
      if (strong) parts.push(`- Сильнее всего: <b>${UI.escapeHTML(strong.icon)} ${UI.escapeHTML(strong.name)}</b> (${Math.round(strong.acc * 100)}%).`);
      if (weak) parts.push(`- Подтянуть: <b>${UI.escapeHTML(weak.icon)} ${UI.escapeHTML(weak.name)}</b> (${Math.round(weak.acc * 100)}%).`);
      const remain = Math.max(0, plan - (today.solved || 0));
      parts.push(remain > 0 ? `- План дня: осталось <b>${remain}</b> вопросов до цели.` : `- План дня выполнен. Отлично!`);
      parts.push(`- Ошибки: <b>${(state.mistakes || []).length}</b> вопросов ждут разбора.`);
    }

    return parts.join('<br>');
  }

  const Dashboard = {};

  Dashboard.render = (state) => {
    setDashboardStats(state);
    buildMastery(state);
    buildAchievements(state);
  };

  Dashboard.refreshAIReport = (state) => {
    const el = UI.$('#ai-report');
    if (!el) return;
    el.innerHTML = generateAIText(state);
  };

  Dashboard.rankName = rankName;
  Dashboard.levelFromXP = levelFromXP;

  window.ENT_DASHBOARD = Dashboard;
})();

