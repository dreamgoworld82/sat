# SAT Mock Exam

An offline-first, browser-based SAT practice application. Math, Writing, and Reading questions are loaded from an in-memory question bank, answers are scored using Digital SAT-style scaled scoring, and mistakes are automatically tracked for later review.

All questions in the default bank are **original sample content** written for demonstration. They are not official College Board SAT questions.

---

## Quick Start

No build step or server required. Just open `index.html` in any modern browser:

```bash
# macOS / Linux / Git Bash
cd /path/to/SAT
open index.html
# or:
python -m http.server 8080
```

Then visit `http://localhost:8080`.

---

## Features

- **Full mock exam** — all sections, scored 400–1600
- **Single-section practice** — Math, Writing, or Reading independently
- **Mistake bank** — every wrong answer (or skipped question) is saved locally
- **Mistake drill** — generate 5 / 10 / 20 question sets from your mistake bank
- **Mastery tracking** — a question is marked "mastered" after 3 consecutive correct attempts
- **Timer** — configurable per-question time limits
- **Shuffle** — randomize question order and/or answer choices
- **Exam history** — review past scores
- **Works offline** — all data stays in `localStorage`

---

## Question Bank

Questions are stored in `js/data.js` as a plain JavaScript object. The schema is:

```javascript
{
  id: "unique-id",
  section: "math",          // math | writing | reading
  topic: "algebra",         // topic slug
  difficulty: "medium",     // easy | medium | hard
  type: "multiple_choice",  // or "grid_in" (math only)
  passage: null,            // string, only for reading
  question: "What is...?",
  choices: ["A", "B", "C", "D"],  // omit for grid_in
  answer: "B",
  explanation: "Because..."
}
```

To add your own questions, edit `js/data.js` and append entries to the appropriate section array. Then refresh the page.

---

## Scoring Notes

The app uses a simplified **raw → scaled** lookup table to approximate Digital SAT scoring:

- **Math**: raw 0–44 → scaled 200–800
- **Reading + Writing** (combined): raw 0–54 → scaled 200–800
- Single-section practice shows scaled scores proportional to their share of the RW total.

This is an approximation. Real Digital SAT uses IRT (Item Response Theory) adaptive scoring and would produce different exact numbers.

---

## File Structure

```
SAT/
├── index.html         # Single-page app shell + templates
├── css/
│   └── style.css      # Styles
├── js/
│   ├── data.js        # Question bank
│   ├── storage.js     # localStorage wrapper
│   ├── scoring.js     # Raw → scaled score tables
│   ├── mistakes.js    # Mistake bank CRUD
│   ├── exam.js        # Exam runner + rendering
│   ├── practice.js    # Mistake drill generator
│   └── app.js         # Router + all views
├── README.md
└── LICENSE
```

---

## Browser Compatibility

- Chrome / Edge / Firefox / Safari (last 2 versions)
- JavaScript must be enabled
- localStorage must be enabled (private/incognito mode may wipe data on close)

---

## License

MIT — see LICENSE.

Note: The code and UI are MIT licensed. **Question content is original sample material**, not official SAT content. If you replace or extend questions with real practice materials, ensure you comply with the rights holders' terms.
