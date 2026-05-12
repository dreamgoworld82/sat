// Mistake bank (CRUD + query + mastery tracking + reason analysis).
// Persisted in localStorage under sat:mistakes.

const MISTAKE_KEY = SATStorage.STORAGE_KEYS.mistakes;

const COMMON_REASONS = [
  '知识点不熟练',
  '粗心/计算错误',
  '审题不清',
  '时间不够',
  '完全不会'
];

function getAll() {
  return SATStorage.get(MISTAKE_KEY, {});
}

function setAll(map) {
  SATStorage.set(MISTAKE_KEY, map);
}

function getEntry(id) {
  const m = getAll();
  return m[id] || null;
}

function recordWrong(id, reason) {
  const m = getAll();
  const now = new Date().toISOString();
  const entry = m[id] || {
    addedAt: now,
    wrongCount: 0,
    correctSinceLastWrong: 0,
    mastered: false,
    reasons: []
  };
  entry.wrongCount++;
  entry.lastWrongAt = now;
  entry.correctSinceLastWrong = 0;
  entry.mastered = false;
  if (reason) {
    if (!entry.reasons) entry.reasons = [];
    entry.reasons.push({ reason, at: now });
  }
  m[id] = entry;
  setAll(m);
}

function addReason(id, reason) {
  const m = getAll();
  const entry = m[id];
  if (!entry) return false;
  if (!entry.reasons) entry.reasons = [];
  entry.reasons.push({ reason, at: new Date().toISOString() });
  setAll(m);
  return true;
}

function recordCorrect(id) {
  const m = getAll();
  const entry = m[id];
  if (!entry) return;
  entry.correctSinceLastWrong = (entry.correctSinceLastWrong || 0) + 1;
  if (entry.correctSinceLastWrong >= 3) {
    entry.mastered = true;
  }
  setAll(m);
}

function remove(id) {
  const m = getAll();
  delete m[id];
  setAll(m);
}

function clear() {
  SATStorage.set(MISTAKE_KEY, {});
}

function count(options) {
  const opts = options || {};
  const m = getAll();
  let c = 0;
  for (const [id, entry] of Object.entries(m)) {
    if (opts.section) {
      const q = questionById(id);
      if (!q || q.section !== opts.section) continue;
    }
    if (opts.hideMastered && entry.mastered) continue;
    c++;
  }
  return c;
}

// Return list of question IDs suitable for practice.
function selectForPractice(count, options) {
  const opts = Object.assign({ section: 'all', order: 'most-wrong', includeMastered: false }, options);
  const m = getAll();
  const pool = [];
  for (const [id, entry] of Object.entries(m)) {
    if (!opts.includeMastered && entry.mastered) continue;
    const q = questionById(id);
    if (!q) continue;
    if (opts.section !== 'all' && q.section !== opts.section) continue;
    if (opts.reason) {
      const hasReason = (entry.reasons || []).some(r => r.reason === opts.reason);
      if (!hasReason) continue;
    }
    pool.push({ id, entry, q });
  }

  if (opts.order === 'most-wrong') {
    pool.sort((a, b) => b.entry.wrongCount - a.entry.wrongCount);
  } else if (opts.order === 'recent') {
    pool.sort((a, b) => (b.entry.lastWrongAt || '') > (a.entry.lastWrongAt || '') ? 1 : -1);
  } else {
    // random
    shuffle(pool);
  }

  return pool.slice(0, count);
}

// ===== Reason & Topic Statistics =====

function getReasonStats() {
  const m = getAll();
  const stats = {};
  for (const entry of Object.values(m)) {
    if (!entry.reasons) continue;
    for (const r of entry.reasons) {
      stats[r.reason] = (stats[r.reason] || 0) + 1;
    }
  }
  return Object.entries(stats).sort((a, b) => b[1] - a[1]);
}

function getTopicStats() {
  const m = getAll();
  const stats = {};
  for (const [id, entry] of Object.entries(m)) {
    const q = questionById(id);
    if (!q) continue;
    const key = sectionName(q.section) + ' / ' + topicName(q.topic);
    if (!stats[key]) stats[key] = { count: 0, section: q.section, topic: q.topic };
    stats[key].count += entry.wrongCount;
  }
  return Object.entries(stats).sort((a, b) => b[1].count - a[1].count);
}

function getMistakesByReason(reason) {
  const m = getAll();
  const result = [];
  for (const [id, entry] of Object.entries(m)) {
    const has = (entry.reasons || []).some(r => r.reason === reason);
    if (has) result.push({ id, entry, q: questionById(id) });
  }
  return result;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function totalMistakeCount() {
  return Object.keys(getAll()).length;
}

window.SATMistakes = {
  getAll, getEntry, recordWrong, addReason, recordCorrect, remove, clear,
  count, selectForPractice, totalMistakeCount,
  getReasonStats, getTopicStats, getMistakesByReason, COMMON_REASONS
};
