/* global window, document */
(function () {
  'use strict';

  const UI = window.ENT_UI;
  const DATA = window.ENT_DATA;
  const CareerData = window.ENT_CAREER_DATA;

  const Career = {};
  let app = null;

  function subjectAccuracyList(state) {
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
      if (seen > 0) out.push({ ...s, acc: right / seen, seen });
    }
    out.sort((a, b) => b.acc - a.acc);
    return out;
  }

  function renderStrengths(state) {
    const el = UI.$('#career-strengths');
    if (!el) return;
    const list = subjectAccuracyList(state).slice(0, 4);
    if (!list.length) {
      el.innerHTML = `<span class="muted xs">Пока нет данных. Реши 20–30 вопросов, и здесь появятся сильные предметы.</span>`;
      return;
    }
    el.innerHTML = list
      .map((s) => `<span class="chip2">${UI.escapeHTML(s.icon)} ${UI.escapeHTML(s.short)} • ${Math.round(s.acc * 100)}%</span>`)
      .join('');
  }

  function renderMajors(state) {
    const el = UI.$('#career-majors');
    if (!el) return;
    const strengths = subjectAccuracyList(state).slice(0, 3).map((s) => s.code);
    const interests = Array.isArray(state.profile?.interests) ? state.profile.interests : [];

    // Score majors by strengths + interests
    const scored = CareerData.MAJORS.map((m) => {
      const byStrength = m.subjects.reduce((sum, code) => sum + (strengths.includes(code) ? 2 : 0), 0);
      const byInterest = interests.includes(m.code) ? 2 : 0;
      const base = m.code === 'it' ? 1 : 0; // slight tie-break
      return { m, score: byStrength + byInterest + base };
    }).sort((a, b) => b.score - a.score);

    const best = scored.slice(0, 4).map((x) => x.m);
    el.innerHTML = best
      .map((m) => {
        const subjects = m.subjects
          .map((c) => DATA.SUBJECTS.find((s) => s.code === c))
          .filter(Boolean)
          .map((s) => `${s.icon} ${s.short}`)
          .join(' • ');
        return `
          <div class="major">
            <div class="major-title">${UI.escapeHTML(m.name)}</div>
            <div class="muted xs" style="margin-top:6px">${UI.escapeHTML(m.why)}</div>
            <div class="muted xs" style="margin-top:8px"><b>Профиль:</b> ${UI.escapeHTML(subjects || '—')}</div>
            <div class="muted xs" style="margin-top:6px"><b>Профессии:</b> ${UI.escapeHTML(m.careers.join(', '))}</div>
            <div class="row right" style="margin-top:10px">
              <button class="btn tiny ghost" data-pick-major="${UI.escapeHTML(m.code)}">Выбрать</button>
            </div>
          </div>
        `;
      })
      .join('');

    UI.$$('#career-majors [data-pick-major]').forEach((b) => {
      b.addEventListener('click', () => {
        const code = b.getAttribute('data-pick-major');
        if (!code) return;
        app.state.profile ||= {};
        app.state.profile.chosenMajor = code;
        app.persistAndRefresh();
        UI.toast('Сохранено', 'Направление добавлено в профиль.', 'success');
        renderUnis(app.state);
      });
    });
  }

  function fillFilters() {
    const citySel = UI.$('#uni-city');
    const fieldSel = UI.$('#uni-field');
    if (!citySel || !fieldSel) return;

    // cities
    const cities = CareerData.CITIES;
    citySel.innerHTML =
      `<option value="any" selected>Любой город</option>` +
      cities.map((c) => `<option value="${UI.escapeHTML(c)}">${UI.escapeHTML(c)}</option>`).join('');

    // fields
    fieldSel.innerHTML =
      `<option value="any" selected>Любое направление</option>` +
      CareerData.MAJORS.map((m) => `<option value="${UI.escapeHTML(m.code)}">${UI.escapeHTML(m.name)}</option>`).join('');
  }

  function renderUnis(state) {
    const list = UI.$('#uni-list');
    if (!list) return;

    const city = UI.$('#uni-city')?.value || 'any';
    const field = UI.$('#uni-field')?.value || 'any';
    const minScore = Number(UI.$('#uni-minscore')?.value || 0);

    const chosen = state.profile?.chosenMajor || '';

    const filtered = CareerData.UNIS.filter((u) => {
      if (city !== 'any' && u.city !== city) return false;
      if (field !== 'any' && !u.fields.includes(field)) return false;
      if (Number(u.minScore || 0) < minScore) return false;
      return true;
    }).sort((a, b) => Number(a.minScore) - Number(b.minScore));

    if (!filtered.length) {
      list.innerHTML = `<div class="muted xs">По фильтрам ничего не найдено. Попробуй другой город/порог.</div>`;
      return;
    }

    list.innerHTML = filtered
      .map((u) => {
        const matchesChosen = chosen && u.fields.includes(chosen);
        const fields = u.fields
          .map((c) => CareerData.MAJORS.find((m) => m.code === c)?.name)
          .filter(Boolean)
          .join(' • ');
        return `
          <div class="uni">
            <div>
              <div class="uni-name">${matchesChosen ? '⭐ ' : ''}${UI.escapeHTML(u.name)}</div>
              <div class="muted xs uni-meta">${UI.escapeHTML(u.city)} • ${UI.escapeHTML(fields || '—')}</div>
              <div class="muted xs" style="margin-top:6px">${UI.escapeHTML(u.note)}</div>
            </div>
            <div style="text-align:right">
              <div class="uni-score">Порог: ${UI.escapeHTML(String(u.minScore))}</div>
              <div class="muted xs">Грант: ${UI.escapeHTML(u.grantChance)}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function openMiniTest() {
    // Simple interest picker: select 2 directions you like.
    const picked = new Set(Array.isArray(app.state.profile?.interests) ? app.state.profile.interests : []);
    app.state.ui ||= {};
    app.state.ui.modalMode = 'interest';
    const overlay = UI.$('#modal-overlay');
    const title = UI.$('#modal-title');
    if (!overlay || !title) return;

    title.textContent = 'Мини‑опрос: интересы';
    const body = overlay.querySelector('.modal-body');
    if (!body) return;

    const html = `
      <h2 id="modal-title">Мини‑опрос: интересы</h2>
      <p class="muted">Выбери 1–2 направления, которые тебе нравятся. Это поможет в рекомендациях.</p>
      <div class="chips" id="interest-chips">
        ${CareerData.MAJORS.map((m) => {
          const active = picked.has(m.code) ? 'style="border-color: rgba(59,130,246,.65); background: rgba(59,130,246,.14)"' : '';
          return `<button class="chip2" ${active} data-interest="${UI.escapeHTML(m.code)}">${UI.escapeHTML(m.name)}</button>`;
        }).join('')}
      </div>
      <div class="modal-actions">
        <button class="btn ghost" id="interest-cancel">Отмена</button>
        <button class="btn primary" id="interest-save">Сохранить</button>
      </div>
    `;

    // Replace only the inside (we already have setup layout, keep head)
    // Find last actions from setup and swap (simple approach: overwrite body content)
    body.innerHTML = html;
    UI.modal.open();

    UI.$$('#interest-chips [data-interest]').forEach((b) => {
      b.addEventListener('click', () => {
        const code = b.getAttribute('data-interest');
        if (!code) return;
        if (picked.has(code)) picked.delete(code);
        else {
          if (picked.size >= 2) {
            UI.toast('Лимит', 'Можно выбрать максимум 2 направления.', 'warn');
            return;
          }
          picked.add(code);
        }
        // rerender style
        b.style.borderColor = picked.has(code) ? 'rgba(59,130,246,.65)' : 'rgba(148,163,184,.18)';
        b.style.background = picked.has(code) ? 'rgba(59,130,246,.14)' : 'rgba(2,6,23,.18)';
      });
    });

    UI.on(UI.$('#interest-cancel'), 'click', () => {
      UI.modal.close();
      app.state.ui.modalMode = 'setup';
      app.renderAll(); // restore setup body via app (it will re-bind)
      UI.toast('Отменено', 'Интересы не изменены.', 'warn');
    });

    UI.on(UI.$('#interest-save'), 'click', () => {
      app.state.profile ||= {};
      app.state.profile.interests = Array.from(picked);
      app.state.ui.modalMode = 'setup';
      app.persistAndRefresh();
      UI.modal.close();
      app.renderAll();
      UI.toast('Сохранено', 'Интересы учтены в рекомендациях.', 'success');
    });
  }

  Career.init = (appApi) => {
    app = appApi;
    fillFilters();
    renderUnis(app.state);

    UI.on(UI.$('#uni-city'), 'change', () => renderUnis(app.state));
    UI.on(UI.$('#uni-field'), 'change', () => renderUnis(app.state));
    UI.on(UI.$('#uni-minscore'), 'change', () => renderUnis(app.state));

    UI.on(UI.$('#career-recommend'), 'click', () => {
      renderStrengths(app.state);
      renderMajors(app.state);
      renderUnis(app.state);
      UI.toast('Готово', 'Рекомендации обновлены по твоему прогрессу.', 'success');
    });
    UI.on(UI.$('#career-take-test'), 'click', () => openMiniTest());
  };

  Career.render = (state) => {
    renderStrengths(state);
    renderMajors(state);
    renderUnis(state);
  };

  window.ENT_CAREER = Career;
})();

