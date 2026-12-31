// What Claude has checked for a sub-tool before it reaches the teacher, shown above their three calls. Key: "<tool id>/<sub-tool key>".

interface Finding { check: "Maths accuracy" | "Question variation" | "Coverage"; state: "pass" | "note"; text: string }

export const FINDINGS: Record<string, Finding[]> = {
  "cpa-times/forward": [
    { check: "Maths accuracy", state: "pass", text: "A separate forward pass agreed on every earliest start and minimum time in 6,000 questions (2,000 at each level, default options)." },
    { check: "Question variation", state: "pass", text: "There were only 4 project settings; there are now 12. Level 1 has about 80 different network shapes, Level 3 over 1,000." },
    { check: "Coverage", state: "note", text: "Exam networks have 10 to 13 activities, as at Level 3. They usually have no Start and End boxes; this tool always draws both, as some textbooks do. Keep them?" },
  ],
  "cpa-times/network": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the times and critical paths behind the question in 400 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 35 at Level 1, over 140 at Level 2." },
  ],
  "cpa-times/table": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the times and critical paths behind the question in 400 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 35 at Level 1, over 125 at Level 2." },
    { check: "Coverage", state: "note", text: "No current exam question asks for a whole table read off a network; only older papers do." },
  ],
  "cpa-times/backward": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every latest finish and earliest start in 900 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 38 at Level 1, over 280 at Level 3 in 300 sampled." },
  ],
  "cpa-times/full": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every time and every critical path in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 59 at Level 1, over 550 at Level 3 in 600 sampled." },
  ],
  "cpa-times/floatPaths": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every float, critical path and “starts first” answer in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 60 at Level 1, over 300 at Level 2." },
    { check: "Coverage", state: "note", text: "Exam questions never ask for float alone: it is one part of a longer question." },
  ],
  "cpa-times/unknown": [
    { check: "Maths accuracy", state: "pass", text: "In 1,200 questions, trying every possible value left only the stated answer. The working read “A, which finish” and “1 days”; both fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 38 at Level 1, over 190 at Level 2." },
    { check: "Coverage", state: "note", text: "Exams ask this for one mark: a missing box value or a duration on the critical path." },
  ],
  "cpa-times/change": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the new completion time in 1,800 questions (answers giving a range were not re-derived). Wording faults (“1 weeks”, “A, which finish”) fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 220 at each level in 600 sampled." },
    { check: "Coverage", state: "note", text: "This is the biggest exam family: 5 of 16 current questions." },
  ],
  "cpa-times/reason": [
    { check: "Maths accuracy", state: "note", text: "Times and sums checked in 1,600 questions and two wording faults fixed. The written reasons cannot be checked by script: read a few yourself." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 270 at each level in 800 sampled." },
  ],
  "cpa-times/reasonA": [
    { check: "Maths accuracy", state: "note", text: "The answer is a written limitation, so there is no number to check: read a few yourself." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 150 in 200 sampled." },
  ],
  "cpa-times/shorten": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on which single activity to reduce and the new time, with no ties, in 600 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: about 150 at Level 1, about 190 at Level 3 in 200 sampled." },
  ],
  "cpa-times/cascade": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the position of every bar in 720 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 95 at Level 1, about 170 at Level 3 in 240 sampled." },
    { check: "Coverage", state: "note", text: "Exam charts are early-start Gantt charts worth 3 marks (C-2, C-7). A level only." },
  ],
  "cpa-times/histogram": [
    { check: "Maths accuracy", state: "pass", text: "Every histogram matched its schedule in 1,080 questions, and where workers can be reduced a search found no way to use fewer. “1 workers” fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 100 at each level in 360 sampled." },
    { check: "Coverage", state: "note", text: "Exam histograms: one or more workers per activity, no gaps under a block (C-4, C-14). A level only." },
  ],
  "cpa-times/level": [
    { check: "Maths accuracy", state: "pass", text: "In 1,440 questions every levelled schedule kept the order and the limit, and a search found no shorter one." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 80 at Level 1, over 200 at Level 3 in 480 sampled." },
    { check: "Coverage", state: "note", text: "Only 6 current marks are levelling itself (C-4, C-8, C-14). A level only." },
  ],
  "cpa-times/alloc": [
    { check: "Maths accuracy", state: "pass", text: "In 540 questions no worker was double booked, and a search found no smaller team and no quicker finish. “1 workers” fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: about 75 at Levels 1 and 2, 65 at Level 3 in 180 sampled." },
    { check: "Coverage", state: "note", text: "Marked legacy: no current exam question asks who does which activity. Keep it, or hide it?" },
  ],
};
