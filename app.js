/* global window, document */
(function () {
  'use strict';

  const UI = window.ENT_UI;
  const Storage = window.ENT_STORAGE;
  const Dashboard = window.ENT_DASHBOARD;
  const Trainer = window.ENT_TRAINER;
  const AI = window.ENT_AI;
  const Career = window.ENT_CAREER;
  const I18N = window.ENT_I18N;

  const VIEW_META = {
    dashboard: { titleKey: 'nav.dashboard', subtitleKey: 'subtitle.dashboard', el: '#view-dashboard' },
    trainer: { titleKey: 'nav.trainer', subtitleKey: 'subtitle.trainer', el: '#view-trainer' },
    ai: { titleKey: 'nav.ai', subtitleKey: 'subtitle.ai', el: '#view-ai' },
    career: { titleKey: 'nav.career', subtitleKey: 'subtitle.career', el: '#view-career' },
  };

  const app = {
    state: Storage.load(),
    subs: [],
    modalBodyInitialHTML: '',
  };

  function save() {
    Storage.save(app.state);
  }

  function emit() {
    for (const fn of app.subs) fn(app.state);
  }

  app.subscribe = (fn) => {
    app.subs.push(fn);
    return () => (app.subs = app.subs.filter((x) => x !== fn));
  };

  function levelFromXP(xp) {
    return Dashboard.levelFromXP(xp);
  }

  function setView(view) {
    const v = VIEW_META[view] ? view : 'dashboard';
    app.state.ui ||= {};
    app.state.ui.view = v;

    // views
    for (const [k, meta] of Object.entries(VIEW_META)) {
      const el = UI.$(meta.el);
      if (el) el.classList.toggle('active', k === v);
    }
    // nav
    UI.$$('#nav .nav-link').forEach((b) => b.classList.toggle('active', b.getAttribute('data-view') === v));
    // title
    const m = VIEW_META[v];
    UI.$('#view-title').textContent = I18N.t(app.state, m.titleKey);
    UI.$('#view-subtitle').textContent = I18N.t(app.state, m.subtitleKey);

    save();
    emit();
  }

  app.navigate = (view) => setView(view);

  function updateSidebarTop() {
    const today = Storage.getToday(app.state);
    const plan = app.state.profile.plan || 50;
    const solved = today.solved || 0;
    const pct = Math.min(100, Math.round((solved / Math.max(1, plan)) * 100));

    UI.$('#goal-text').textContent = `${solved} / ${plan}`;
    UI.$('#goal-bar').style.width = `${pct}%`;
    UI.$('#goal-hint').textContent = solved >= plan ? 'План выполнен. Отлично!' : `Сделай ещё ${Math.max(0, plan - solved)} — и streak вырастет.`;
    UI.$('#streak-chip').textContent = `Streak: ${app.state.streak.current}`;

    // mini cards
    UI.$('#mini-today').textContent = String(solved);
    const totalSolved = Object.values(app.state.daily || {}).reduce((sum, d) => sum + (d.solved || 0), 0);
    const totalCorrect = Object.values(app.state.daily || {}).reduce((sum, d) => sum + (d.correct || 0), 0);
    const acc = totalSolved ? Math.round((totalCorrect / totalSolved) * 100) : 0;
    UI.$('#mini-acc').textContent = `${acc}%`;
  }

  function updateAvatarAndRank() {
    const p = app.state.profile || {};
    UI.$('#avatar').textContent = (p.avatarLetter || 'A').toUpperCase();
    const lvl = levelFromXP(app.state.xp || 0);
    UI.$('#rank-badge').textContent = `LEVEL ${lvl}`;
    UI.$('#rank-name').textContent = Dashboard.rankName(lvl);
    UI.$('#xp-val').textContent = `${app.state.xp || 0} XP`;
  }

  function needsSetup() {
    const p = app.state.profile || {};
    return !String(p.name || '').trim();
  }

  function restoreSetupModalBody() {
    const body = UI.$('#modal-overlay .modal-body');
    if (!body) return;
    body.innerHTML = app.modalBodyInitialHTML;
  }

  function bindSetupModal() {
    const name = UI.$('#setup-name');
    const grade = UI.$('#setup-grade');
    const city = UI.$('#setup-city');
    const plan = UI.$('#setup-plan');
    const saveBtn = UI.$('#setup-save');
    const resetBtn = UI.$('#setup-reset');

    // restore values
    const p = app.state.profile || {};
    if (name) name.value = p.name || '';
    if (grade) grade.value = String(p.grade || 11);
    if (city) city.value = p.city || '';
    if (plan) plan.value = String(p.plan || 50);

    // pill row sync
    const pills = UI.$$('.pill-row .pill');
    const setActivePlan = (val) => {
      pills.forEach((b) => b.classList.toggle('active', b.getAttribute('data-plan') === String(val)));
      if (plan) plan.value = String(val);
    };
    setActivePlan(p.plan || 50);
    pills.forEach((b) => {
      b.addEventListener('click', () => setActivePlan(b.getAttribute('data-plan')));
    });
    UI.on(plan, 'change', () => setActivePlan(plan.value));

    UI.on(saveBtn, 'click', () => {
      const n = String(name?.value || '').trim();
      const g = Number(grade?.value || 11);
      const c = String(city?.value || '').trim();
      const pl = Number(plan?.value || 50);

      Storage.updateProfile(app.state, { name: n, grade: g, city: c, plan: pl });
      // update avatar letter
      app.state.profile.avatarLetter = (n?.[0] || app.state.profile.avatarLetter || 'A').toUpperCase();
      save();
      updateAvatarAndRank();
      updateSidebarTop();
      UI.modal.close();
      UI.toast('Добро пожаловать', 'Профиль сохранён. Прогресс будет сохраняться локально.', 'success');
      emit();
    });

    UI.on(resetBtn, 'click', () => {
      const ok = window.confirm('Сбросить весь прогресс на этом устройстве?');
      if (!ok) return;
      Storage.reset();
      window.location.reload();
    });
  }

  app.renderAll = () => {
    // If modal body was overwritten (career mini test), avoid restoring it mid-flow.
    const mode = app.state.ui?.modalMode || 'setup';
    if (mode !== 'interest') {
      restoreSetupModalBody();
      bindSetupModal();
    }

    updateSidebarTop();
    updateAvatarAndRank();

    // Apply translations to static UI
    I18N.apply(app.state);

    Dashboard.render(app.state);
    Dashboard.refreshAIReport(app.state);
    Trainer.render(app.state);
    AI.render(app.state);
    Career.render(app.state);
  };

  app.persistAndRefresh = () => {
    save();
    app.renderAll();
  };

  function bindNav() {
    UI.$$('#nav .nav-link').forEach((b) => {
      b.addEventListener('click', () => setView(b.getAttribute('data-view')));
    });
  }

  function bindDashboardActions() {
    UI.on(UI.$('#ai-refresh'), 'click', () => {
      Dashboard.refreshAIReport(app.state);
      UI.toast('Отчёт обновлён', 'ИИ‑аналитика пересчитана по твоим данным.', 'success');
    });
    UI.on(UI.$('#open-trainer'), 'click', () => setView('trainer'));
  }

  function initModules() {
    const api = {
      state: app.state,
      navigate: app.navigate,
      persistAndRefresh: app.persistAndRefresh,
      renderAll: app.renderAll,
    };

    Trainer.init(api);
    AI.init(api);
    Career.init(api);
  }

  function init() {
    // If something breaks (e.g. storage blocked on file://), show a hint.
    window.addEventListener('error', (e) => {
      try {
        UI.toast('Ошибка в приложении', 'Запусти через локальный сервер (см. README) или обнови страницу.', 'danger');
        console.error(e?.error || e);
      } catch {
        // ignore
      }
    });

    // cache modal body for restoration
    const body = UI.$('#modal-overlay .modal-body');
    app.modalBodyInitialHTML = body ? body.innerHTML : '';

    // bind core UI
    bindNav();
    bindDashboardActions();

    // language toggle
    UI.on(UI.$('#lang-toggle'), 'click', () => {
      const next = I18N.toggle(app.state);
      save();
      app.renderAll();
      UI.toast(next === 'kk' ? 'Тіл ауысты' : 'Язык изменён', next === 'kk' ? 'Интерфейс қазақшаға ауысты.' : 'Интерфейс переключён.', 'success');
      // keep view subtitle updated
      setView(app.state.ui?.view || 'dashboard');
    });

    // open setup
    UI.on(UI.$('#open-setup'), 'click', () => {
      // restore in case it was replaced
      app.state.ui ||= {};
      app.state.ui.modalMode = 'setup';
      restoreSetupModalBody();
      bindSetupModal();
      UI.modal.open();
    });

    // initial setup bindings
    bindSetupModal();

    // modal closed: reset modal mode to setup
    document.addEventListener('ent:modalclosed', () => {
      app.state.ui ||= {};
      if (app.state.ui.modalMode === 'interest') {
        app.state.ui.modalMode = 'setup';
        restoreSetupModalBody();
        bindSetupModal();
        save();
      }
    });

    // init modules
    initModules();

    // restore last view
    const initialView = app.state.ui?.view || 'dashboard';
    setView(initialView);

    // initial render
    Dashboard.refreshAIReport(app.state);
    app.renderAll();

    // open setup if needed
    if (needsSetup()) UI.modal.open();

    // streak evaluation on load (if already met plan today)
    Storage.evaluateStreak(app.state);
    save();
  }

  document.addEventListener('DOMContentLoaded', init);
  window.ENT_APP = app;
})();

