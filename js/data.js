// SAT Mock Exam - Question Bank (Original Sample Content)
// =========================================================
// All questions, passages, and explanations below are ORIGINAL examples
// created solely to demonstrate the application. They are NOT real SAT
// questions and are not affiliated with the College Board.
//
// To add your own content, follow the schema documented in README.md
// and append entries to the corresponding arrays.

const QUESTION_BANK = {

  // ============================== MATH ==============================
  math: [
    // ---------- Algebra ----------
    {
      id: "m-alg-001", section: "math", topic: "algebra", difficulty: "easy",
      type: "multiple_choice",
      question: "If 3x + 5 = 20, what is the value of x?",
      choices: ["3", "5", "7", "15"],
      answer: "B",
      explanation: "Subtract 5: 3x = 15. Divide by 3: x = 5."
    },
    {
      id: "m-alg-002", section: "math", topic: "algebra", difficulty: "easy",
      type: "multiple_choice",
      question: "Which value of x satisfies 2(x - 4) = 10?",
      choices: ["1", "3", "7", "9"],
      answer: "D",
      explanation: "Distribute: 2x - 8 = 10. Add 8: 2x = 18. So x = 9."
    },
    {
      id: "m-alg-003", section: "math", topic: "algebra", difficulty: "medium",
      type: "multiple_choice",
      question: "If y = 4x - 7, what is the value of y when x = 3?",
      choices: ["3", "5", "9", "12"],
      answer: "B",
      explanation: "y = 4(3) - 7 = 12 - 7 = 5."
    },
    {
      id: "m-alg-004", section: "math", topic: "algebra", difficulty: "medium",
      type: "multiple_choice",
      question: "The system { 2x + y = 11; x - y = 1 } has a solution (x, y). What is x?",
      choices: ["3", "4", "5", "6"],
      answer: "B",
      explanation: "Add the equations: 3x = 12, so x = 4. Then y = 3 from the second equation."
    },
    {
      id: "m-alg-005", section: "math", topic: "algebra", difficulty: "medium",
      type: "multiple_choice",
      question: "A line passes through (1, 2) and (5, 14). What is its slope?",
      choices: ["2", "3", "4", "12"],
      answer: "B",
      explanation: "Slope = (14 - 2) / (5 - 1) = 12 / 4 = 3."
    },
    {
      id: "m-alg-006", section: "math", topic: "algebra", difficulty: "hard",
      type: "grid_in",
      question: "If 5(x + 2) - 3x = 4x + 6, what is the value of x?",
      choices: null,
      answer: "2",
      explanation: "Expand: 5x + 10 - 3x = 4x + 6 -> 2x + 10 = 4x + 6 -> 4 = 2x -> x = 2."
    },

    // ---------- Advanced Math ----------
    {
      id: "m-adv-001", section: "math", topic: "advanced-math", difficulty: "easy",
      type: "multiple_choice",
      question: "Which expression is equivalent to (x + 3)(x - 5)?",
      choices: ["x^2 - 2x - 15", "x^2 + 2x - 15", "x^2 - 8x - 15", "x^2 + 8x + 15"],
      answer: "A",
      explanation: "FOIL: x*x + x*(-5) + 3*x + 3*(-5) = x^2 - 5x + 3x - 15 = x^2 - 2x - 15."
    },
    {
      id: "m-adv-002", section: "math", topic: "advanced-math", difficulty: "medium",
      type: "multiple_choice",
      question: "If f(x) = x^2 - 4x + 1, what is f(3)?",
      choices: ["-2", "1", "2", "4"],
      answer: "A",
      explanation: "f(3) = 9 - 12 + 1 = -2."
    },
    {
      id: "m-adv-003", section: "math", topic: "advanced-math", difficulty: "medium",
      type: "multiple_choice",
      question: "The function f is defined by f(x) = 2^x. What is f(5) - f(3)?",
      choices: ["8", "16", "24", "32"],
      answer: "C",
      explanation: "f(5) = 32, f(3) = 8. Difference = 32 - 8 = 24."
    },
    {
      id: "m-adv-004", section: "math", topic: "advanced-math", difficulty: "hard",
      type: "multiple_choice",
      question: "The quadratic y = (x - 3)^2 - 4 has its minimum at which point?",
      choices: ["(-3, -4)", "(3, -4)", "(3, 4)", "(-3, 4)"],
      answer: "B",
      explanation: "Vertex form y = (x - h)^2 + k has vertex (h, k). Here h = 3, k = -4."
    },
    {
      id: "m-adv-005", section: "math", topic: "advanced-math", difficulty: "hard",
      type: "grid_in",
      question: "If x^2 - 10x + 21 = 0 and x > 0, what is the larger value of x?",
      choices: null,
      answer: "7",
      explanation: "Factor: (x - 3)(x - 7) = 0. Roots are 3 and 7. The larger is 7."
    },

    // ---------- Problem Solving & Data Analysis ----------
    {
      id: "m-psd-001", section: "math", topic: "problem-solving", difficulty: "easy",
      type: "multiple_choice",
      question: "A shirt costs $40. After a 25% discount, what is the sale price?",
      choices: ["$10", "$15", "$30", "$32"],
      answer: "C",
      explanation: "25% of 40 is 10. Sale price = 40 - 10 = $30."
    },
    {
      id: "m-psd-002", section: "math", topic: "problem-solving", difficulty: "easy",
      type: "multiple_choice",
      question: "A car travels 180 miles in 3 hours. At this rate, how far will it travel in 5 hours?",
      choices: ["240", "270", "300", "360"],
      answer: "C",
      explanation: "Rate = 180/3 = 60 mph. Distance = 60 * 5 = 300 miles."
    },
    {
      id: "m-psd-003", section: "math", topic: "problem-solving", difficulty: "medium",
      type: "multiple_choice",
      question: "The mean of five numbers is 12. If four of the numbers are 8, 10, 14, and 15, what is the fifth?",
      choices: ["11", "12", "13", "14"],
      answer: "C",
      explanation: "Sum = 5 * 12 = 60. Sum of four = 47. Fifth = 60 - 47 = 13."
    },
    {
      id: "m-psd-004", section: "math", topic: "problem-solving", difficulty: "medium",
      type: "multiple_choice",
      question: "A bag has 4 red, 6 blue, and 10 green marbles. If one is chosen at random, what is the probability it is blue?",
      choices: ["1/5", "3/10", "1/3", "1/2"],
      answer: "B",
      explanation: "Total = 20. P(blue) = 6/20 = 3/10."
    },
    {
      id: "m-psd-005", section: "math", topic: "problem-solving", difficulty: "hard",
      type: "multiple_choice",
      question: "A population of 800 grows by 15% in one year. What is the new population?",
      choices: ["812", "880", "920", "1200"],
      answer: "C",
      explanation: "15% of 800 = 120. New population = 800 + 120 = 920."
    },

    // ---------- Geometry & Trigonometry ----------
    {
      id: "m-geo-001", section: "math", topic: "geometry", difficulty: "easy",
      type: "multiple_choice",
      question: "A circle has radius 6. What is its area? (Use pi)",
      choices: ["12*pi", "24*pi", "36*pi", "72*pi"],
      answer: "C",
      explanation: "Area = pi * r^2 = pi * 36 = 36*pi."
    },
    {
      id: "m-geo-002", section: "math", topic: "geometry", difficulty: "medium",
      type: "multiple_choice",
      question: "A right triangle has legs 6 and 8. What is the length of the hypotenuse?",
      choices: ["10", "12", "14", "48"],
      answer: "A",
      explanation: "Pythagoras: sqrt(6^2 + 8^2) = sqrt(100) = 10."
    },
    {
      id: "m-geo-003", section: "math", topic: "geometry", difficulty: "medium",
      type: "multiple_choice",
      question: "A rectangular prism has length 5, width 3, and height 4. What is its volume?",
      choices: ["12", "24", "47", "60"],
      answer: "D",
      explanation: "V = lwh = 5 * 3 * 4 = 60."
    },
    {
      id: "m-geo-004", section: "math", topic: "geometry", difficulty: "hard",
      type: "grid_in",
      question: "Points A(1, 2) and B(4, 6) are in the xy-plane. What is the distance AB?",
      choices: null,
      answer: "5",
      explanation: "Distance = sqrt((4-1)^2 + (6-2)^2) = sqrt(9 + 16) = sqrt(25) = 5."
    },
  ],

  // ============================ WRITING ============================
  writing: [
    // ---------- Boundaries (Punctuation) ----------
    {
      id: "w-bnd-001", section: "writing", topic: "boundaries", difficulty: "easy",
      type: "multiple_choice",
      question: "Choose the option that completes the sentence with the most appropriate punctuation:\n\nThe museum opens at nine in the morning ___ visitors often arrive earlier to avoid lines.",
      choices: ["and,", "; however,", ", however", "however"],
      answer: "B",
      explanation: "Two independent clauses connected by a conjunctive adverb require a semicolon before and a comma after 'however'."
    },
    {
      id: "w-bnd-002", section: "writing", topic: "boundaries", difficulty: "easy",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe chef prepared three dishes ___ a salad, a soup, and a pasta course.",
      choices: [":", ";", ",", "-"],
      answer: "A",
      explanation: "A colon is used to introduce a list that follows an independent clause."
    },
    {
      id: "w-bnd-003", section: "writing", topic: "boundaries", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nMarisol, who had been training for months ___ finally completed her first marathon last Sunday.",
      choices: [",", ";", ":", "—and"],
      answer: "A",
      explanation: "The phrase 'who had been training for months' is a nonrestrictive clause and needs a comma to close it, matching the comma after 'Marisol'."
    },
    {
      id: "w-bnd-004", section: "writing", topic: "boundaries", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe engineer reviewed the blueprint carefully ___ she identified two structural issues that needed correction.",
      choices: [", and", "; and", ", however", "however,"],
      answer: "A",
      explanation: "Two independent clauses are correctly joined by a comma followed by the coordinating conjunction 'and'."
    },
    {
      id: "w-bnd-005", section: "writing", topic: "boundaries", difficulty: "hard",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe research team — led by Dr. Patel ___ published their findings in a major journal last spring.",
      choices: [",", "—", ";", ":"],
      answer: "B",
      explanation: "When an em dash opens a parenthetical aside, an em dash must close it to maintain symmetry."
    },

    // ---------- Form, Structure, and Sense ----------
    {
      id: "w-form-001", section: "writing", topic: "form-structure", difficulty: "easy",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nEach of the volunteers ___ a clipboard and a pen before entering the field.",
      choices: ["receive", "receives", "have received", "are receiving"],
      answer: "B",
      explanation: "The subject 'Each' is singular and takes the singular verb 'receives'."
    },
    {
      id: "w-form-002", section: "writing", topic: "form-structure", difficulty: "easy",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nIn 1962, the architect Renata Quinn unveiled a design that ___ widely admired for its innovative use of natural light.",
      choices: ["are", "is", "were", "was"],
      answer: "D",
      explanation: "The verb must agree with the singular subject 'design' and reflect the past time signaled by 'In 1962'."
    },
    {
      id: "w-form-003", section: "writing", topic: "form-structure", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nNeither the manager nor the assistants ___ ready to comment on the report.",
      choices: ["was", "is", "were", "has been"],
      answer: "C",
      explanation: "With 'neither...nor', the verb agrees with the nearer subject, 'the assistants' (plural), so 'were' is correct."
    },
    {
      id: "w-form-004", section: "writing", topic: "form-structure", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe committee revised ___ recommendations after gathering additional public feedback.",
      choices: ["their", "its", "it's", "they're"],
      answer: "B",
      explanation: "'Committee' is a collective noun treated as singular in this sentence, taking the singular possessive 'its'."
    },
    {
      id: "w-form-005", section: "writing", topic: "form-structure", difficulty: "hard",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nWalking briskly through the corridor, ___ overhead announcement startled the new intern.",
      choices: ["a sudden", "the loud, the", "the", "Marisol heard the"],
      answer: "D",
      explanation: "The introductory participial phrase 'Walking briskly...' must modify the subject of the main clause. Only 'Marisol' can walk, so the subject must be a person, not 'announcement'."
    },

    // ---------- Rhetorical Synthesis ----------
    {
      id: "w-rs-001", section: "writing", topic: "rhetorical-synthesis", difficulty: "medium",
      type: "multiple_choice",
      question: "While researching the harvest practices of cacao farmers, a student took the following notes:\n• Cacao trees grow in tropical climates near the equator.\n• Harvested pods are split open to remove the beans.\n• The beans are fermented for several days.\n• Fermentation develops the flavor compounds used in chocolate.\n\nThe student wants to emphasize the role of fermentation in chocolate flavor. Which choice best uses the notes for that purpose?",
      choices: [
        "Cacao trees grow near the equator, and farmers harvest their pods.",
        "After cacao pods are split open, the beans are fermented for several days, a process that develops the flavor compounds used in chocolate.",
        "Cacao beans are removed from harvested pods and then dried.",
        "Tropical farmers grow cacao trees and harvest the pods carefully."
      ],
      answer: "B",
      explanation: "Only choice B foregrounds fermentation and explicitly links it to flavor compound development, matching the stated purpose."
    },
    {
      id: "w-rs-002", section: "writing", topic: "rhetorical-synthesis", difficulty: "medium",
      type: "multiple_choice",
      question: "Notes on city bike-share programs:\n• Cities A and B both launched programs in 2018.\n• City A reported 1.2 million rides in 2023.\n• City B reported 4.8 million rides in 2023.\n• Both cities expanded their fleet equally in 2021.\n\nThe writer wants to highlight a contrast in ridership outcomes despite similar starting conditions. Which choice best uses the notes?",
      choices: [
        "City A and City B both launched bike-share programs in 2018.",
        "Both cities expanded their fleets equally in 2021.",
        "Although Cities A and B launched programs in 2018 and expanded their fleets equally, City B recorded 4.8 million rides in 2023 compared to City A's 1.2 million.",
        "Bike-share programs are growing in popularity in many cities."
      ],
      answer: "C",
      explanation: "Choice C explicitly contrasts the two outcomes (4.8M vs 1.2M) while acknowledging the similar starting conditions, fulfilling the rhetorical goal."
    },
    {
      id: "w-rs-003", section: "writing", topic: "rhetorical-synthesis", difficulty: "hard",
      type: "multiple_choice",
      question: "Notes on a newly discovered fossil species (Levanus opalia):\n• Discovered in 2022 in northern Chile.\n• Estimated to be 14 million years old.\n• Skeletal features suggest a semi-aquatic lifestyle.\n• Differs from known species in skull shape and limb proportions.\n\nThe writer wants to introduce L. opalia to an audience unfamiliar with the species. Which choice best uses the notes?",
      choices: [
        "L. opalia's skull shape differs from known species.",
        "L. opalia, a 14-million-year-old semi-aquatic species discovered in northern Chile in 2022, has skeletal features distinct from previously known species.",
        "The discovery happened in northern Chile.",
        "Skeletal features may suggest a semi-aquatic lifestyle."
      ],
      answer: "B",
      explanation: "Choice B introduces the species with its age, location, lifestyle, and distinguishing features in one informative sentence appropriate for an audience meeting it for the first time."
    },

    // ---------- Transitions ----------
    {
      id: "w-trn-001", section: "writing", topic: "transitions", difficulty: "easy",
      type: "multiple_choice",
      question: "Many amphibians lay their eggs in water. ___, the eggs would dry out before hatching. Which choice completes the text with the most logical transition?",
      choices: ["For example", "Otherwise", "Similarly", "In contrast"],
      answer: "B",
      explanation: "'Otherwise' introduces what would happen without the previous condition (laying eggs in water)."
    },
    {
      id: "w-trn-002", section: "writing", topic: "transitions", difficulty: "easy",
      type: "multiple_choice",
      question: "Solar panels work efficiently in direct sunlight. ___, on cloudy days their output can drop by as much as 75 percent. Which choice completes the text with the most logical transition?",
      choices: ["Therefore", "However", "In addition", "For instance"],
      answer: "B",
      explanation: "The second sentence contrasts the first, so 'However' is appropriate."
    },
    {
      id: "w-trn-003", section: "writing", topic: "transitions", difficulty: "medium",
      type: "multiple_choice",
      question: "The dye produced unusually vivid colors at first. ___, the colors began to fade after only a few washes. Which choice completes the text with the most logical transition?",
      choices: ["Likewise", "Eventually", "Consequently", "Specifically"],
      answer: "B",
      explanation: "The text describes a change occurring over time, which 'Eventually' captures naturally."
    },
    {
      id: "w-trn-004", section: "writing", topic: "transitions", difficulty: "medium",
      type: "multiple_choice",
      question: "Researchers initially found that the new alloy was extremely brittle. ___, by adjusting the cooling process, they were able to make it both strong and flexible. Which choice completes the text with the most logical transition?",
      choices: ["Furthermore", "Consequently", "However", "Similarly"],
      answer: "C",
      explanation: "The two sentences present a contrast between an initial problem and a successful solution, so 'However' fits best."
    },
    {
      id: "w-trn-005", section: "writing", topic: "transitions", difficulty: "hard",
      type: "multiple_choice",
      question: "The committee's first proposal failed to gain support. The members revised the budget, narrowed the scope, and added a public consultation phase. ___, the revised proposal passed unanimously. Which choice completes the text with the most logical transition?",
      choices: ["Nevertheless", "As a result", "For example", "On the other hand"],
      answer: "B",
      explanation: "The unanimous passage is the outcome produced by the revisions described, so a cause-effect transition ('As a result') is appropriate."
    },

    // ---------- Mixed (extra) ----------
    {
      id: "w-mix-001", section: "writing", topic: "form-structure", difficulty: "medium",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe scientist's results were not only surprising ___ replicated by three independent labs the following year.",
      choices: ["but also", "and also", "but in addition", "however"],
      answer: "A",
      explanation: "Parallel construction with 'not only...' requires the correlative 'but also'."
    },
    {
      id: "w-mix-002", section: "writing", topic: "boundaries", difficulty: "hard",
      type: "multiple_choice",
      question: "Which choice completes the text so it conforms to standard English?\n\nThe author's most famous novel ___ which was published in 1987 ___ remains in print today.",
      choices: [", , ", ", ;", ", ,", ", —"],
      answer: "C",
      explanation: "The nonrestrictive clause 'which was published in 1987' must be set off by matching commas on both sides."
    },
  ],

  // ============================ READING ============================
  // Each passage is an ORIGINAL fictional text written for this app.
  reading: [
    // ---------- Passage 1: Literary Fiction ----------
    {
      id: "r-lit-001",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "Which choice best describes the main purpose of the text?",
      choices: [
        "To explain why Aniyah moved out of the apartment.",
        "To depict Aniyah's quiet, attentive reunion with her familiar space.",
        "To describe a conflict between Aniyah and a roommate.",
        "To argue that long absences improve one's appreciation of objects."
      ],
      answer: "B",
      explanation: "The passage focuses on Aniyah noticing small details of the apartment after her absence. It is descriptive and reflective rather than argumentative or conflict-driven."
    },
    {
      id: "r-lit-002",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "As used in the text, the word \"migrated\" most nearly means",
      choices: ["traveled long distances", "shifted positions", "vanished entirely", "evolved gradually"],
      answer: "B",
      explanation: "In context, the mug has moved from one shelf to another inside the same kitchen — a shift in position, not a long journey."
    },
    {
      id: "r-lit-003",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "Based on the text, what can most reasonably be inferred about Aniyah's feelings on returning home?",
      choices: [
        "She regrets having spent a year away from the apartment.",
        "She is uneasy because objects have moved without her knowledge.",
        "She finds a quiet, welcome significance in small domestic details.",
        "She is determined to redesign the kitchen to suit her new habits."
      ],
      answer: "C",
      explanation: "The 'unexpected lift' and the personification of the kitchen suggest she finds gentle meaning in the small details, supporting choice C."
    },
    {
      id: "r-lit-004",
      section: "reading",
      topic: "literary-fiction",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is from a recent short story. Aniyah, a botanist, has just returned from a year of fieldwork.\n\nAniyah set the suitcase down by the kitchen door and listened. The apartment was very quiet, and the quiet had a quality she had forgotten: not emptiness but a kind of patient waiting, like a room expecting its inhabitant to remember what each object was for. The bread board was where she had left it. The blue mug, however, had migrated from the second shelf to the first, and seeing it there gave her an unexpected lift, as if the kitchen had paid her the small compliment of noticing her absence.",
      question: "Which choice best describes the function of the simile \"like a room expecting its inhabitant to remember what each object was for\"?",
      choices: [
        "It introduces a flashback to Aniyah's childhood home.",
        "It characterizes the quiet as actively anticipatory rather than empty.",
        "It suggests that the apartment is in disrepair.",
        "It establishes a contrast with the noisy field site Aniyah just left."
      ],
      answer: "B",
      explanation: "The simile reframes the quiet not as absence but as a kind of expectation, supporting choice B."
    },

    // ---------- Passage 2: Historical / Civic (fictional source) ----------
    {
      id: "r-hist-001",
      section: "reading",
      topic: "historical-civic",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "Which choice best states the main idea of the text?",
      choices: [
        "Libraries are too expensive for small towns to maintain.",
        "Libraries should be reserved for scholars and the well-educated.",
        "A public library's value lies in offering knowledge equally to all citizens.",
        "Public institutions cannot succeed without favoring certain groups."
      ],
      answer: "C",
      explanation: "Brent repeatedly emphasizes equal access ('the stranger and the laborer the same patience') and frames the library as offering 'hospitality of knowledge' to all."
    },
    {
      id: "r-hist-002",
      section: "reading",
      topic: "historical-civic",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "As used in the text, the word \"uninterested\" most nearly means",
      choices: ["bored or indifferent", "not seeking personal gain", "lacking expertise", "poorly funded"],
      answer: "B",
      explanation: "Brent contrasts 'favor' with 'uninterested hospitality' — meaning hospitality that does not seek personal benefit. (Note: SAT-style sense, distinct from 'disinterested' vs 'uninterested' usage debate.)"
    },
    {
      id: "r-hist-003",
      section: "reading",
      topic: "historical-civic",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "Which choice best describes the function of the final sentence in the text?",
      choices: [
        "It introduces a new policy proposal for limiting library access.",
        "It illustrates the difficulty of funding public institutions.",
        "It restates the central claim and gives the library's purpose a social dimension.",
        "It concedes that critics of the library may have valid concerns."
      ],
      answer: "C",
      explanation: "The final sentence reaffirms the main argument and adds the social claim that the library helps 'the many' feel 'less alone.'"
    },
    {
      id: "r-hist-004",
      section: "reading",
      topic: "historical-civic",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "The following text is adapted from an 1894 address delivered by Eulalia Brent, an advocate for municipal libraries in the fictional town of Hartshorn. (This is an original passage written for this app.)\n\nA library is not merely a chamber for books; it is a public bargain. The citizen who funds it expects, in return, neither favor nor entertainment but the steady, uninterested hospitality of knowledge. Other institutions promise to instruct only those who already belong. The library promises the stranger and the laborer the same patience it offers the clergyman. To withhold this hospitality on grounds of class or curriculum is to misunderstand the purpose of the project, which is not to elevate the few but to make the many less alone.",
      question: "Based on the text, which statement would Brent most likely agree with?",
      choices: [
        "Library funding should depend on visitors' social standing.",
        "Libraries do their best work when they restrict admission to scholars.",
        "A library succeeds when it treats every reader with the same patience.",
        "Books are useful only when read inside an academic setting."
      ],
      answer: "C",
      explanation: "Brent's repeated argument is that the library should offer 'the same patience' to everyone, which choice C captures directly."
    },

    // ---------- Passage 3: Science Explanatory ----------
    {
      id: "r-sci-001",
      section: "reading",
      topic: "science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Which choice best states the main finding of the study?",
      choices: [
        "Tardigrades cannot survive any form of dehydration.",
        "Adding trehalose substantially improved tardigrade survival during dehydration.",
        "Slow drying is always more harmful than rapid drying.",
        "Group B tardigrades were healthier overall than Group A tardigrades."
      ],
      answer: "B",
      explanation: "The text reports that 88% of Group A (with trehalose) survived versus 51% of Group B (without), supporting choice B."
    },
    {
      id: "r-sci-002",
      section: "reading",
      topic: "science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Based on the text, what is the most likely reason the researchers gave trehalose to Group A?",
      choices: [
        "To make the tardigrades grow larger before drying.",
        "To test whether trehalose could help stabilize cell membranes during dehydration.",
        "To attract predators that feed on tardigrades.",
        "To increase the amount of water in the tardigrades' tissues."
      ],
      answer: "B",
      explanation: "The text says trehalose is 'known to stabilize cell membranes', so the researchers likely supplemented Group A to test this protective effect."
    },
    {
      id: "r-sci-003",
      section: "reading",
      topic: "science",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Which finding, if true, would most strongly support the hypothesis that trehalose helps tardigrades survive dehydration?",
      choices: [
        "Tardigrades produce trehalose naturally before entering anhydrobiosis.",
        "Trehalose levels in tardigrades have no relation to survival rates.",
        "Group B tardigrades were larger than Group A tardigrades.",
        "Tardigrades can survive in space for limited periods."
      ],
      answer: "A",
      explanation: "If tardigrades naturally produce trehalose before dormancy, that biochemical pattern would corroborate trehalose's protective role."
    },
    {
      id: "r-sci-004",
      section: "reading",
      topic: "science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "Tardigrades — microscopic animals sometimes called 'water bears' — can survive extreme dehydration by entering a dormant state called anhydrobiosis. In a recent study (fictional, for this example), researchers exposed two groups of tardigrades to a slow drying process. Group A was supplied with extra trehalose, a sugar known to stabilize cell membranes; Group B received no supplement. After several days of dehydration and a rehydration step, 88 percent of Group A revived, compared with 51 percent of Group B.",
      question: "Which choice best describes the overall structure of the text?",
      choices: [
        "It rejects a popular theory about tardigrades.",
        "It describes a phenomenon, then summarizes a study and its result.",
        "It compares tardigrades to other dehydration-resistant animals.",
        "It outlines a proposal for future tardigrade research."
      ],
      answer: "B",
      explanation: "The text introduces anhydrobiosis, then describes the experimental setup and the percentage results."
    },

    // ---------- Passage 4: Social Science ----------
    {
      id: "r-soc-001",
      section: "reading",
      topic: "social-science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "A 2024 city-level survey (fictional, for this example) asked residents how often they visited their nearest park. Respondents who lived within a five-minute walk reported visiting on average 9 times per month. Those who lived between five and fifteen minutes away reported an average of 3 times per month, and those farther than fifteen minutes reported less than 1 visit per month. The survey controlled for age, income, and household size.",
      question: "Which choice best describes the main idea of the text?",
      choices: [
        "Park visits are unrelated to where people live.",
        "Proximity to a park is strongly associated with how often residents visit it.",
        "Most respondents lived farther than fifteen minutes from any park.",
        "Older residents visited parks more often than younger residents."
      ],
      answer: "B",
      explanation: "The visit rates fall sharply as distance increases (9 → 3 → <1), and the survey controlled for age/income/household size, supporting the proximity claim."
    },
    {
      id: "r-soc-002",
      section: "reading",
      topic: "social-science",
      difficulty: "medium",
      type: "multiple_choice",
      passage: "A 2024 city-level survey (fictional, for this example) asked residents how often they visited their nearest park. Respondents who lived within a five-minute walk reported visiting on average 9 times per month. Those who lived between five and fifteen minutes away reported an average of 3 times per month, and those farther than fifteen minutes reported less than 1 visit per month. The survey controlled for age, income, and household size.",
      question: "Why does the text mention that the survey controlled for age, income, and household size?",
      choices: [
        "To suggest that these factors had no effect on park use.",
        "To indicate that the association between distance and visits is not explained by those variables.",
        "To argue that older residents tend to visit parks less.",
        "To recommend that future surveys ignore those variables."
      ],
      answer: "B",
      explanation: "Controlling for these variables strengthens the inference that distance — not age, income, or household size — drives the observed differences."
    },
    {
      id: "r-soc-003",
      section: "reading",
      topic: "social-science",
      difficulty: "hard",
      type: "multiple_choice",
      passage: "A 2024 city-level survey (fictional, for this example) asked residents how often they visited their nearest park. Respondents who lived within a five-minute walk reported visiting on average 9 times per month. Those who lived between five and fifteen minutes away reported an average of 3 times per month, and those farther than fifteen minutes reported less than 1 visit per month. The survey controlled for age, income, and household size.",
      question: "Which conclusion is best supported by the survey's findings?",
      choices: [
        "Adding more parks to underserved neighborhoods could increase park usage in those areas.",
        "Park usage in the city is uniformly high regardless of neighborhood.",
        "Most parks in the city are within a five-minute walk for everyone.",
        "Residents farther than fifteen minutes from a park dislike parks in general."
      ],
      answer: "A",
      explanation: "If shorter distance correlates strongly with more visits, expanding park access in underserved neighborhoods is a reasonable extension. The other choices contradict or overinterpret the data."
    },
  ]
};

// Helpful flat list and by-section helpers used by the rest of the app.
const ALL_QUESTIONS = [
  ...QUESTION_BANK.math,
  ...QUESTION_BANK.writing,
  ...QUESTION_BANK.reading,
];

function questionsBySection(section) {
  return QUESTION_BANK[section] || [];
}

function questionById(id) {
  return ALL_QUESTIONS.find(q => q.id === id) || null;
}

// Expose to global so non-module scripts can use them.
window.QUESTION_BANK = QUESTION_BANK;
window.ALL_QUESTIONS = ALL_QUESTIONS;
window.questionsBySection = questionsBySection;
window.questionById = questionById;
