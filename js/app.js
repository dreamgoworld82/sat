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
      addStat('考试次数', hist.length);
      addStat('错题数量', mc);
      if (hist[0]) addStat('上次总分', hist[0].total || '—');
    });
  }

  // ===== section chooser =====
  function renderSectionChooser() {
    show('view-section-chooser', () => {
      el('[data-count="math"]').textContent = questionsBySection('math').length + ' 题';
      el('[data-count="writing"]').textContent = questionsBySection('writing').length + ' 题';
      el('[data-count="reading"]').textContent = questionsBySection('reading').length + ' 题';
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
      titleEl.textContent = section ? '配置' + sectionName(section) + '练习' : '配置全真模拟';

      // adjust "all" chip text
      const allChip = el('[data-name="count"] [value="all"]');
      if (allChip) allChip.parentElement.querySelector('span').textContent = '全部 (' + poolSize + ')';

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
          title: section ? sectionName(section) + '练习' : '全真模拟',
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
      el('#practice-pool-info').textContent = '错题库共 ' + pool.length + ' 题（' + unmastered + ' 题未掌握）';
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
    })) { alert('没有加载题目。'); return; }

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
        t.textContent = SATExam.isFlagged() ? '⚑ 已标记' : '⚑ 标记';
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
        html += `<div class="score-cell total"><h3>总分</h3><div class="score-num">${s.total}</div><div class="score-raw">数学 ${s.totalMath} · 阅读语法 ${s.totalRW}</div></div>`;
      }
      // Math cell
      html += `<div class="score-cell"><h3>数学</h3><div class="score-num">${s.math.scaled}</div><div class="score-raw">${s.math.raw} / ${s.math.total} 正确</div></div>`;
      // Writing cell
      html += `<div class="score-cell"><h3>语法</h3><div class="score-num">${s.writing.scaled}</div><div class="score-raw">${s.writing.raw} / ${s.writing.total} 正确</div></div>`;
      // Reading cell
      html += `<div class="score-cell"><h3>阅读</h3><div class="score-num">${s.reading.scaled}</div><div class="score-raw">${s.reading.raw} / ${s.reading.total} 正确</div></div>`;

      sb.innerHTML = html;

      // Review list
      const list = el('[data-review-list]');
      list.innerHTML = '';
      results.questions.forEach((q, i) => {
        const a = results.answers[i];
        const correct = a !== null && String(a).trim().toUpperCase() === String(q.answer).trim().toUpperCase();
        const skipped = a === null;
        const cls = skipped ? 'skipped' : (correct ? 'correct' : 'wrong');
        const verdict = skipped ? '未作答' : (correct ? '正确' : '错误');

        const item = document.createElement('div');
        item.className = 'review-item ' + cls;
        let body = '';
        body += `<div class="review-head">
          <span><span class="tag">${sectionName(q.section)}</span> #${i + 1}</span>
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
          body += `<div class="review-answer"><span class="label">你的答案：</span>${escapeHtml(a || '（未作答）')}</div>`;
          body += `<div class="review-answer"><span class="label">正确答案：</span>${escapeHtml(q.answer)}</div>`;
        }
        body += `<div class="review-explain">${escapeHtml(q.explanation)}</div>`;
        // Add reason tagging for wrong/skipped questions
        if (!correct) {
          const entry = SATMistakes.getEntry(q.id);
          const reasons = entry?.reasons || [];
          const lastReason = reasons.length > 0 ? reasons[reasons.length - 1].reason : null;
          const reasonTags = lastReason ? `<span class="reason-tag">${escapeHtml(lastReason)}</span>` : '';
          body += `<div style="margin-top:10px">
            <button class="btn btn-reason" data-reason-for="${q.id}" data-qidx="${i}">标注原因</button>
            ${reasonTags}
          </div>`;
        }
        item.innerHTML = body;
        list.appendChild(item);
      });

      on('click', '[data-action="drill-mistakes"]', () => {
        route('practice-config');
      });
      on('click', '[data-reason-for]', (e, t) => {
        const qid = t.dataset.reasonFor;
        const qidx = parseInt(t.dataset.qidx, 10);
        openReasonPicker(qid, qidx + 1, () => {
          // Refresh just this item's reason tag
          route('results', results);
        });
      });
    });
  }

  // ===== reason picker =====
  function openReasonPicker(qid, qnum, onDone) {
    const overlay = document.createElement('div');
    overlay.className = 'reason-overlay';
    overlay.innerHTML = `
      <div class="reason-dialog">
        <h3>标注错误原因</h3>
        <p class="muted small">请选择题号 #${qnum} 的错误原因，方便后续针对性复习。</p>
        <div class="reason-options">
          ${SATMistakes.COMMON_REASONS.map(r => `<div class="reason-option" data-reason="${escapeHtml(r)}">${escapeHtml(r)}</div>
          `).join('')}
        </div>
        <div class="action-row">
          <button class="btn" data-action="reason-skip">跳过</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="reason-skip"]') || e.target === overlay) {
        overlay.remove();
      }
      const opt = e.target.closest('[data-reason]');
      if (opt) {
        SATMistakes.addReason(qid, opt.dataset.reason);
        overlay.remove();
        if (onDone) onDone();
      }
    });
  }

  // ===== mistakes =====
  function renderMistakes() {
    show('view-mistakes', () => {
      renderAnalysisPanel();
      renderReasonFilters();
      refreshMistakeList();

      on('change', '[name="m-section"]', refreshMistakeList);
      on('change', '[name="m-mastered"]', refreshMistakeList);
      on('change', '[name="m-reason"]', refreshMistakeList);
      on('click', '[data-action="drill-filtered"]', () => {
        const sec = document.querySelector('[name="m-section"]:checked')?.value || 'all';
        const reason = document.querySelector('[name="m-reason"]:checked')?.value || null;
        const hideMastered = document.querySelector('[name="m-mastered"]')?.checked;
        const pool = SATMistakes.selectForPractice(999, { section: sec, order: 'most-wrong', includeMastered: !hideMastered, reason: reason === 'all' ? null : reason });
        if (pool.length === 0) { alert('没有匹配的错题。'); return; }
        route('exam', {
          questions: pool.map(s => s.q),
          title: '练习：' + (sec === 'all' ? '全部' : sectionName(sec)),
          timerOn: true,
          timeLimitMs: pool.length * 83 * 1000,
          mode: 'mistake_drill',
        });
      });
      on('click', '[data-action="clear-mistakes"]', () => {
        if (!confirm('确定清空全部错题库吗？')) return;
        SATMistakes.clear();
        refreshMistakeList();
        updateNavBadge();
        renderAnalysisPanel();
        renderReasonFilters();
      });
    });
  }

  function renderAnalysisPanel() {
    const panel = el('[data-analysis-panel]');
    if (!panel) return;
    const reasonStats = SATMistakes.getReasonStats();
    const topicStats = SATMistakes.getTopicStats();
    let html = '';
    if (reasonStats.length > 0) {
      const maxCount = reasonStats[0][1];
      html += '<div class="analysis-section"><h4>错误原因分析</h4>';
      reasonStats.forEach(([reason, count]) => {
        const pct = Math.round((count / maxCount) * 100);
        const fillClass = pct >= 80 ? 'danger' : (pct >= 50 ? 'warn' : '');
        html += `<div class="reason-bar">
          <div class="reason-bar-label">${escapeHtml(reason)}</div>
          <div class="reason-bar-track"><div class="reason-bar-fill ${fillClass}" style="width:${pct}%"></div></div>
          <div class="reason-bar-count">${count}</div>
        </div>`;
      });
      html += '</div>';
    }
    if (topicStats.length > 0) {
      const maxCount = topicStats[0][1].count;
      html += '<div class="analysis-section"><h4>薄弱知识点</h4>';
      topicStats.slice(0, 6).forEach(([label, info]) => {
        const pct = Math.round((info.count / maxCount) * 100);
        html += `<div class="reason-bar">
          <div class="reason-bar-label">${escapeHtml(label)}</div>
          <div class="reason-bar-track"><div class="reason-bar-fill" style="width:${pct}%"></div></div>
          <div class="reason-bar-count">${info.count}</div>
        </div>`;
      });
      html += '</div>';
    }
    if (!html) {
      html = '<div class="empty" style="padding:20px">暂无错题数据，做完题后会自动生成分析。</div>';
    }
    panel.innerHTML = html;
  }

  function renderReasonFilters() {
    const container = el('[data-reason-filter]');
    if (!container) return;
    const stats = SATMistakes.getReasonStats();
    let html = '<label class="chip"><input type="radio" name="m-reason" value="all" checked><span>全部原因</span></label>';
    stats.forEach(([reason]) => {
      html += `<label class="chip"><input type="radio" name="m-reason" value="${escapeHtml(reason)}"><span>${escapeHtml(reason)}</span></label>`;
    });
    container.innerHTML = html;
  }

  function refreshMistakeList() {
    const sec = document.querySelector('[name="m-section"]:checked')?.value || 'all';
    const reasonFilter = document.querySelector('[name="m-reason"]:checked')?.value || 'all';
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
      if (reasonFilter !== 'all') {
        const hasReason = (entry.reasons || []).some(r => r.reason === reasonFilter);
        if (!hasReason) continue;
      }
      hasAny = true;

      const item = document.createElement('div');
      item.className = 'mistake-item';
      const masteredTag = entry.mastered ? '<span class="mastered">✓ 已掌握</span>' : '';
      const reasons = entry.reasons || [];
      const lastReason = reasons.length > 0 ? reasons[reasons.length - 1].reason : null;
      const reasonTag = lastReason ? `<span class="reason-tag">${escapeHtml(lastReason)}</span>` : '';
      const snippet = (q.passage ? '[文章] ' : '') + q.question.slice(0, 140) + (q.question.length > 140 ? '…' : '');
      item.innerHTML = `
        <div class="mistake-head">
          <div class="meta">
            <span class="tag">${sectionName(q.section)}</span>
            <span class="tag">${topicName(q.topic)}</span>
            <span class="wrong-count">✗ ${entry.wrongCount}x</span>
            ${masteredTag}
            ${reasonTag}
          </div>
        </div>
        <div class="mistake-stem">${escapeHtml(snippet)}</div>
      `;
      list.appendChild(item);
    }

    if (!hasAny) {
      list.innerHTML = '<div class="empty">没有匹配的错题。</div>';
    }
  }

  // ===== history =====
  function renderHistory() {
    show('view-history', () => {
      const list = el('[data-history-list]');
      const hist = SATStorage.get(SATStorage.STORAGE_KEYS.history, []);
      list.innerHTML = '';
      if (hist.length === 0) {
        list.innerHTML = '<div class="empty">暂无考试记录。</div>';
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
        if (confirm('确定清空考试历史吗？')) {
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

  const SECTION_NAMES = { math: '数学', writing: '语法', reading: '阅读' };
  const TOPIC_NAMES = {
    'algebra': '代数', 'advanced-math': '高阶数学', 'problem-solving': '问题解决',
    'geometry': '几何', 'boundaries': '标点', 'form-structure': '形式结构',
    'rhetorical-synthesis': '修辞综合', 'transitions': '过渡',
    'literary-fiction': '文学小说', 'historical-civic': '历史',
    'science': '科学', 'social-science': '社科'
  };
  function sectionName(s) { return SECTION_NAMES[s] || s; }
  function topicName(s) { return TOPIC_NAMES[s] || s; }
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
