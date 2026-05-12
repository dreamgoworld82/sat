// SPA router, view renderers, and event binding.

(function () {
  'use strict';

  const root = document.getElementById('app-root');
  let currentExamConfig = null; // remembers last exam settings
  let lastResult = null;        // remembers last result for drill action

  // ===== helpers =====
  function el(sel) { return document.querySelector(sel); }
  function on(ev, sel, fn) { document.addEventListener(ev, (e) => { const t = e.target.closest(sel); if (t) fn.call(t, e, t); }); }
  function escapeHtml(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function fmtDate(iso) { const d = new Date(iso); return d.toLocaleString(); }
  function shuffle(arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }

  // ===== routing =====
  function route(name, params) {
    switch (name) {
      case 'home': renderHome(); break;
      case 'section-chooser': renderSectionChooser(); break;
      case 'exam-config': renderExamConfig(params && params.section); break;
      case 'practice-config': renderPracticeConfig(); break;
      case 'exam': renderExam(params); break;
      case 'results': renderResults(params); break;
      case 'mistakes': renderMistakes(); break;
      case 'history': renderHistory(); break;
      default: renderHome();
    }
    updateNavBadge();
    window.scrollTo(0, 0);
  }

  function show(templateId, renderer) {
    const tpl = document.getElementById(templateId);
    if (!tpl) return;
    root.innerHTML = '';
    root.appendChild(tpl.content.cloneNode(true));
    if (renderer) renderer();
  }

  // ===== home =====
  function renderHome() {
    show('view-home', () => {
      const stats = el('#home-stats');
      const hist = SATStorage.get(SATStorage.STORAGE_KEYS.history, []);
      const mc = SATMistakes.totalMistakeCount();
      stats.innerHTML = '';
      const addStat = (l, v) => { stats.innerHTML += `<div class="stat"><div class="stat-label">${l}</div><div class="stat-value">${v}</div></div>`; };
      addStat('Total exams', hist.length);
      addStat('Mistakes bank', mc);
      if (hist[0]) addStat('Last total score', hist[0].total || '—');
    });
  }

  // ===== section chooser =====
  function renderSectionChooser() {
    show('view-section-chooser', () => {
      el('[data-count="math"]').textContent = questionsBySection('math').length + ' questions';
      el('[data-count="writing"]').textContent = questionsBySection('writing').length + ' questions';
      el('[data-count="reading"]').textContent = questionsBySection('reading').length + ' questions';
      on('click', '[data-section]', function () {
        const s = this.dataset.section;
        route('exam-config', { section: s });
      });
    });
  }

  // ===== exam config (both single section and full) =====
  function renderExamConfig(section) {
    show('view-exam-config', () => {
      const titleEl = el('[data-config-title]');
      const poolSize = section ? questionsBySection(section).length : ALL_QUESTIONS.length;
      titleEl.textContent = section ? 'Configure ' + capitalize(section) + ' Practice' : 'Configure Full Mock Exam';

      // adjust "all" chip text
      const allChip = el('[data-name="count"] [value="all"]');
      if (allChip) allChip.parentElement.querySelector('span').textContent = 'All (' + poolSize + ')';

      const form = el('#exam-config-form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        let count = fd.get('count');
        if (count === 'all') count = poolSize; else count = parseInt(count, 10);
        const timerOn = fd.get('timer') === 'on';
        const shuffleQ = fd.get('shuffle') === 'on';
        const shuffleChoices = fd.get('shuffleChoices') === 'on';

        let questions = [];
        if (section) {
          questions = questionsBySection(section).slice();
        } else {
          questions = ALL_QUESTIONS.slice();
        }
        if (shuffleQ) shuffle(questions);
        if (count < questions.length) questions = questions.slice(0, count);

        if (shuffleChoices) {
          questions = questions.map(q => {
            if (!q.choices || q.choices.length === 0) return q;
            const origAnswer = q.answer;
            const pairs = q.choices.map((c, i) => ({ letter: SATExam.LETTER_LABELS[i], text: c }));
            shuffle(pairs);
            const newChoices = pairs.map(p => p.text);
            const newAnswer = pairs.find(p => p.letter === origAnswer).letter;
            return Object.assign({}, q, { choices: newChoices, answer: newAnswer });
          });
        }

        const timePerQ = section === 'math' ? 95 : (section === 'writing' || section === 'reading' ? 71 : 83);
        const timeLimitMs = questions.length * timePerQ * 1000;

        route('exam', {
          questions,
          title: section ? capitalize(section) + ' Practice' : 'Full Mock Exam',
          timerOn,
          timeLimitMs,
          mode: section ? 'section' : 'full',
        });
      });
    });
  }

  // ===== practice config (mistakes) =====
  function renderPracticeConfig() {
    show('view-practice-config', () => {
      const pool = SATMistakes.selectForPractice(999, { section: 'all', includeMastered: true });
      const unmastered = pool.filter(s => !s.entry.mastered).length;
      el('#practice-pool-info').textContent = pool.length + ' questions in bank (' + unmastered + ' not mastered).';
      const form = el('#practice-config-form');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const cfg = SATPractice.build({
          count: parseInt(fd.get('count') || 5, 10),
          section: fd.get('section') || 'all',
          order: fd.get('order') || 'most-wrong',
          includeMastered: fd.get('includeMastered') === 'on',
          timerOn: true,
        });
        if (!cfg.ok) {
          alert(cfg.reason);
          return;
        }
        route('exam', {
          questions: cfg.questions,
          title: cfg.title,
          timerOn: cfg.timerOn,
          timeLimitMs: cfg.timeLimitMs,
          mode: cfg.mode,
        });
      });
    });
  }

  // ===== exam runner =====
  function renderExam(params) {
    if (!SATExam.init(params, (results) => {
      lastResult = results;
      route('results', results);
    })) { alert('No questions loaded.'); return; }

    show('view-exam', () => {
      // Bind header
      el('[data-exam-title]').textContent = params.title;
      el('[data-progress]').textContent = '1 / ' + params.questions.length;

      // Timer
      const timerEl = el('[data-timer]');
      if (params.timerOn && params.timeLimitMs > 0) {
        timerEl.hidden = false;
        SATExam.startTimer(timerEl);
      } else {
        timerEl.hidden = true;
      }

      // Render first question
      SATExam.refresh();

      // Nav buttons
      on('click', '[data-action="prev"]', () => {
        SATExam.prev();
        SATExam.refresh();
        updateBtnStates();
      });
      on('click', '[data-action="next"]', () => {
        SATExam.next();
        SATExam.refresh();
        updateBtnStates();
      });
      on('click', '[data-action="flag"]', (e, t) => {
        SATExam.toggleFlag();
        t.classList.toggle('flagged');
        t.textContent = SATExam.isFlagged() ? '⚑ Flagged' : '⚑ Flag';
        SATExam.updateNavStyles();
      });
      on('click', '[data-action="submit"]', () => {
        if (SATExam.submit()) {}
      });
      on('click', '[data-action="exit-exam"]', () => {
        if (SATExam.exit()) route('home');
      });
      updateBtnStates();
    });
  }

  function updateBtnStates() {
    const prevBtn = el('[data-action="prev"]');
    const nextBtn = el('[data-action="next"]');
    if (prevBtn) prevBtn.disabled = SATExam.getIndex() === 0;
    if (nextBtn) nextBtn.disabled = SATExam.getIndex() >= SATExam.getTotal() - 1;
  }

  // ===== results =====
  function renderResults(results) {
    show('view-results', () => {
      const sb = el('[data-score-board]');
      const s = results.scoring;
      let html = '';

      // When it's a full exam, show total prominently
      if (s.total) {
        html += `<div class="score-cell total"><h3>Total Score</h3><div class="score-num">${s.total}</div><div class="score-raw">Math ${s.totalMath} · R&W ${s.totalRW}</div></div>`;
      }
      // Math cell
      html += `<div class="score-cell"><h3>Math</h3><div class="score-num">${s.math.scaled}</div><div class="score-raw">${s.math.raw} / ${s.math.total} correct</div></div>`;
      // Writing cell
      html += `<div class="score-cell"><h3>Writing</h3><div class="score-num">${s.writing.scaled}</div><div class="score-raw">${s.writing.raw} / ${s.writing.total} correct</div></div>`;
      // Reading cell
      html += `<div class="score-cell"><h3>Reading</h3><div class="score-num">${s.reading.scaled}</div><div class="score-raw">${s.reading.raw} / ${s.reading.total} correct</div></div>`;

      sb.innerHTML = html;

      // Review list
      const list = el('[data-review-list]');
      list.innerHTML = '';
      results.questions.forEach((q, i) => {
        const a = results.answers[i];
        const correct = a !== null && String(a).trim().toUpperCase() === String(q.answer).trim().toUpperCase();
        const skipped = a === null;
        const cls = skipped ? 'skipped' : (correct ? 'correct' : 'wrong');
        const verdict = skipped ? 'Skipped' : (correct ? 'Correct' : 'Wrong');

        const item = document.createElement('div');
        item.className = 'review-item ' + cls;
        let body = '';
        body += `<div class="review-head">
          <span><span class="tag">${capitalize(q.section)}</span> #${i + 1}</span>
          <span class="verdict ${cls}">${verdict}</span>
        </div>`;
        if (q.passage) body += `<div class="review-passage">${escapeHtml(q.passage)}</div>`;
        body += `<div class="review-stem">${escapeHtml(q.question)}</div>`;
        if (q.choices) {
          q.choices.forEach((c, ci) => {
            const letter = SATExam.LETTER_LABELS[ci];
            const isCorrect = letter === q.answer;
            const isChosen = a === letter;
            let mark = '';
            if (isCorrect) mark = ' ✓';
            else if (isChosen && !isCorrect) mark = ' ✗';
            body += `<div class="review-answer" style="opacity:${isCorrect||isChosen?1:0.7}"><span class="label">${letter}.</span>${escapeHtml(c)}${mark}</div>`;
          });
        } else {
          body += `<div class="review-answer"><span class="label">Your answer:</span>${escapeHtml(a || '(skipped)')}</div>`;
          body += `<div class="review-answer"><span class="label">Correct answer:</span>${escapeHtml(q.answer)}</div>`;
        }
        body += `<div class="review-explain">${escapeHtml(q.explanation)}</div>`;
        item.innerHTML = body;
        list.appendChild(item);
      });

      on('click', '[data-action="drill-mistakes"]', () => {
        route('practice-config');
      });
    });
  }

  // ===== mistakes =====
  function renderMistakes() {
    show('view-mistakes', () => {
      refreshMistakeList();

      on('change', '[name="m-section"]', refreshMistakeList);
      on('change', '[name="m-mastered"]', refreshMistakeList);
      on('click', '[data-action="drill-filtered"]', () => {
        const sec = document.querySelector('[name="m-section"]:checked')?.value || 'all';
        const hideMastered = document.querySelector('[name="m-mastered"]')?.checked;
        const pool = SATMistakes.selectForPractice(999, { section: sec, order: 'most-wrong', includeMastered: !hideMastered });
        if (pool.length === 0) { alert('No matching mistakes.'); return; }
        route('exam', {
          questions: pool.map(s => s.q),
          title: 'Drill: ' + (sec === 'all' ? 'All' : capitalize(sec)),
          timerOn: true,
          timeLimitMs: pool.length * 83 * 1000,
          mode: 'mistake_drill',
        });
      });
      on('click', '[data-action="clear-mistakes"]', () => {
        if (!confirm('Clear your entire mistake bank?')) return;
        SATMistakes.clear();
        refreshMistakeList();
        updateNavBadge();
      });
    });
  }

  function refreshMistakeList() {
    const sec = document.querySelector('[name="m-section"]:checked')?.value || 'all';
    const hideMastered = document.querySelector('[name="m-mastered"]')?.checked;
    const list = el('[data-mistake-list]');
    const m = SATMistakes.getAll();
    let hasAny = false;
    list.innerHTML = '';

    for (const [id, entry] of Object.entries(m)) {
      if (hideMastered && entry.mastered) continue;
      const q = questionById(id);
      if (!q) continue;
      if (sec !== 'all' && q.section !== sec) continue;
      hasAny = true;

      const item = document.createElement('div');
      item.className = 'mistake-item';
      const masteredTag = entry.mastered ? '<span class="mastered">✓ Mastered</span>' : '';
      const snippet = (q.passage ? '[Passage] ' : '') + q.question.slice(0, 140) + (q.question.length > 140 ? '…' : '');
      item.innerHTML = `
        <div class="mistake-head">
          <div class="meta">
            <span class="tag">${capitalize(q.section)}</span>
            <span class="tag">${capitalize(q.topic)}</span>
            <span class="wrong-count">✗ ${entry.wrongCount}x</span>
            ${masteredTag}
          </div>
        </div>
        <div class="mistake-stem">${escapeHtml(snippet)}</div>
      `;
      list.appendChild(item);
    }

    if (!hasAny) {
      list.innerHTML = '<div class="empty">No mistakes match the current filter.</div>';
    }
  }

  // ===== history =====
  function renderHistory() {
    show('view-history', () => {
      const list = el('[data-history-list]');
      const hist = SATStorage.get(SATStorage.STORAGE_KEYS.history, []);
      list.innerHTML = '';
      if (hist.length === 0) {
        list.innerHTML = '<div class="empty">No exams taken yet.</div>';
        return;
      }
      hist.forEach(h => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
          <div><div class="what">${escapeHtml(h.title)}</div><div class="when">${fmtDate(h.date)}</div></div>
          <div class="score">${h.total || '—'}</div>
        `;
        list.appendChild(div);
      });

      on('click', '[data-action="clear-history"]', () => {
        if (confirm('Clear exam history?')) {
          SATStorage.set(SATStorage.STORAGE_KEYS.history, []);
          renderHistory();
        }
      });
    });
  }

  // ===== nav badge =====
  function updateNavBadge() {
    const b = el('#nav-mistake-count');
    if (b) b.textContent = String(SATMistakes.totalMistakeCount());
  }

  function capitalize(s) {
    return String(s).replace(/^./, c => c.toUpperCase());
  }

  // ===== global nav bindings =====
  on('click', '[data-route]', function () {
    route(this.dataset.route);
  });
  on('click', '[data-back]', function () {
    // simple back: go home
    route('home');
  });

  // ===== home action cards =====
  on('click', '[data-action="start-full"]', () => {
    // full exam = all questions from all sections
    route('exam-config', { section: null });
  });
  on('click', '[data-action="start-section"]', () => {
    route('section-chooser');
  });
  on('click', '[data-action="start-mistakes"]', () => {
    route('practice-config');
  });

  // ===== init =====
  route('home');

})();
