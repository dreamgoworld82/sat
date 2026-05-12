// Exam runner state machine and rendering logic.
// Handles question selection, timer, navigation, and final scoring.

const SATExam = (function () {
  let state = null; // { questions, answers, flags, currentIndex, mode, title, timerOn, startTime, timerId }
  let onDone = null;

  const LETTER_LABELS = ['A', 'B', 'C', 'D'];

  function init(config, callback) {
    const cfg = config || {};
    const pool = cfg.questions || [];
    if (pool.length === 0) return false;

    state = {
      questions: pool,
      answers: new Array(pool.length).fill(null),
      flags: new Set(),
      currentIndex: 0,
      mode: cfg.mode || 'section',
      title: cfg.title || 'Exam',
      timerOn: cfg.timerOn !== false,
      sectionMeta: cfg.sectionMeta || {},
      startTime: Date.now(),
      timeLimitMs: cfg.timeLimitMs || 0,
      timeLeftMs: cfg.timeLimitMs || 0,
      timerId: null,
    };
    onDone = callback;
    return true;
  }

  function _fmtSec(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return m + ':' + s;
  }

  function startTimer(el) {
    if (!state || !state.timerOn || state.timerId) return;
    state.timeLeftMs = state.timeLimitMs;
    state.timerId = setInterval(() => {
      const elapsed = Date.now() - state.startTime;
      state.timeLeftMs = Math.max(0, state.timeLimitMs - elapsed);
      el.textContent = _fmtSec(state.timeLeftMs);
      el.removeAttribute('hidden');
      if (state.timeLeftMs < 300000) el.classList.add('warning');
      if (state.timeLeftMs < 60000) el.classList.add('danger');
      if (state.timeLeftMs <= 0) {
        _forceSubmit();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state && state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function _forceSubmit() {
    stopTimer();
    if (onDone) onDone(_collectResults());
  }

  function _collectResults() {
    const results = {
      questions: state.questions,
      answers: state.answers.slice(),
      flags: Array.from(state.flags),
      mode: state.mode,
      title: state.title,
      elapsedMs: Date.now() - state.startTime,
      scoring: {}
    };
    // Compute per-section breakdown
    const secs = { math: [], writing: [], reading: [] };
    state.questions.forEach((q, i) => {
      if (secs[q.section]) secs[q.section].push({ q, idx: i });
    });

    // Raw correct counts
    function countCorrect(entries) {
      return entries.filter(({ idx }) => {
        const a = state.answers[idx];
        if (a === null) return false;
        return String(a).trim().toUpperCase() === String(state.questions[idx].answer).trim().toUpperCase();
      }).length;
    }

    const mathRaw = countCorrect(secs.math);
    const mathTot = secs.math.length;
    const writingRaw = countCorrect(secs.writing);
    const writingTot = secs.writing.length;
    const readingRaw = countCorrect(secs.reading);
    const readingTot = secs.reading.length;

    const mathScore = SATScoring.rawToScaled('math', mathRaw, mathTot);
    const writingScore = SATScoring.rawToScaled('writing', writingRaw, writingTot);
    const readingScore = SATScoring.rawToScaled('reading', readingRaw, readingTot);

    // Full mock: combine rw. Single section: show only that section.
    results.scoring = {
      math: { raw: mathRaw, total: mathTot, scaled: mathScore.scaled },
      writing: { raw: writingRaw, total: writingTot, scaled: writingScore.scaled },
      reading: { raw: readingRaw, total: readingTot, scaled: readingScore.scaled },
    };

    // full score
    if (mathTot > 0 && writingTot > 0 && readingTot > 0) {
      const t = SATScoring.totalScaled(mathRaw, mathTot, writingRaw + readingRaw, writingTot + readingTot);
      results.scoring.total = t.total;
      results.scoring.totalMath = t.math;
      results.scoring.totalRW = t.rw;
    }

    // Mark mistakes
    state.questions.forEach((q, i) => {
      const a = state.answers[i];
      if (a === null) {
        // count as wrong for mastery tracking
        SATMistakes.recordWrong(q.id);
        return;
      }
      const correct = String(a).trim().toUpperCase() === String(q.answer).trim().toUpperCase();
      if (!correct) {
        SATMistakes.recordWrong(q.id);
      } else {
        // If this question was previously in mistake bank, record correct towards mastery
        if (SATMistakes.getEntry(q.id)) {
          SATMistakes.recordCorrect(q.id);
        }
      }
    });

    // Persist exam record
    const history = SATStorage.get(SATStorage.STORAGE_KEYS.history, []);
    history.unshift({
      date: new Date().toISOString(),
      title: state.title,
      total: results.scoring.total,
      mathScaled: results.scoring.math.scaled,
      writingScaled: results.scoring.writing.scaled,
      readingScaled: results.scoring.reading.scaled,
      mathRaw: results.scoring.math.raw + '/' + results.scoring.math.total,
      writingRaw: results.scoring.writing.raw + '/' + results.scoring.writing.total,
      readingRaw: results.scoring.reading.raw + '/' + results.scoring.reading.total,
      answered: state.answers.filter(a => a !== null).length,
      totalQ: state.questions.length,
    });
    SATStorage.set(SATStorage.STORAGE_KEYS.history, history);

    return results;
  }

  function getCurrentQuestion() {
    return state.questions[state.currentIndex];
  }

  function getIndex() { return state ? state.currentIndex : 0; }
  function getTotal() { return state ? state.questions.length : 0; }
  function isFlagged(i) { return state && state.flags.has(i); }

  function go(i) {
    if (!state || i < 0 || i >= state.questions.length) return;
    state.currentIndex = i;
  }

  function prev() { go(getIndex() - 1); }
  function next() { go(getIndex() + 1); }

  function toggleFlag(i) {
    if (!state) return;
    const idx = i !== undefined ? i : state.currentIndex;
    if (state.flags.has(idx)) state.flags.delete(idx); else state.flags.add(idx);
  }

  function setAnswer(val) {
    if (!state) return;
    state.answers[state.currentIndex] = val;
  }

  function getAnswer(i) {
    if (!state) return null;
    return state.answers[i !== undefined ? i : state.currentIndex];
  }

  function submit() {
    const unanswer = state.answers.filter(a => a === null).length;
    const ok = unanswer === 0 ? true : confirm('You have ' + unanswer + ' unanswered question(s). Submit anyway?');
    if (!ok) return false;
    _forceSubmit();
    return true;
  }

  function exit() {
    if (!state) return true;
    if (confirm('Exit this exam? Your progress will not be saved.')) {
      stopTimer();
      state = null;
      onDone = null;
      return true;
    }
    return false;
  }

  // Renderer: build HTML for current question inside the .qcard element
  function renderQcard(container) {
    if (!state) return;
    const q = getCurrentQuestion();
    const answered = getAnswer();
    const html = document.createElement('div');

    if (q.passage) {
      const p = document.createElement('div');
      p.className = 'qpassage';
      p.textContent = q.passage;
      html.appendChild(p);
    }

    const stem = document.createElement('div');
    stem.className = 'qstem';
    stem.textContent = q.question;
    html.appendChild(stem);

    if (q.type === 'multiple_choice' && q.choices) {
      const choices = document.createElement('div');
      choices.className = 'qchoices';
      q.choices.forEach((text, ci) => {
        const label = document.createElement('label');
        label.className = 'qchoice';
        if (answered === LETTER_LABELS[ci]) label.classList.add('selected');
        label.innerHTML = `
          <input type="radio" name="qchoice" value="${LETTER_LABELS[ci]}" ${answered === LETTER_LABELS[ci] ? 'checked' : ''}>
          <span class="qchoice-letter">${LETTER_LABELS[ci]}</span>
          <span class="qchoice-text">${escapeHtml(text)}</span>
        `;
        label.querySelector('input').addEventListener('change', () => {
          setAnswer(LETTER_LABELS[ci]);
          updateNavStyles();
          // visual update
          choices.querySelectorAll('.qchoice').forEach(l => l.classList.remove('selected'));
          label.classList.add('selected');
        });
        choices.appendChild(label);
      });
      html.appendChild(choices);
    } else if (q.type === 'grid_in') {
      const div = document.createElement('div');
      div.className = 'qgridin';
      div.innerHTML = `
        <input type="text" inputmode="decimal" placeholder="Your answer" value="${answered || ''}">
        <span class="muted small">Enter a positive number or fraction (e.g., 3/4)</span>
      `;
      div.querySelector('input').addEventListener('input', (e) => {
        setAnswer(e.target.value.trim());
        updateNavStyles();
      });
      html.appendChild(div);
    }

    container.innerHTML = '';
    container.appendChild(html);
  }

  function updateNav(navEl) {
    if (!state) return;
    navEl.innerHTML = '';
    for (let i = 0; i < state.questions.length; i++) {
      const btn = document.createElement('button');
      btn.className = 'qnav-btn';
      btn.textContent = String(i + 1);
      if (i === state.currentIndex) btn.classList.add('active');
      if (state.answers[i] !== null) btn.classList.add('answered');
      if (state.flags.has(i)) btn.classList.add('flagged');
      btn.addEventListener('click', () => { go(i); refresh(); });
      navEl.appendChild(btn);
    }
  }

  function updateNavStyles() {
    const nav = document.querySelector('[data-qnav]');
    if (!nav || !state) return;
    const btns = nav.querySelectorAll('.qnav-btn');
    btns.forEach((btn, i) => {
      btn.classList.toggle('active', i === state.currentIndex);
      btn.classList.toggle('answered', state.answers[i] !== null);
      btn.classList.toggle('flagged', state.flags.has(i));
    });
  }

  function refresh() {
    const container = document.querySelector('[data-qcard]');
    if (container) renderQcard(container);
    const nav = document.querySelector('[data-qnav]');
    if (nav) updateNav(nav);
    const prog = document.querySelector('[data-progress]');
    if (prog) prog.textContent = (state.currentIndex + 1) + ' / ' + state.questions.length;
    const title = document.querySelector('[data-exam-title]');
    if (title) title.textContent = state.title;
    const flagBtn = document.querySelector('[data-action="flag"]');
    if (flagBtn) {
      flagBtn.classList.toggle('flagged', state.flags.has(state.currentIndex));
      flagBtn.textContent = state.flags.has(state.currentIndex) ? '⚑ Flagged' : '⚑ Flag';
    }
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  return {
    init, startTimer, stopTimer,
    getCurrentQuestion, getIndex, getTotal,
    go, prev, next,
    toggleFlag, isFlagged,
    setAnswer, getAnswer,
    submit, exit,
    renderQcard, updateNav, refresh,
    LETTER_LABELS
  };
})();

window.SATExam = SATExam;
