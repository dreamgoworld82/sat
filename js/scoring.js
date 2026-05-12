// Digital SAT-style scoring: raw score → scaled score mapping.
// Based on approximate Digital SAT 2024 scoring curves.

// Math raw 0–44 → scaled 200–800 (two modules total)
// In practice we support variable question counts and scale proportionally.

const MATH_TABLE = [
  0, 200, 220, 240, 260, 280, 300, 320, 340, 360, 380,
  400, 420, 440, 460, 480, 500, 520, 540, 560, 580,
  600, 610, 620, 630, 640, 650, 660, 670, 680, 690,
  700, 710, 720, 730, 740, 750, 760, 770, 780, 790,
  800, 800, 800, 800, 800
];

// RW (Reading + Writing combined) raw 0–54 → scaled 200–800
const RW_TABLE = [
  0, 200, 220, 240, 260, 280, 300, 320, 340, 360, 380,
  400, 420, 440, 460, 480, 500, 520, 540, 560, 580,
  600, 610, 620, 630, 640, 650, 660, 670, 680, 690,
  700, 710, 720, 730, 740, 750, 760, 770, 780, 790,
  800, 800, 800, 800, 800, 800, 800, 800, 800, 800,
  800, 800, 800, 800, 800
];

function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

function scaleWithTable(rawCorrect, totalQuestions, table) {
  if (totalQuestions === 0) return { scaled: 200, raw: 0 };
  const raw = clamp(rawCorrect, 0, totalQuestions);
  // Map to the official table size proportionally
  const maxIndex = table.length - 1;
  const proportion = raw / totalQuestions;
  const mappedIndex = Math.round(proportion * maxIndex);
  const scaled = table[clamp(mappedIndex, 0, maxIndex)];
  return { scaled, raw };
}

function rawToScaled(section, rawCorrect, totalQuestions) {
  if (section === 'math') {
    return scaleWithTable(rawCorrect, totalQuestions, MATH_TABLE);
  }
  if (section === 'writing' || section === 'reading') {
    // Treat each subsection as half of RW.
    const rwInfo = scaleWithTable(rawCorrect, totalQuestions, RW_TABLE);
    // rwInfo.scaled is 200–800, but we want 100–400 per sub-section.
    // Simplification: use the proportional scaled from RW table, then scale 200..800 -> 100..400.
    const subScaled = Math.round(rwInfo.scaled / 2);
    return { scaled: clamp(subScaled, 100, 400), raw: rwInfo.raw };
  }
  if (section === 'rw') {
    return scaleWithTable(rawCorrect, totalQuestions, RW_TABLE);
  }
  return { scaled: 0, raw: rawCorrect };
}

// Total scaled for a full exam: math 200–800 + rw 200–800 = 400–1600
function totalScaled(mathRaw, mathTotal, rwRaw, rwTotal) {
  const mathScore = rawToScaled('math', mathRaw, mathTotal);
  const rwScore = rawToScaled('rw', rwRaw, rwTotal);
  return {
    math: mathScore.scaled,
    rw: rwScore.scaled,
    total: mathScore.scaled + rwScore.scaled,
    rawMath: mathScore.raw,
    rawRW: rwScore.raw,
    mathPct: mathTotal > 0 ? Math.round((mathScore.raw / mathTotal) * 100) : 0,
    rwPct: rwTotal > 0 ? Math.round((rwScore.raw / rwTotal) * 100) : 0
  };
}

window.SATScoring = { rawToScaled, totalScaled };
