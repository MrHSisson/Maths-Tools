// What Claude has checked for a sub-tool before it reaches the teacher, shown above their three calls. Key: "<tool id>/<sub-tool key>".

interface Finding { check: "Maths accuracy" | "Question variation" | "Coverage"; state: "pass" | "note"; text: string }

export const FINDINGS: Record<string, Finding[]> = {
  "cpa-times/forward": [
    { check: "Maths accuracy", state: "pass", text: "A separate forward pass agreed on every earliest start and minimum time in 6,000 questions (2,000 at each level, default options)." },
    { check: "Question variation", state: "pass", text: "There were only 4 project settings; there are now 12. Level 1 has about 80 different network shapes, Level 3 over 1,000." },
    { check: "Coverage", state: "note", text: "Exam networks have 10 to 13 activities, as at Level 3. They usually have no Start and End boxes; this tool always draws both, as some textbooks do. Keep them?" },
  ],
};
