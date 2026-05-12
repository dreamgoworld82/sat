// Mistake-practice question generator.
// Wraps over SATExam with a pre-built pool from the mistake bank.

const SATPractice = (function () {
  function build(config) {
    const opts = config || {};
    const count = Math.min(parseInt(opts.count || 5, 10), 50);
    const section = opts.section || 'all';
    const order = opts.order || 'most-wrong';
    const includeMastered = opts.includeMastered || false;

    const selected = SATMistakes.selectForPractice(count, { section, order, includeMastered });
    if (selected.length === 0) {
      return { ok: false, reason: 'No mistakes match the current filter.' };
    }

    const questions = selected.map(s => s.q);
    // Figure time limit by dominant section mix
    let timePerQ = 90; // seconds default
    const hasMath = questions.some(q => q.section === 'math');
    const hasRW = questions.some(q => q.section === 'writing' || q.section === 'reading');
    if (hasMath && !hasRW) timePerQ = 95; // math heavy
    if (!hasMath && hasRW) timePerQ = 71; // rw heavy
    if (hasMath && hasRW) timePerQ = 83;

    return {
      ok: true,
      questions,
      title: 'Mistake Drill (' + selected.length + ' questions)',
      timerOn: opts.timerOn !== false,
      timeLimitMs: questions.length * timePerQ * 1000,
      mode: 'mistake_drill',
      sectionMeta: {
        sections: [...new Set(questions.map(q => q.section))],
      }
    };
  }

  return { build };
})();

window.SATPractice = SATPractice;
