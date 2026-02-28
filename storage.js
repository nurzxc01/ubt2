/* global window, localStorage */
(function () {
  'use strict';

  const UI = window.ENT_UI;

  const KEY = 'ent.master.elite.v1';
  let memoryStorage = null; // fallback when localStorage is blocked

  const defaultState = () => ({
    meta: { version: 1, createdAt: new Date().toISOString() },
    profile: {
      name: '',
      grade: 11,
      city: '',
      plan: 50,
      avatarLetter: 'A',
      lang: 'kk',
    },
    xp: 0,
    // daily keyed by YYYY-MM-DD
    daily: {},
    // questionId -> { seen:number, wrong:number, right:number, lastAt:iso }
    qStats: {},
    // arrays of ids
    mistakes: [],
    bookmarks: [],
    // activity log (small)
    log: [],
    // streak
    streak: { current: 0, best: 0, lastSuccessDate: '' },
    // last view
    ui: { view: 'dashboard', lang: 'kk' },
  });

  function safeParse(json) {
    try {
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  function safeGetItem(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return memoryStorage;
    }
  }
  function safeSetItem(k, v) {
    try {
      localStorage.setItem(k, v);
      memoryStorage = v;
      return true;
    } catch {
      memoryStorage = v;
      return false;
    }
  }
  function safeRemoveItem(k) {
    try {
      localStorage.removeItem(k);
    } catch {
      // ignore
    }
    memoryStorage = null;
  }

  function normalizeProfile(p) {
    const name = String(p?.name || '').trim().slice(0, 24);
    const grade = Number(p?.grade || 11);
    const city = String(p?.city || '').trim().slice(0, 32);
    const plan = Number(p?.plan || 50);
    const avatarLetter = (name?.[0] || p?.avatarLetter || 'A').toUpperCase();
    const lang = p?.lang === 'ru' ? 'ru' : 'kk';
    return {
      name,
      grade: [9, 10, 11].includes(grade) ? grade : 11,
      city,
      plan: [20, 50, 100].includes(plan) ? plan : 50,
      avatarLetter: /^[A-ZА-ЯЁ]$/i.test(avatarLetter) ? avatarLetter : 'A',
      lang,
    };
  }

  function getISODate() {
    return UI.nowISODate();
  }

  function getOrCreateDay(state, isoDate) {
    const d = isoDate || getISODate();
    state.daily[d] ||= {
      solved: 0,
      correct: 0,
      bySubject: {}, // subj -> { solved, correct }
      byTopic: {}, // topic -> { solved, correct }
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return state.daily[d];
  }

  function recordAttempt(state, attempt) {
    // attempt: { qid, subject, topic, ok:boolean }
    const day = getOrCreateDay(state, getISODate());
    day.solved += 1;
    if (attempt.ok) day.correct += 1;
    day.updatedAt = new Date().toISOString();

    const subj = attempt.subject || 'unknown';
    const topic = attempt.topic || 'Общее';
    day.bySubject[subj] ||= { solved: 0, correct: 0 };
    day.bySubject[subj].solved += 1;
    day.bySubject[subj].correct += attempt.ok ? 1 : 0;
    day.byTopic[topic] ||= { solved: 0, correct: 0 };
    day.byTopic[topic].solved += 1;
    day.byTopic[topic].correct += attempt.ok ? 1 : 0;

    state.qStats[attempt.qid] ||= { seen: 0, wrong: 0, right: 0, lastAt: '' };
    state.qStats[attempt.qid].seen += 1;
    state.qStats[attempt.qid].right += attempt.ok ? 1 : 0;
    state.qStats[attempt.qid].wrong += attempt.ok ? 0 : 1;
    state.qStats[attempt.qid].lastAt = new Date().toISOString();

    if (attempt.ok) {
      // remove from mistakes if exists
      const idx = state.mistakes.indexOf(attempt.qid);
      if (idx >= 0) state.mistakes.splice(idx, 1);
    } else {
      if (!state.mistakes.includes(attempt.qid)) state.mistakes.unshift(attempt.qid);
      state.mistakes = state.mistakes.slice(0, 300);
    }
  }

  function addXP(state, amount, reason) {
    const a = Math.max(0, Math.floor(Number(amount || 0)));
    state.xp += a;
    if (reason) {
      state.log.unshift({ at: new Date().toISOString(), type: 'xp', amount: a, reason: String(reason).slice(0, 64) });
      state.log = state.log.slice(0, 200);
    }
  }

  function evaluateStreak(state) {
    // streak increases when day solved >= plan
    const today = getISODate();
    const day = getOrCreateDay(state, today);
    const plan = state.profile.plan || 50;
    const isSuccess = day.solved >= plan;

    // already counted today
    if (state.streak.lastSuccessDate === today) return;
    if (!isSuccess) return;

    // Determine if yesterday was success
    const d = new Date(today + 'T00:00:00');
    d.setDate(d.getDate() - 1);
    const y = d.toISOString().slice(0, 10);
    const yDay = state.daily[y];
    const ySuccess = yDay && (yDay.solved || 0) >= plan;

    state.streak.current = ySuccess ? state.streak.current + 1 : 1;
    state.streak.best = Math.max(state.streak.best, state.streak.current);
    state.streak.lastSuccessDate = today;
  }

  const Storage = {};

  Storage.load = () => {
    const raw = safeGetItem(KEY);
    const parsed = raw ? safeParse(raw) : null;
    const base = defaultState();
    if (!parsed || typeof parsed !== 'object') return base;

    // merge shallow (safe)
    const s = { ...base, ...parsed };
    s.profile = normalizeProfile(parsed.profile || base.profile);
    s.daily = typeof parsed.daily === 'object' && parsed.daily ? parsed.daily : base.daily;
    s.qStats = typeof parsed.qStats === 'object' && parsed.qStats ? parsed.qStats : base.qStats;
    s.mistakes = Array.isArray(parsed.mistakes) ? parsed.mistakes : base.mistakes;
    s.bookmarks = Array.isArray(parsed.bookmarks) ? parsed.bookmarks : base.bookmarks;
    s.log = Array.isArray(parsed.log) ? parsed.log : base.log;
    s.streak = typeof parsed.streak === 'object' && parsed.streak ? { ...base.streak, ...parsed.streak } : base.streak;
    s.ui = typeof parsed.ui === 'object' && parsed.ui ? { ...base.ui, ...parsed.ui } : base.ui;
    s.xp = Number.isFinite(Number(parsed.xp)) ? Number(parsed.xp) : base.xp;
    return s;
  };

  Storage.save = (state) => {
    try {
      safeSetItem(KEY, JSON.stringify(state));
    } catch (e) {
      // if storage is full, keep minimal
      console.warn('save failed', e);
    }
  };

  Storage.reset = () => {
    safeRemoveItem(KEY);
  };

  Storage.updateProfile = (state, patch) => {
    state.profile = normalizeProfile({ ...state.profile, ...patch });
    return state.profile;
  };

  Storage.getToday = (state) => getOrCreateDay(state, getISODate());
  Storage.recordAttempt = (state, attempt) => recordAttempt(state, attempt);
  Storage.addXP = (state, amount, reason) => addXP(state, amount, reason);
  Storage.evaluateStreak = (state) => evaluateStreak(state);
  Storage.getISODate = () => getISODate();

  window.ENT_STORAGE = Storage;
})();

