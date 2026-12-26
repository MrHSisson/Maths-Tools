import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for DD. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function LpExamFamilies() {
  return <ExamCanvas topic="DD" title="Linear Programming Exam Questions" back="/decision-overview#DD" builds={builds} />;
}
